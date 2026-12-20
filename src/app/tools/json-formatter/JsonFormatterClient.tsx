"use client";

import { useState } from "react";
import { Check, Copy, FileCode2, Minimize2, Sparkles, Trash2 } from "lucide-react";

const SAMPLE_JSON = `{"project":"QuickTools","version":1.0,"clientSide":true,"features":["JSON Formatter","Image Compressor","JWT Decoder"],"metrics":{"serverCost":0,"avgLoadMs":180}}`;

export default function JsonFormatterClient() {
  const [input, setInput] = useState<string>("");
  const [output, setOutput] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [indent, setIndent] = useState<number>(2);
  const [copied, setCopied] = useState<boolean>(false);

  const handleFormat = (rawValue: string = input, spaces: number = indent) => {
    if (!rawValue.trim()) {
      setOutput("");
      setError(null);
      return;
    }
    try {
      const parsed = JSON.parse(rawValue);
      setOutput(JSON.stringify(parsed, null, spaces));
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleMinify = () => {
    if (!input.trim()) return;
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleLoadSample = () => {
    setInput(SAMPLE_JSON);
    handleFormat(SAMPLE_JSON, indent);
  };

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleFormat()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Sparkles className="h-4 w-4" /> Format / Beautify
          </button>
          <button
            onClick={handleMinify}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Minimize2 className="h-4 w-4" /> Minify
          </button>
          <select
            value={indent}
            onChange={(e) => {
              const newIndent = Number(e.target.value);
              setIndent(newIndent);
              handleFormat(input, newIndent);
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-700"
            aria-label="Indentation spaces"
          >
            <option value={2}>2 Spaces</option>
            <option value={4}>4 Spaces</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleLoadSample}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <FileCode2 className="h-3.5 w-3.5" /> Load Sample
          </button>
          <button
            onClick={() => {
              setInput("");
              setOutput("");
              setError(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <strong>Invalid JSON:</strong> {error}
        </div>
      )}

      {/* Split Editor */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Raw JSON Input
          </label>
          <textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              handleFormat(e.target.value, indent);
            }}
            placeholder='Paste your raw JSON here, e.g. {"hello": "world"}'
            className="h-96 w-full resize-none rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-sm text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none"
            spellCheck={false}
          />
        </div>

        <div className="flex flex-col space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Formatted Output
            </label>
            <button
              onClick={handleCopy}
              disabled={!output}
              className="inline-flex items-center gap-1 rounded bg-slate-800 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-700 disabled:opacity-40"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied!" : "Copy JSON"}
            </button>
          </div>
          <textarea
            readOnly
            value={output}
            placeholder="Formatted JSON will appear here automatically..."
            className="h-96 w-full resize-none rounded-lg border border-slate-300 bg-slate-900 p-3 font-mono text-sm text-emerald-400 focus:outline-none"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}