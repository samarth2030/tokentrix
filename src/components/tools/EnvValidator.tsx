"use client";

import { useMemo, useState } from "react";

interface EnvIssue {
  line: number;
  type: "error" | "warning";
  message: string;
}

function parseEnv(text: string) {
  const lines = text.split(/\r?\n/);
  const issues: EnvIssue[] = [];
  const seen = new Map<string, number>();
  const keys: string[] = [];

  lines.forEach((raw, idx) => {
    const line = idx + 1;
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const eq = raw.indexOf("=");
    if (eq === -1) {
      issues.push({ line, type: "error", message: "Missing '='. Expected KEY=VALUE." });
      return;
    }
    const key = raw.slice(0, eq).trim();
    const value = raw.slice(eq + 1);
    if (!/^[A-Z_][A-Z0-9_]*$/i.test(key)) {
      issues.push({ line, type: "warning", message: `Key "${key}" is unusual. Use letters, numbers, and underscores.` });
    }
    if (seen.has(key)) {
      issues.push({ line, type: "error", message: `Duplicate key "${key}" (first seen on line ${seen.get(key)}).` });
    } else {
      seen.set(key, line);
      keys.push(key);
    }
    if (value.trim() === "") {
      issues.push({ line, type: "warning", message: `Key "${key}" has an empty value.` });
    }
    if (/\s=\s?|\s?=\s/.test(raw) && raw.includes(" = ")) {
      issues.push({ line, type: "warning", message: `Spaces around '=' for "${key}" may be parsed unexpectedly.` });
    }
    if (value.startsWith(" ") ) {
      issues.push({ line, type: "warning", message: `Value for "${key}" starts with a space.` });
    }
  });

  return { issues, keys };
}

export function EnvValidator() {
  const [input, setInput] = useState(`DATABASE_URL=postgres://user:pass@localhost:5432/app
OPENAI_API_KEY=sk-xxxx
OPENAI_API_KEY=
# Next line is malformed
BROKEN_LINE
PORT = 3000`);
  const [requiredRaw, setRequiredRaw] = useState(`DATABASE_URL
OPENAI_API_KEY
NEXT_PUBLIC_APP_URL`);

  const result = useMemo(() => {
    const { issues, keys } = parseEnv(input);
    const required = requiredRaw.split(/\r?\n|,/).map((s) => s.trim()).filter(Boolean);
    const missing = required.filter((r) => !keys.includes(r));
    return { issues, keys, required, missing };
  }, [input, requiredRaw]);

  const errors = result.issues.filter((i) => i.type === "error");
  const warnings = result.issues.filter((i) => i.type === "warning");

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="env-in">.env content</label>
          <textarea id="env-in" className="input-base" style={{ minHeight: 300 }} value={input} onChange={(e) => setInput(e.target.value)} placeholder="KEY=value" />
        </div>
        <div>
          <label className="label" htmlFor="env-req">Required keys (one per line or comma-separated)</label>
          <textarea id="env-req" className="input-base" style={{ minHeight: 300 }} value={requiredRaw} onChange={(e) => setRequiredRaw(e.target.value)} placeholder="DATABASE_URL&#10;API_KEY" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[11px] text-muted mb-1">Keys found</p>
          <p className="text-[20px] font-semibold mono" style={{ color: "var(--text)" }}>{result.keys.length}</p>
        </div>
        <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[11px] text-muted mb-1">Errors</p>
          <p className="text-[20px] font-semibold mono" style={{ color: errors.length ? "var(--danger)" : "var(--text)" }}>{errors.length}</p>
        </div>
        <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[11px] text-muted mb-1">Warnings</p>
          <p className="text-[20px] font-semibold mono" style={{ color: warnings.length ? "var(--warn)" : "var(--text)" }}>{warnings.length}</p>
        </div>
        <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[11px] text-muted mb-1">Missing required</p>
          <p className="text-[20px] font-semibold mono" style={{ color: result.missing.length ? "var(--danger)" : "var(--accent)" }}>{result.missing.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)" }}>
          <p className="text-[13px] font-medium mb-3" style={{ color: "var(--text)" }}>Issues</p>
          {result.issues.length === 0 ? (
            <p className="text-[13px]" style={{ color: "var(--accent)" }}>No formatting issues detected.</p>
          ) : (
            <ul className="space-y-2">
              {result.issues.map((issue, i) => (
                <li key={i} className="text-[13px] flex gap-2">
                  <span className="mono text-faint shrink-0">L{issue.line}</span>
                  <span style={{ color: issue.type === "error" ? "var(--danger)" : "var(--warn)" }}>{issue.type}:</span>
                  <span className="text-muted">{issue.message}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)" }}>
          <p className="text-[13px] font-medium mb-3" style={{ color: "var(--text)" }}>Missing required keys</p>
          {result.required.length === 0 ? (
            <p className="text-[13px] text-muted">No required keys specified.</p>
          ) : result.missing.length === 0 ? (
            <p className="text-[13px]" style={{ color: "var(--accent)" }}>All required keys are present.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {result.missing.map((k) => (
                <span key={k} className="pill" style={{ color: "var(--danger)", borderColor: "rgba(248,113,113,0.3)", background: "var(--danger-soft)" }}>{k}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


