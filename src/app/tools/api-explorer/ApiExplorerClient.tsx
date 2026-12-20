"use client";

import { useState, useMemo } from "react";
import {
  Play,
  Copy,
  Check,
  KeyRound,
  AlertCircle,
  Sparkles,
  Code2,
  Database,
  LayoutTemplate,
  BarChart3,
  Trash2,
} from "lucide-react";

type AuthType = "bearer" | "header-x-api-key" | "query-param" | "none";
type UseCase = "all" | "ui-display" | "database" | "analytics";

interface AnalyzedField {
  path: string;
  tsType: string;
  sampleValue: string;
  category: UseCase | "general";
  recommendation: string;
}

const SAMPLE_RESPONSE = {
  status: "success",
  data: {
    user_id: "usr_8f92a1",
    full_name: "Aryan Oser",
    avatar_url: "https://cdn.example.com/avatars/aryan.png",
    email: "aryan@example.com",
    role: "developer",
    is_verified: true,
    created_at: "2026-01-15T09:30:00Z",
    metrics: {
      total_projects: 14,
      monthly_revenue_inr: 28500,
      avg_response_ms: 142,
    },
  },
};

function classifyField(
  key: string,
  value: unknown
): { category: UseCase | "general"; reason: string } {
  const k = key.toLowerCase();

  if (
    k === "id" ||
    k.endsWith("_id") ||
    k.endsWith("id") ||
    k.includes("uuid") ||
    k.includes("slug")
  ) {
    return {
      category: "database",
      reason: "Best for unique keys, routing URLs, or database relations.",
    };
  }
  if (
    k.includes("created") ||
    k.includes("updated") ||
    k.includes("date") ||
    k.includes("_at")
  ) {
    return {
      category: "database",
      reason: "Use for sorting timelines, logs, or audit history.",
    };
  }
  if (
    k.includes("name") ||
    k.includes("title") ||
    k.includes("label") ||
    k.includes("bio") ||
    k.includes("description")
  ) {
    return {
      category: "ui-display",
      reason: "Primary human-readable text for cards, headers, and lists.",
    };
  }
  if (
    k.includes("image") ||
    k.includes("avatar") ||
    k.includes("logo") ||
    k.includes("thumbnail") ||
    (typeof value === "string" &&
      value.match(/^https?:\/\/.*\.(png|jpg|jpeg|webp|svg)/i))
  ) {
    return {
      category: "ui-display",
      reason: "Direct media asset—render inside <img> tags.",
    };
  }
  if (
    k.includes("email") ||
    k.includes("status") ||
    k.includes("role") ||
    k.startsWith("is_") ||
    k.startsWith("has_")
  ) {
    return {
      category: "ui-display",
      reason: "Great for badges, permission checks, or conditional UI.",
    };
  }
  if (
    typeof value === "number" ||
    k.includes("count") ||
    k.includes("total") ||
    k.includes("price") ||
    k.includes("revenue") ||
    k.includes("score") ||
    k.includes("rate")
  ) {
    return {
      category: "analytics",
      reason: "Numeric metric—ideal for charts, KPIs, and calculations.",
    };
  }

  return {
    category: "general",
    reason: "General metadata or nested payload value.",
  };
}

function analyzeJson(obj: unknown, prefix = ""): AnalyzedField[] {
  const results: AnalyzedField[] = [];
  if (obj === null || typeof obj !== "object") return results;

  if (Array.isArray(obj)) {
    if (obj.length > 0) {
      return analyzeJson(obj[0], prefix ? `${prefix}[0]` : "[0]");
    }
    return results;
  }

  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      results.push(...analyzeJson(value, path));
    } else if (
      Array.isArray(value) &&
      value.length > 0 &&
      typeof value[0] === "object"
    ) {
      results.push(...analyzeJson(value[0], `${path}[0]`));
    } else {
      const tsType =
        value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
      const sampleStr =
        typeof value === "string"
          ? `"${value.length > 42 ? value.slice(0, 42) + "..." : value}"`
          : JSON.stringify(value);
      const { category, reason } = classifyField(key, value);

      results.push({
        path,
        tsType,
        sampleValue: sampleStr ?? "null",
        category,
        recommendation: reason,
      });
    }
  }
  return results;
}

