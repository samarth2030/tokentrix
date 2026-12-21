"use client";

import { useState } from "react";
import YAML from "yaml";
import { CopyButton } from "@/components/CopyButton";

export function YamlToJson() {
  const [mode, setMode] = useState<"yaml-to-json" | "json-to-yaml">("yaml-to-json");
  const [input, setInput] = useState(`name: Tokentrix
version: 1
features:
  - token counter
  - json tools
meta:
  fast: true
  backend: false`);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      if (mode === "yaml-to-json") {
        const parsed = YAML.parse(input);
        setOutput(JSON.stringify(parsed, null, 2));
      } else {
        const parsed = JSON.parse(input);
        setOutput(YAML.stringify(parsed));
      }
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed");
      setOutput("");
    }
  };

  const swap = () => {
    setMode((m) => (m === "yaml-to-json" ? "json-to-yaml" : "yaml-to-json"));
    if (output && !error) {
      setInput(output);
      setOutput("");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-lg border p-1" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <button className={`px-3 py-1.5 text-[12px] rounded-md ${mode === "yaml-to-json" ? "pill-toggle active" : "pill-toggle"}`} onClick={() => setMode("yaml-to-json")} type="button">YAML → JSON</button>
          <button className={`px-3 py-1.5 text-[12px] rounded-md ${mode === "json-to-yaml" ? "pill-toggle active" : "pill-toggle"}`} onClick={() => setMode("json-to-yaml")} type="button">JSON → YAML</button>
        </div>
        <button className="btn btn-primary" onClick={convert} type="button">Convert</button>
        <button className="btn btn-secondary" onClick={swap} type="button">Swap direction</button>
        <button className="btn btn-ghost" onClick={() => { setInput(""); setOutput(""); setError(""); }} type="button">Clear</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="yaml-in">{mode === "yaml-to-json" ? "YAML input" : "JSON input"}</label>
          <textarea id="yaml-in" className="input-base" style={{ minHeight: 340 }} value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0">{mode === "yaml-to-json" ? "JSON output" : "YAML output"}</label>
            {output && <CopyButton text={output} />}
          </div>
          <pre className="result-box" style={{ minHeight: 340 }}>{error ? <span style={{ color: "var(--danger)" }}>{error}</span> : (output || "Converted output will appear here")}</pre>
        </div>
      </div>
    </div>
  );
}
