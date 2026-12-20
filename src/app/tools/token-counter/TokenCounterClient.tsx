"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

interface ModelPricing {
  name: string;
  inputPerMillion: number;
  contextLimit: number;
}

const MODELS: ModelPricing[] = [
  { name: "Gemini 2.5 Flash", inputPerMillion: 0.15, contextLimit: 1000000 },
  { name: "Gemini 2.5 Pro", inputPerMillion: 1.25, contextLimit: 2000000 },
  { name: "GPT-4o", inputPerMillion: 2.5, contextLimit: 128000 },
  { name: "Claude 3.7 Sonnet", inputPerMillion: 3.0, contextLimit: 200000 },
];

export default function TokenCounterClient() {
  const [text, setText] = useState("");

  const characters = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  // Standard heuristic for English/code: ~4 characters or ~0.75 words per token
  const estimatedTokens = text.trim()
    ? Math.max(Math.ceil(characters / 4), Math.ceil(words * 1.33))
    : 0;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Live Metric Cards */}
      <div className="grid grid-cols-1 gap-2.5 xs:grid-cols-3 sm:grid-cols-3 sm:gap-4">
        <div className="min-w-0 rounded-lg border border-indigo-100 bg-indigo-50/70 px-3 py-3.5 text-center sm:p-4">
          <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-indigo-700 sm:text-xs">
            Est. Tokens
          </p>
          <p className="mt-1 break-all text-lg font-extrabold tabular-nums text-indigo-900 sm:break-normal sm:text-2xl md:text-3xl">
            {estimatedTokens.toLocaleString()}
          </p>
        </div>

        <div className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3.5 text-center sm:p-4">
          <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-slate-500 sm:text-xs">
            Words
          </p>
          <p className="mt-1 break-all text-lg font-extrabold tabular-nums text-slate-800 sm:break-normal sm:text-2xl md:text-3xl">
            {words.toLocaleString()}
          </p>
        </div>

        <div className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3.5 text-center sm:p-4">
          <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-slate-500 sm:text-xs">
            Characters
          </p>
          <p className="mt-1 break-all text-lg font-extrabold tabular-nums text-slate-800 sm:break-normal sm:text-2xl md:text-3xl">
            {characters.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Text Input */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="token-counter-input"
            className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 sm:text-xs"
          >
            Paste Prompt, Article, or Code
          </label>
          <button
            type="button"
            onClick={() => setText("")}
            className="inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-50 hover:underline"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
        <textarea
          id="token-counter-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your prompt or document here to calculate token count and API input cost..."
          className="h-48 w-full resize-y rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm leading-relaxed text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none sm:h-64 sm:p-3.5"
        />
      </div>

      {/* Model Cost Breakdown Table */}
      <div className="w-full overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full min-w-[460px] text-left text-xs sm:text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-600 sm:text-xs">
            <tr>
              <th className="px-3 py-2.5 sm:px-4 sm:py-3">Model</th>
              <th className="px-3 py-2.5 sm:px-4 sm:py-3">Context Used</th>
              <th className="px-3 py-2.5 sm:px-4 sm:py-3">Est. Input Cost (USD)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {MODELS.map((model) => {
              const cost = (estimatedTokens / 1_000_000) * model.inputPerMillion;
              const pct = Math.min(100, (estimatedTokens / model.contextLimit) * 100);
              return (
                <tr key={model.name} className="hover:bg-slate-50/60">
                  <td className="px-3 py-2.5 font-medium text-slate-900 sm:px-4 sm:py-3">
                    {model.name}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5 tabular-nums text-slate-600 sm:px-4 sm:py-3">
                    {pct.toFixed(2)}%
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5 font-mono tabular-nums text-emerald-700 sm:px-4 sm:py-3">
                    ${cost.toFixed(6)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}