export default function ApiExplorerClient() {
  const [url, setUrl] = useState("https://jsonplaceholder.typicode.com/users/1");
  const [method, setMethod] = useState<"GET" | "POST">("GET");
  const [authType, setAuthType] = useState<AuthType>("bearer");
  const [apiKey, setApiKey] = useState("");
  const [queryKeyName, setQueryKeyName] = useState("api_key");
  const [rawPaste, setRawPaste] = useState("");
  const [mode, setMode] = useState<"live" | "paste">("live");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [responseJson, setResponseJson] = useState<unknown>(SAMPLE_RESPONSE);
  const [useCase, setUseCase] = useState<UseCase>("all");
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const handleRunRequest = async () => {
    setError(null);
    setLoading(true);

    try {
      let targetUrl = url.trim();
      const headers: Record<string, string> = {
        Accept: "application/json",
      };

      if (apiKey.trim()) {
        if (authType === "bearer") {
          headers["Authorization"] = `Bearer ${apiKey.trim()}`;
        } else if (authType === "header-x-api-key") {
          headers["x-api-key"] = apiKey.trim();
        } else if (authType === "query-param") {
          const separator = targetUrl.includes("?") ? "&" : "?";
          targetUrl = `${targetUrl}${separator}${encodeURIComponent(
            queryKeyName
          )}=${encodeURIComponent(apiKey.trim())}`;
        }
      }

      // Send via same-origin Next.js proxy to avoid browser CORS errors in console
      const proxyRes = await fetch("/api/proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl, method, headers }),
      });

      const proxyPayload = await proxyRes.json();
      if (!proxyRes.ok) {
        throw new Error(proxyPayload.error || `HTTP ${proxyRes.status}`);
      }

      setResponseJson(proxyPayload.data);
    } catch (err) {
      setError(`API Error: ${(err as Error).message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzePaste = () => {
    setError(null);
    try {
      const parsed = JSON.parse(rawPaste);
      setResponseJson(parsed);
    } catch {
      setError("Invalid JSON pasted. Please check quotes, commas, and brackets.");
    }
  };

  const analyzedFields = useMemo(() => analyzeJson(responseJson), [responseJson]);
  const filteredFields = useMemo(() => {
    if (useCase === "all") return analyzedFields;
    return analyzedFields.filter((f) => f.category === useCase);
  }, [analyzedFields, useCase]);

  const copyText = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedPath(text);
    setTimeout(() => setCopiedPath(null), 1800);
  };

  return (
    <div className="min-w-0 w-full space-y-5 sm:space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-col gap-2.5 border-b border-slate-200 pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <button
            type="button"
            onClick={() => setMode("live")}
            className={`rounded-lg px-3 py-2 text-xs font-medium transition sm:px-3.5 sm:py-1.5 sm:text-sm ${
              mode === "live"
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Live API Request
          </button>
          <button
            type="button"
            onClick={() => setMode("paste")}
            className={`rounded-lg px-3 py-2 text-xs font-medium transition sm:px-3.5 sm:py-1.5 sm:text-sm ${
              mode === "paste"
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Paste JSON Response
          </button>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
          <KeyRound className="h-3.5 w-3.5 shrink-0" />
          <span>API keys pass through our proxy to the API you choose</span>
        </span>
      </div>

      {/* Input Panel */}
      {mode === "live" ? (
        <div className="min-w-0 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
          <div className="flex flex-col gap-2 md:flex-row">
            <select
              aria-label="HTTP Method"
              value={method}
              onChange={(e) => setMethod(e.target.value as "GET" | "POST")}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 md:w-28"
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
            </select>
            <input
              type="url"
              aria-label="API Endpoint URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://api.example.com/v1/users"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleRunRequest}
              disabled={loading || !url.trim()}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 md:w-auto"
            >
              <Play className="h-4 w-4" />
              <span>{loading ? "Running..." : "Run Request"}</span>
            </button>
          </div>

          {/* Auth Controls */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <select
              aria-label="Authentication Type"
              value={authType}
              onChange={(e) => setAuthType(e.target.value as AuthType)}
              className="min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700"
            >
              <option value="bearer">Auth: Bearer Token</option>
              <option value="header-x-api-key">Auth: x-api-key Header</option>
              <option value="query-param">Auth: Query Parameter</option>
              <option value="none">No Authentication</option>
            </select>

            {authType === "query-param" && (
              <input
                type="text"
                aria-label="Query Parameter Name"
                value={queryKeyName}
                onChange={(e) => setQueryKeyName(e.target.value)}
                placeholder="Param name (e.g. api_key)"
                className="min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
            )}

            {authType !== "none" && (
              <input
                type="password"
                aria-label="API Key or Token"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste your API key (optional)"
                className={`min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none ${
                  authType === "query-param" ? "" : "sm:col-span-2"
                }`}
              />
            )}
          </div>
        </div>
      ) : (
        <div className="min-w-0 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
          <textarea
            aria-label="Paste JSON Response"
            value={rawPaste}
            onChange={(e) => setRawPaste(e.target.value)}
            placeholder='Paste any raw JSON API response here, e.g. {"id": 1, "name": "Product"}'
            className="h-36 w-full resize-y rounded-lg border border-slate-300 bg-white p-3 font-mono text-xs text-slate-800 focus:border-indigo-500 focus:outline-none sm:h-40"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleAnalyzePaste}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 sm:text-sm"
            >
              <Sparkles className="h-4 w-4" /> Analyze JSON
            </button>
            <button
              type="button"
              onClick={() => setRawPaste("")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs text-rose-700 sm:px-4 sm:text-sm">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span className="break-words">{error}</span>
        </div>
      )}

      {/* Requirement Filter Pills */}
      <div className="min-w-0 space-y-2">
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 sm:text-xs">
          Filter Best Fields For:
        </span>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {[
            { id: "all", label: "All Fields", icon: Code2 },
            { id: "ui-display", label: "UI / Frontend Cards", icon: LayoutTemplate },
            { id: "database", label: "Database & Keys", icon: Database },
            { id: "analytics", label: "Analytics & Metrics", icon: BarChart3 },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setUseCase(id as UseCase)}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition sm:px-3 ${
                useCase === id
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results Table + Raw JSON Preview */}
      <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
        {/* Field Recommender Table */}
        <div className="min-w-0 overflow-x-auto rounded-lg border border-slate-200 lg:col-span-2">
          <table className="w-full min-w-[540px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-600">
              <tr>
                <th className="px-3 py-2.5 sm:px-3.5">Field Path</th>
                <th className="px-3 py-2.5 sm:px-3.5">Type &amp; Sample</th>
                <th className="px-3 py-2.5 sm:px-3.5">Recommended Use</th>
                <th className="px-3 py-2.5 text-right sm:px-3.5">Copy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredFields.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                    No fields matched this requirement filter.
                  </td>
                </tr>
              ) : (
                filteredFields.map((field) => (
                  <tr key={field.path} className="hover:bg-slate-50">
                    <td className="break-all px-3 py-2.5 font-mono font-semibold text-indigo-700 sm:px-3.5">
                      {field.path}
                    </td>
                    <td className="max-w-[180px] px-3 py-2.5 sm:px-3.5">
                      <span className="inline-block rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-700">
                        {field.tsType}
                      </span>
                      <div className="mt-0.5 truncate text-slate-500">
                        {field.sampleValue}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-slate-700 sm:px-3.5">
                      {field.recommendation}
                    </td>
                    <td className="px-3 py-2.5 text-right sm:px-3.5">
                      <button
                        type="button"
                        onClick={() => copyText(field.path)}
                        className="inline-flex items-center gap-1 rounded border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                        title="Copy dot-notation path"
                      >
                        {copiedPath === field.path ? (
                          <Check className="h-3 w-3 text-emerald-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Raw JSON Viewer */}
        <div className="flex min-w-0 flex-col space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Raw JSON Structure
            </span>
            <button
              type="button"
              onClick={() => copyText(JSON.stringify(responseJson, null, 2))}
              className="shrink-0 text-xs font-medium text-indigo-600 hover:underline"
            >
              {copiedPath === JSON.stringify(responseJson, null, 2)
                ? "Copied!"
                : "Copy JSON"}
            </button>
          </div>
          <pre className="h-64 w-full overflow-auto rounded-lg border border-slate-200 bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-emerald-300 sm:h-80">
            {JSON.stringify(responseJson, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}