import { resolve4 } from "node:dns/promises";
import { isIP } from "node:net";
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import type { IncomingHttpHeaders, RequestOptions } from "node:http";
import { NextRequest, NextResponse } from "next/server";

const REQUEST_TIMEOUT_MS = 10_000;
const MAX_PROXY_BODY_BYTES = 16 * 1024;
const MAX_UPSTREAM_RESPONSE_BYTES = 1 * 1024 * 1024;
const MAX_REDIRECTS = 3;
const ALLOWED_PORTS = new Set(["80", "443"]);

type SafeTarget = {
  url: URL;
  address: string;
};

function isPublicIpv4(address: unknown): address is string {
  if (typeof address !== "string" || isIP(address) !== 4) return false;

  const octets = address.split(".").map(Number);
  const [a, b, c] = octets;

  if (octets.length !== 4 || octets.some((part) => part < 0 || part > 255)) {
    return false;
  }

  // Reject private, loopback, link-local, shared, documentation,
  // benchmarking, multicast, reserved and other non-public ranges.
  if (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 0 && c === 0) ||
    (a === 192 && b === 0 && c === 2) ||
    (a === 192 && b === 88 && c === 99) ||
    (a === 192 && b === 168) ||
    (a === 198 && (b === 18 || b === 19)) ||
    (a === 198 && b === 51 && c === 100) ||
    (a === 203 && b === 0 && c === 113) ||
    a >= 224
  ) {
    return false;
  }

  return true;
}

async function validateAndResolveTarget(rawUrl: string): Promise<SafeTarget> {
  let url: URL;

  try {
    url = new URL(rawUrl);
  } catch {
    throw new Error("Enter a valid URL.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Only HTTP and HTTPS URLs are allowed.");
  }

  if (url.username || url.password) {
    throw new Error("URLs containing embedded credentials are not allowed.");
  }

  if (url.hash) url.hash = "";

  const port = url.port || (url.protocol === "https:" ? "443" : "80");
  if (!ALLOWED_PORTS.has(port)) {
    throw new Error("Only standard HTTP (80) and HTTPS (443) ports are allowed.");
  }

  const hostname = url.hostname.toLowerCase().replace(/\.$/, "");

  if (
    !hostname ||
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal") ||
    hostname.endsWith(".test") ||
    hostname.endsWith(".invalid") ||
    hostname.endsWith(".example")
  ) {
    throw new Error("Local and reserved hostnames are not allowed.");
  }

  // IPv6 literals are deliberately rejected. Hostnames with AAAA records
  // remain usable because the outbound request is pinned to a validated IPv4.
  if (isIP(hostname) === 6) {
    throw new Error("IPv6 address literals are not supported.");
  }

  let addresses: string[];

  if (isIP(hostname) === 4) {
    addresses = [hostname];
  } else {
    if (!hostname.includes(".")) {
      throw new Error("A fully qualified public hostname is required.");
    }

    try {
      // resolve4 returns a plain string[] of A-record addresses. Using
      // this explicit shape avoids relying on lookup()'s overloaded return type.
      addresses = await resolve4(hostname);
    } catch {
      throw new Error("The hostname could not be resolved.");
    }
  }

  if (addresses.length === 0 || addresses.some((address) => !isPublicIpv4(address))) {
    throw new Error("The URL must resolve only to public IPv4 addresses.");
  }

  // Pin the request to a validated address. This prevents a second DNS
  // lookup during connection from being used for DNS-rebinding SSRF.
  return { url, address: addresses[0] };
}

async function readLimitedBody(req: NextRequest): Promise<string> {
  const reader = req.body?.getReader();
  if (!reader) return "";

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    totalBytes += value.byteLength;
    if (totalBytes > MAX_PROXY_BODY_BYTES) {
      await reader.cancel();
      throw new Error("Proxy request is too large. Maximum size is 16 KB.");
    }
    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

function getSafeHeaders(input: unknown): Record<string, string> {
  if (input === undefined) return { Accept: "application/json" };
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Headers must be a JSON object.");
  }

  const source = input as Record<string, unknown>;
  const result: Record<string, string> = {
    Accept: "application/json",
  };

  const allowed = new Set(["accept", "authorization", "x-api-key"]);
  for (const [name, value] of Object.entries(source)) {
    const normalizedName = name.toLowerCase();

    if (!allowed.has(normalizedName)) {
      throw new Error(`The "${name}" header is not permitted by this proxy.`);
    }
    if (typeof value !== "string" || value.length > 8_192 || /[\r\n]/.test(value)) {
      throw new Error(`The "${name}" header has an invalid value.`);
    }

    const canonicalName =
      normalizedName === "x-api-key"
        ? "x-api-key"
        : normalizedName === "authorization"
          ? "Authorization"
          : "Accept";
    result[canonicalName] = value;
  }

  return result;
}

