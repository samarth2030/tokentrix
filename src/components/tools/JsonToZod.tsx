"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";

function toCamelCase(str: string): string {
  const clean = str.replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/[^a-zA-Z0-9]/g, "");
  return clean ? clean[0].toLowerCase() + clean.slice(1) : "value";
}

function inferZod(value: unknown, key: string, schemas: Map<string, string>, seen: Set<string>): string {
  if (value === null) return "z.null()";
  if (typeof value === "string") return "z.string()";
  if (typeof value === "number") return Number.isInteger(value) ? "z.number().int()" : "z.number()";
  if (typeof value === "boolean") return "z.boolean()";
  if (Array.isArray(value)) {
    if (value.length === 0) return "z.array(z.unknown())";
    const types = Array.from(new Set(value.map((v) => inferZod(v, key + "Item", schemas, seen))));
    const inner = types.length === 1 ? types[0] : `z.union([${types.join(", ")}])`;
    return `z.array(${inner})`;
  }
  if (typeof value === "object") {
    const name = toCamelCase(key) + "Schema";
    buildSchema(value as Record<string, unknown>, name, schemas, seen);
    return name;
  }
  return "z.unknown()";
}

function buildSchema(obj: Record<string, unknown>, name: string, schemas: Map<string, string>, seen: Set<string>) {
  if (seen.has(name)) return;
  seen.add(name);
  const entries: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
    entries.push(`  ${safeKey}: ${inferZod(v, k, schemas, seen)},`);
  }
  schemas.set(name, `const ${name} = z.object({\n${entries.join("\n")}\n});`);
}

export function JsonToZod() {
  const [input, setInput] = useState(`{
  "id": 1,
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "isActive": true,
  "tags": ["math", "computing"],
  "profile": { "website": "https://example.com", "age": 36 }
}`);
  const [rootName, setRootName] = useState("schema");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      const parsed = JSON.parse(input);
      const schemas = new Map<string, string>();
      const seen = new Set<string>();
      const root = toCamelCase(rootName) || "schema";
      let rootLine = "";
      if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
        buildSchema(parsed as Record<string, unknown>, root, schemas, seen);
        // ensure root is last? actually we want dependencies first
        const rootDef = schemas.get(root);
        const rest = Array.from(schemas.entries()).filter(([k]) => k !== root).map(([, v]) => v);
        rootLine = [...rest, rootDef].filter(Boolean).join("\n\n");
        setOutput(`import { z } from "zod";\n\n${rootLine}\n\nexport type ${root[0].toUpperCase() + root.slice(1)} = z.infer<typeof ${root}>;`);
      } else if (Array.isArray(parsed)) {
        const itemType = parsed.length > 0 ? inferZod(parsed[0], "item", schemas, seen) : "z.unknown()";
        const deps = Array.from(schemas.values());
        const pre = deps.length ? deps.join("\n\n") + "\n\n" : "";
        setOutput(`import { z } from "zod";\n\n${pre}export const ${root} = z.array(${itemType});\n\nexport type ${root[0].toUpperCase() + root.slice(1)} = z.infer<typeof ${root}>;`);
      } else {
        const t = inferZod(parsed, "value", schemas, seen);
        setOutput(`import { z } from "zod";\n\nexport const ${root} = ${t};`);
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
          <label className="label" htmlFor="zod-root">Root schema name</label>
          <input id="zod-root" className="input-base" value={rootName} onChange={(e) => setRootName(e.target.value)} />
        </div>
        <div className="md:col-span-2 flex gap-2">
          <button className="btn btn-primary" onClick={convert} type="button">Generate Zod schema</button>
          <button className="btn btn-secondary" onClick={() => { setInput(""); setOutput(""); setError(""); }} type="button">Clear</button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="zod-json">JSON input</label>
          <textarea id="zod-json" className="input-base" style={{ minHeight: 320 }} value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0">Zod schema output</label>
            {output && <CopyButton text={output} />}
          </div>
          <pre className="result-box" style={{ minHeight: 320 }}>{error ? <span style={{ color: "var(--danger)" }}>{error}</span> : (output || "// Generated Zod schema will appear here")}</pre>
        </div>
      </div>
    </div>
  );
}

