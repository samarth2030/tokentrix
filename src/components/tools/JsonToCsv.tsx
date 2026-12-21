"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { downloadText } from "@/lib/utils";

function toCsv(rows: Record<string, unknown>[]): string {
  const headers = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  const escape = (val: unknown) => {
    if (val === null || val === undefined) return "";
    const s = typeof val === "object" ? JSON.stringify(val) : String(val);
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  const lines = [headers.map(escape).join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => escape((row as Record<string, unknown>)[h])).join(","));
  }
  return lines.join("\n");
}

export function JsonToCsv() {
  const [input, setInput] = useState(`[
  { "name": "Ada", "role": "Engineer", "score": 98 },
  { "name": "Linus", "role": "Maintainer", "score": 99 }
]`);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      const parsed = JSON.parse(input);
      if (!Array.isArray(parsed)) throw new Error("Input must be a JSON array of objects.");
      const rows = parsed.map((item) => (typeof item === "object" && item !== null ? item as Record<string, unknown> : { value: item }));
      setOutput(toCsv(rows));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutput("");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={convert} type="button">Convert to CSV</button>
        <button className="btn btn-secondary" onClick={() => { setInput(""); setOutput(""); setError(""); }} type="button">Clear</button>
        {output && <button className="btn btn-secondary" onClick={() => downloadText("data.csv", output, "text/csv;charset=utf-8")} type="button">Download CSV</button>}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="jcsv-in">JSON array input</label>
          <textarea id="jcsv-in" className="input-base" style={{ minHeight: 320 }} value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0">CSV output</label>
            {output && <CopyButton text={output} />}
          </div>
          <pre className="result-box" style={{ minHeight: 320 }}>{error ? <span style={{ color: "var(--danger)" }}>{error}</span> : (output || "name,role,score\n...")}</pre>
        </div>
      </div>
    </div>
  );
}