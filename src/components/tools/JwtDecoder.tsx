"use client";

import { useState } from "react";

type DecodedPart = Record<string, unknown> | unknown[] | string | number | boolean | null;

function decodeSegment(segment: string): DecodedPart {
  const normalized = segment.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes)) as DecodedPart;
}

export default function JwtDecoder() {
  const [token, setToken] = useState("");
  const [header, setHeader] = useState("");
  const [payload, setPayload] = useState("");
  const [error, setError] = useState("");

  function decode() {
    try {
      const parts = token.trim().split(".");
      if (parts.length !== 3 || parts.some((part) => !part)) throw new Error("A JWT must contain three non-empty segments separated by dots.");
      const decodedHeader = decodeSegment(parts[0]);
      const decodedPayload = decodeSegment(parts[1]);
      setHeader(JSON.stringify(decodedHeader, null, 2));
      setPayload(JSON.stringify(decodedPayload, null, 2));
      setError("");
    } catch (caught) {
      setHeader("");
      setPayload("");
      setError(caught instanceof Error ? caught.message : "Unable to decode this token.");
    }
  }

  return (
    <div className="editor-card">
      <label className="field-label" htmlFor="jwt-input">JWT token</label>
      <textarea id="jwt-input" className="code-editor jwt-input" spellCheck={false} value={token} onChange={(event) => setToken(event.target.value)} placeholder="Paste your JWT here..." />
      <div className="editor-actions"><button className="button-primary" type="button" onClick={decode}>Decode token</button><button className="button-secondary" type="button" onClick={() => { setToken(""); setHeader(""); setPayload(""); setError(""); }}>Clear</button></div>
      {error && <p className="tool-error" role="alert">{error}</p>}
      {(header || payload) && <div className="decoded-grid"><section><h3>Header</h3><pre>{header}</pre></section><section><h3>Payload</h3><pre>{payload}</pre></section></div>}
      <div className="security-warning"><strong>Important security note</strong><p>This tool only decodes the JWT header and payload. It does not verify the signature, validate claims, or establish that the token is trustworthy. Never paste a live production token or secret into a tool unless you are comfortable exposing it on your own device.</p></div>
      <p className="editor-footnote">Decoding happens locally in your browser. The token is not sent to our server.</p>
    </div>
  );
}