function performRequest(
  target: SafeTarget,
  method: "GET" | "POST",
  headers: Record<string, string>,
  signal: AbortSignal
): Promise<{ status: number; statusText: string; headers: IncomingHttpHeaders; body: string }> {
  return new Promise((resolve, reject) => {
    const transport = target.url.protocol === "https:" ? httpsRequest : httpRequest;

    const options: RequestOptions = {
      protocol: target.url.protocol,
      hostname: target.url.hostname,
      port: target.url.port || undefined,
      path: `${target.url.pathname}${target.url.search}`,
      method,
      headers: { ...headers, "Accept-Encoding": "identity" },
      // Use the validated IP instead of allowing the HTTP client to resolve DNS again.
      lookup: (_hostname, options, callback) => {
        // Node may request all DNS results. In that mode the custom lookup
        // callback must return an array of { address, family } objects.
        // Returning a string in all-mode makes Node read address as undefined.
        if (typeof options === "object" && options !== null && "all" in options && options.all) {
          callback(null, [{ address: target.address, family: 4 }]);
          return;
        }

        callback(null, target.address, 4);
      },
    };

    const request = transport(target.url, options, (response) => {
      const chunks: Buffer[] = [];
      let totalBytes = 0;

      response.on("data", (chunk: Buffer | string) => {
        const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
        totalBytes += buffer.length;

        if (totalBytes > MAX_UPSTREAM_RESPONSE_BYTES) {
          request.destroy(new Error("The API response exceeds the 1 MB limit."));
          return;
        }
        chunks.push(buffer);
      });

      response.on("end", () => {
        resolve({
          status: response.statusCode ?? 502,
          statusText: response.statusMessage ?? "",
          headers: response.headers,
          body: Buffer.concat(chunks).toString("utf8"),
        });
      });

      response.on("error", reject);
    });

    const abortRequest = () => request.destroy(new Error("Request timed out."));
    if (signal.aborted) abortRequest();
    else signal.addEventListener("abort", abortRequest, { once: true });

    request.on("error", reject);
    request.on("close", () => signal.removeEventListener("abort", abortRequest));
    request.end();
  });
}

async function requestWithSafeRedirects(
  initialUrl: string,
  method: "GET" | "POST",
  headers: Record<string, string>,
  signal: AbortSignal
) {
  let currentUrl = initialUrl;
  let currentMethod = method;

  for (let redirectCount = 0; redirectCount <= MAX_REDIRECTS; redirectCount += 1) {
    const target = await validateAndResolveTarget(currentUrl);
    const response = await performRequest(target, currentMethod, headers, signal);
    const location = response.headers.location;

    if ([301, 302, 303, 307, 308].includes(response.status) && location) {
      if (redirectCount === MAX_REDIRECTS) {
        throw new Error("The API exceeded the maximum of 3 redirects.");
      }

      const redirectUrl = new URL(location, target.url);
      if (redirectUrl.origin !== target.url.origin) {
        if (headers.Authorization || headers["x-api-key"] || target.url.search) {
          throw new Error("Cross-origin redirects are blocked when the request contains credentials or query parameters.");
        }
        delete headers.Authorization;
        delete headers["x-api-key"];
      }
      currentUrl = redirectUrl.toString();
      if (response.status === 303 || ((response.status === 301 || response.status === 302) && currentMethod === "POST")) {
        currentMethod = "GET";
      }
      continue;
    }

    return response;
  }

  throw new Error("Unable to complete the API request.");
}

export async function POST(req: NextRequest) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const contentLength = Number(req.headers.get("content-length") || 0);
    if (contentLength > MAX_PROXY_BODY_BYTES) {
      return NextResponse.json(
        { error: "Proxy request is too large. Maximum size is 16 KB." },
        { status: 413, headers: { "Cache-Control": "no-store" } }
      );
    }

    const rawBody = await readLimitedBody(req);

    let payload: unknown;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Request body must be valid JSON." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NextResponse.json(
        { error: "Request body must be a JSON object." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const input = payload as Record<string, unknown>;
    if (typeof input.url !== "string" || input.url.length > 2_048) {
      return NextResponse.json(
        { error: "A valid URL of at most 2,048 characters is required." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (input.method !== undefined && input.method !== "GET" && input.method !== "POST") {
      return NextResponse.json(
        { error: "Only GET and POST methods are supported." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const method = (input.method ?? "GET") as "GET" | "POST";
    const headers = getSafeHeaders(input.headers);
    const upstream = await requestWithSafeRedirects(input.url, method, headers, controller.signal);
    const contentType = upstream.headers["content-type"] ?? "";
    const isJson = Array.isArray(contentType)
      ? contentType.some((value) => value.includes("application/json"))
      : contentType.includes("application/json");

    let data: unknown = upstream.body;
    if (isJson) {
      try {
        data = JSON.parse(upstream.body);
      } catch {
        data = upstream.body;
      }
    }

    if (upstream.status === 304) {
      return NextResponse.json(
        { error: "The upstream API returned 304 Not Modified, which this proxy does not support." },
        { status: 502, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (upstream.status < 200 || upstream.status >= 300) {
      return NextResponse.json(
        {
          error: `HTTP ${upstream.status}: ${upstream.statusText}`,
          details: data,
        },
        {
          status: upstream.status,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    return NextResponse.json(
      { data, status: upstream.status },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    const message =
      error instanceof Error && error.message === "Request timed out."
        ? "Request timed out after 10 seconds."
        : error instanceof Error
          ? error.message
          : "Failed to fetch external API.";

    const status = message.includes("too large")
      ? 413
      : message === "Request timed out."
        ? 504
        : 400;
    return NextResponse.json(
      { error: message },
      { status, headers: { "Cache-Control": "no-store" } }
    );
  } finally {
    clearTimeout(timeout);
  }
}
