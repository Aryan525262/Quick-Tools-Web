"use client";

import { useState } from "react";

const sample = '{\n  "name": "QuickTools",\n  "free": true,\n  "tools": ["formatter", "validator"]\n}';

export default function JsonFormatter() {
  const [input, setInput] = useState(sample);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  function transform(mode: "pretty" | "minify") {
    try {
      const parsed: unknown = JSON.parse(input);
      setOutput(mode === "pretty" ? JSON.stringify(parsed, null, 2) : JSON.stringify(parsed));
      setError("");
    } catch (caught) {
      setOutput("");
      setError(caught instanceof Error ? caught.message : "Invalid JSON. Check your input and try again.");
    }
  }

  async function copyOutput() {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
    } catch {
      setError("Clipboard access is unavailable. Select the output and copy it manually.");
    }
  }

  function downloadOutput() {
    if (!output) return;
    const blob = new Blob([output], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "formatted.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="editor-card">
      <div className="editor-toolbar"><span>JSON input</span><button type="button" className="text-button" onClick={() => { setInput(sample); setOutput(""); setError(""); }}>Load example</button></div>
      <textarea className="code-editor" spellCheck={false} value={input} onChange={(event) => setInput(event.target.value)} aria-label="JSON input" placeholder="Paste your JSON here..." />
      <div className="editor-actions">
        <button className="button-primary" type="button" onClick={() => transform("pretty")}>Format JSON</button>
        <button className="button-secondary" type="button" onClick={() => transform("minify")}>Minify</button>
        <button className="button-secondary" type="button" onClick={() => { try { JSON.parse(input); setError(""); setOutput("Valid JSON ✓"); } catch (caught) { setError(caught instanceof Error ? caught.message : "Invalid JSON"); setOutput(""); } }}>Validate</button>
      </div>
      {error && <p className="tool-error" role="alert">{error}</p>}
      <div className="editor-toolbar output-toolbar"><span>Output</span><div><button type="button" className="text-button" onClick={copyOutput} disabled={!output || output === "Valid JSON ✓"}>Copy</button><button type="button" className="text-button" onClick={downloadOutput} disabled={!output || output === "Valid JSON ✓"}>Download</button></div></div>
      <textarea className="code-editor output-editor" readOnly value={output} aria-label="Formatted JSON output" placeholder="Your result will appear here..." />
      <p className="editor-footnote">Your JSON is processed locally in this browser. It is not uploaded to QuickTools.dev.</p>
    </div>
  );
}
