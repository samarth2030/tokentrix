"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";

function toPascalCase(str: string): string {
  return str
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase())
    .replace(/^[a-z]/, (c) => c.toUpperCase())
    .replace(/[^a-zA-Z0-9]/g, "") || "Root";
}

function inferType(value: unknown, name: string, interfaces: Map<string, string>, seen: Set<string>): string {
  if (value === null) return "null";
  if (Array.isArray(value)) {
    if (value.length === 0) return "unknown[]";
    const types = Array.from(new Set(value.map((v) => inferType(v, name + "Item", interfaces, seen))));
    const inner = types.length === 1 ? types[0] : `(${types.join(" | ")})`;
    return `${inner}[]`;
  }
  if (typeof value === "object") {
    const ifaceName = toPascalCase(name);
    buildInterface(value as Record<string, unknown>, ifaceName, interfaces, seen);
    return ifaceName;
  }
  if (typeof value === "number") return Number.isInteger(value) ? "number" : "number";
  if (typeof value === "boolean") return "boolean";
  if (typeof value === "string") return "string";
  return "unknown";
}

function buildInterface(obj: Record<string, unknown>, name: string, interfaces: Map<string, string>, seen: Set<string>) {
  if (seen.has(name)) return;
  seen.add(name);
  const lines: string[] = [];
  for (const [key, val] of Object.entries(obj)) {
    const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
    const type = inferType(val, key, interfaces, seen);
    lines.push(`  ${safeKey}: ${type};`);
  }
  interfaces.set(name, `export interface ${name} {\n${lines.join("\n")}\n}`);
}

export function JsonToTypescript() {
  const [input, setInput] = useState(`{
  "id": 1,
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "isActive": true,
  "tags": ["math", "computing"],
  "address": {
    "city": "London",
    "country": "UK"
  }
}`);
  const [rootName, setRootName] = useState("Root");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      const parsed = JSON.parse(input);
      const interfaces = new Map<string, string>();
      const seen = new Set<string>();
      if (Array.isArray(parsed)) {
        if (parsed.length === 0) {
          setOutput(`export type ${toPascalCase(rootName)} = unknown[];`);
        } else {
          const t = inferType(parsed[0], rootName + "Item", interfaces, seen);
          const ordered = Array.from(interfaces.values());
          ordered.push(`export type ${toPascalCase(rootName)} = ${t}[];`);
          setOutput(ordered.join("\n\n"));
        }
      } else if (typeof parsed === "object" && parsed !== null) {
        buildInterface(parsed as Record<string, unknown>, toPascalCase(rootName), interfaces, seen);
        // root should be first
        const rootKey = toPascalCase(rootName);
        const root = interfaces.get(rootKey);
        const rest = Array.from(interfaces.entries()).filter(([k]) => k !== rootKey).map(([, v]) => v);
        setOutput([root, ...rest].filter(Boolean).join("\n\n"));
      } else {
        setOutput(`export type ${toPascalCase(rootName)} = ${typeof parsed};`);
      }
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutput("");
    }
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        <div>
          <label className="label" htmlFor="ts-root">Root interface name</label>
          <input id="ts-root" className="input-base" value={rootName} onChange={(e) => setRootName(e.target.value)} />
        </div>
        <div className="md:col-span-2 flex gap-2">
          <button className="btn btn-primary" onClick={convert} type="button">Generate TypeScript</button>
          <button className="btn btn-secondary" onClick={() => { setInput(""); setOutput(""); setError(""); }} type="button">Clear</button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="json-in">JSON input</label>
          <textarea id="json-in" className="input-base" style={{ minHeight: 320 }} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Paste JSON here..." />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0">TypeScript output</label>
            {output && <CopyButton text={output} />}
          </div>
          <pre className="result-box" style={{ minHeight: 320 }}>{error ? <span style={{ color: "var(--danger)" }}>{error}</span> : (output || "// Generated TypeScript will appear here")}</pre>
        </div>
      </div>
    </div>
  );
}

