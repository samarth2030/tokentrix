"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { downloadText } from "@/lib/utils";

function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let current: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (char === '"' && next === '"') { field += '"'; i++; }
      else if (char === '"') { inQuotes = false; }
      else { field += char; }
    } else {
      if (char === '"') { inQuotes = true; }
      else if (char === ",") { current.push(field); field = ""; }
      else if (char === "\n") { current.push(field); rows.push(current); current = []; field = ""; }
      else if (char === "\r") { /* ignore */ }
      else { field += char; }
    }
  }
  // last field
  if (field.length > 0 || current.length > 0) {
    current.push(field);
    rows.push(current);
  }

  const clean = rows.filter((r) => r.some((c) => c.trim() !== ""));
  if (clean.length === 0) return [];
  const headers = clean[0].map((h) => h.trim());
  return clean.slice(1).map((row) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => { obj[h || `column_${idx + 1}`] = row[idx] ?? ""; });
    return obj;
  });
}

export function CsvToJson() {
  const [input, setInput] = useState(`name,role,score
Ada,Engineer,98
Linus,Maintainer,99`);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      const rows = parseCsv(input);
      if (rows.length === 0) throw new Error("No CSV rows found. Make sure the first row contains headers.");
      setOutput(JSON.stringify(rows, null, 2));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to parse CSV");
      setOutput("");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={convert} type="button">Convert to JSON</button>
        <button className="btn btn-secondary" onClick={() => { setInput(""); setOutput(""); setError(""); }} type="button">Clear</button>
        {output && <button className="btn btn-secondary" onClick={() => downloadText("data.json", output, "application/json;charset=utf-8")} type="button">Download JSON</button>}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="csv-in">CSV input</label>
          <textarea id="csv-in" className="input-base" style={{ minHeight: 320 }} value={input} onChange={(e) => setInput(e.target.value)} placeholder="name,age&#10;Ada,36" />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0">JSON output</label>
            {output && <CopyButton text={output} />}
          </div>
          <pre className="result-box" style={{ minHeight: 320 }}>{error ? <span style={{ color: "var(--danger)" }}>{error}</span> : (output || "[ { ... } ]")}</pre>
        </div>
      </div>
    </div>
  );
}