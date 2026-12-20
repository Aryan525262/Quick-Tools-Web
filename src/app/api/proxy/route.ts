import { NextRequest, NextResponse } from "next/server";

function isPrivateOrInvalidUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return true;

    const host = parsed.hostname.toLowerCase();
    // Block localhost and common internal network addresses (SSRF protection)
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "::1" ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host.startsWith("169.254.") ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return true;
    }
    return false;
  } catch {
    return true;
  }
}

export async function POST(req: NextRequest) {
  try {
    const { url, method = "GET", headers = {} } = await req.json();

    if (!url || typeof url !== "string" || isPrivateOrInvalidUrl(url)) {
      return NextResponse.json(
        { error: "Invalid or restricted URL. Only public http/https URLs are allowed." },
        { status: 400 }
      );
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000); // 10s timeout

    const upstreamRes = await fetch(url, {
      method: method === "POST" ? "POST" : "GET",
      headers: {
        Accept: "application/json",
        ...headers,
      },
      signal: controller.signal,
    });

    clearTimeout(timeout);

    const contentType = upstreamRes.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
      ? await upstreamRes.json()
      : await upstreamRes.text();

    if (!upstreamRes.ok) {
      return NextResponse.json(
        { error: `HTTP ${upstreamRes.status}: ${upstreamRes.statusText}`, details: data },
        { status: upstreamRes.status }
      );
    }

    return NextResponse.json({ data, status: upstreamRes.status });
  } catch (err) {
    const message = (err as Error).name === "AbortError"
      ? "Request timed out after 10 seconds."
      : (err as Error).message || "Failed to fetch external API.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}