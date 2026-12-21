"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";

export function JsonFormatter() {
  const [input, setInput] = useState(`{"name":"Tokentrix","tools":25,"fast":true,"tags":["ai","dev"]}`);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [indent, setIndent] = useState(2);

  const format = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, indent));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutput("");
    }
  };

  const minify = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutput("");
    }
  };

  const validate = () => {
    try {
      JSON.parse(input);
      setError("");
      setOutput("✅ Valid JSON");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutput("");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label className="label" htmlFor="indent">Indent</label>
          <select id="indent" className="input-base !w-28" value={indent} onChange={(e) => setIndent(Number(e.target.value))}>
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
            <option value={1}>1 space</option>
          </select>
        </div>
        <button className="btn btn-primary" onClick={format} type="button">Format / Prettify</button>
        <button className="btn btn-secondary" onClick={minify} type="button">Minify</button>
        <button className="btn btn-secondary" onClick={validate} type="button">Validate</button>
        <button className="btn btn-ghost" onClick={() => { setInput(""); setOutput(""); setError(""); }} type="button">Clear</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="json-fmt-in">Input JSON</label>
          <textarea id="json-fmt-in" className="input-base" style={{ minHeight: 340 }} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Paste JSON here..." />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0">Output</label>
            {output && !error && <CopyButton text={output} />}
          </div>
          <pre className="result-box" style={{ minHeight: 340 }}>
            {error ? <span style={{ color: "var(--danger)" }}>❌ {error}</span> : (output || "// Formatted JSON will appear here")}
          </pre>
        </div>
      </div>
    </div>
  );
}
