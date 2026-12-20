"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Clock, FileCode2, Trash2 } from "lucide-react";

const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfOTg3NjU0IiwibmFtZSI6IkFyeWFuIE9zZXIiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3MzU2ODk2MDAsImV4cCI6MTg5MzQ1NjAwMH0.dummysignature123456789";

type ExpirationStatus = {
  expired: boolean;
  formattedDate: string;
};

type DecodeResult = {
  headerJson: string;
  payloadJson: string;
  error: string | null;
  expStatus: ExpirationStatus | null;
};

const EMPTY_RESULT: DecodeResult = {
  headerJson: "",
  payloadJson: "",
  error: null,
  expStatus: null,
};

function decodeBase64Url(str: string): string {
  const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    "=",
  );

  return decodeURIComponent(
    atob(padded)
      .split("")
      .map((character) => `%${("00" + character.charCodeAt(0).toString(16)).slice(-2)}`)
      .join(""),
  );
}

function decodeJwt(value: string, now: number): DecodeResult {
  const trimmed = value.trim();
  if (!trimmed) return EMPTY_RESULT;

  const parts = trimmed.split(".");
  if (parts.length !== 3 || parts.some((part) => !part)) {
    return {
      ...EMPTY_RESULT,
      error:
        "Invalid JWT format. A standard JWT must contain 3 dot-separated segments (Header.Payload.Signature).",
    };
  }

  try {
    const headerObj: unknown = JSON.parse(decodeBase64Url(parts[0]));
    const payloadObj: unknown = JSON.parse(decodeBase64Url(parts[1]));

    if (
      typeof headerObj !== "object" ||
      headerObj === null ||
      typeof payloadObj !== "object" ||
      payloadObj === null
    ) {
      throw new Error("JWT header and payload must be JSON objects.");
    }

    const payload = payloadObj as Record<string, unknown>;
    let expStatus: ExpirationStatus | null = null;

    if (typeof payload.exp === "number" && Number.isFinite(payload.exp)) {
      const expDate = new Date(payload.exp * 1000);
      expStatus = {
        expired: expDate.getTime() < now,
        formattedDate: expDate.toUTCString(),
      };
    }

    return {
      headerJson: JSON.stringify(headerObj, null, 2),
      payloadJson: JSON.stringify(payloadObj, null, 2),
      error: null,
      expStatus,
    };
  } catch {
    return {
      ...EMPTY_RESULT,
      error:
        "Unable to decode Base64URL segments. Ensure the token is valid and uncorrupted.",
    };
  }
}

export default function JwtDecoderClient() {
  const [token, setToken] = useState("");
  const [decoded, setDecoded] = useState<DecodeResult>(EMPTY_RESULT);

  const handleTokenChange = (value: string) => {
    setToken(value);
    setDecoded(decodeJwt(value, Date.now()));
  };

  const loadSample = () => {
    setToken(SAMPLE_JWT);
    setDecoded(decodeJwt(SAMPLE_JWT, Date.now()));
  };

  const clearToken = () => {
    setToken("");
    setDecoded(EMPTY_RESULT);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Paste Bearer / JWT Token
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={loadSample}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <FileCode2 className="h-3.5 w-3.5" /> Load Sample JWT
          </button>
          <button
            type="button"
            onClick={clearToken}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
      </div>

      <textarea
        value={token}
        onChange={(event) => handleTokenChange(event.target.value)}
        placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
        aria-label="JWT token input"
        className="h-28 w-full resize-none rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-sm text-indigo-700 focus:border-indigo-500 focus:bg-white focus:outline-none"
        spellCheck={false}
      />

      {decoded.error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{decoded.error}</span>
        </div>
      )}

      {decoded.expStatus && (
        <div
          className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium ${
            decoded.expStatus.expired
              ? "border-amber-200 bg-amber-50 text-amber-800"
              : "border-emerald-200 bg-emerald-50 text-emerald-800"
          }`}
        >
          {decoded.expStatus.expired ? (
            <Clock className="h-4 w-4 text-amber-600" />
          ) : (
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          )}
          <span>
            {decoded.expStatus.expired
              ? "Token Expired on:"
              : "Token Active — Expires on:"}{" "}
            <strong>{decoded.expStatus.formattedDate}</strong>
          </span>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-rose-600">
            Header (Algorithm & Token Type)
          </label>
          <pre className="h-64 overflow-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-sm text-rose-300">
            {decoded.headerJson || "// Decoded header appears here"}
          </pre>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Payload (Claims & User Data)
          </label>
          <pre className="h-64 overflow-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-sm text-emerald-300">
            {decoded.payloadJson || "// Decoded payload claims appear here"}
          </pre>
        </div>
      </div>

      <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
        This tool only decodes the JWT. It does not verify the signature or
        prove that the token is authentic. Avoid pasting production secrets or
        tokens you are not authorized to disclose.
      </p>
    </div>
  );
}
