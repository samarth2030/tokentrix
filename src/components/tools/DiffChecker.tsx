"use client";

import { useMemo, useState } from "react";

type DiffLine = { type: "same" | "add" | "remove"; left?: string; right?: string; leftNum?: number; rightNum?: number };

// Simple LCS-based line diff
function diffLines(a: string, b: string): DiffLine[] {
  const aLines = a.split(/\r?\n/);
  const bLines = b.split(/\r?\n/);
  const n = aLines.length;
  const m = bLines.length;
  // build LCS table (capped for safety)
  const max = 2000;
  if (n > max || m > max) {
    // fallback: naive line-by-line
    const out: DiffLine[] = [];
    const len = Math.max(n, m);
    for (let i = 0; i < len; i++) {
      const al = aLines[i];
      const bl = bLines[i];
      if (al === bl) out.push({ type: "same", left: al, right: bl, leftNum: i + 1, rightNum: i + 1 });
      else {
        if (al !== undefined) out.push({ type: "remove", left: al, leftNum: i + 1 });
        if (bl !== undefined) out.push({ type: "add", right: bl, rightNum: i + 1 });
      }
    }
    return out;
  }
  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = aLines[i] === bLines[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const out: DiffLine[] = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (aLines[i] === bLines[j]) {
      out.push({ type: "same", left: aLines[i], right: bLines[j], leftNum: i + 1, rightNum: j + 1 });
      i++; j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ type: "remove", left: aLines[i], leftNum: i + 1 });
      i++;
    } else {
      out.push({ type: "add", right: bLines[j], rightNum: j + 1 });
      j++;
    }
  }
  while (i < n) { out.push({ type: "remove", left: aLines[i], leftNum: i + 1 }); i++; }
  while (j < m) { out.push({ type: "add", right: bLines[j], rightNum: j + 1 }); j++; }
  return out;
}

export function DiffChecker() {
  const [left, setLeft] = useState(`{
  "name": "Tokentrix",
  "version": 1,
  "features": ["tokens", "json"]
}`);
  const [right, setRight] = useState(`{
  "name": "Tokentrix",
  "version": 2,
  "features": ["tokens", "json", "regex"],
  "fast": true
}`);

  const lines = useMemo(() => diffLines(left, right), [left, right]);
  const stats = useMemo(() => ({
    added: lines.filter((l) => l.type === "add").length,
    removed: lines.filter((l) => l.type === "remove").length,
    unchanged: lines.filter((l) => l.type === "same").length,
  }), [lines]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="diff-a">Original</label>
          <textarea id="diff-a" className="input-base" style={{ minHeight: 240 }} value={left} onChange={(e) => setLeft(e.target.value)} placeholder="Paste original text..." />
        </div>
        <div>
          <label className="label" htmlFor="diff-b">Changed</label>
          <textarea id="diff-b" className="input-base" style={{ minHeight: 240 }} value={right} onChange={(e) => setRight(e.target.value)} placeholder="Paste changed text..." />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <span className="pill" style={{ color: "var(--accent)", background: "var(--accent-soft)", borderColor: "transparent" }}>+{stats.added} added</span>
        <span className="pill" style={{ color: "var(--danger)", background: "var(--danger-soft)", borderColor: "transparent" }}>-{stats.removed} removed</span>
        <span className="pill">{stats.unchanged} unchanged</span>
      </div>

      <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--border)" }}>
        <div className="grid grid-cols-[56px_1fr] md:grid-cols-[56px_56px_1fr] text-[11px] text-faint border-b px-0" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <div className="px-3 py-2 border-r" style={{ borderColor: "var(--border)" }}>Old</div>
          <div className="px-3 py-2 border-r hidden md:block" style={{ borderColor: "var(--border)" }}>New</div>
          <div className="px-3 py-2">Line</div>
        </div>
        <div className="max-h-[420px] overflow-auto font-mono text-[12px] leading-6">
          {lines.map((l, i) => {
            const bg = l.type === "add" ? "rgba(37, 99, 235, 0.08)" : l.type === "remove" ? "rgba(248,113,113,0.08)" : "transparent";
            const color = l.type === "add" ? "var(--accent)" : l.type === "remove" ? "var(--danger)" : "var(--text-muted)";
            const prefix = l.type === "add" ? "+" : l.type === "remove" ? "-" : " ";
            const content = l.type === "add" ? l.right : l.left;
            return (
              <div key={i} className="grid grid-cols-[56px_1fr] md:grid-cols-[56px_56px_1fr]" style={{ background: bg }}>
                <div className="px-3 py-0.5 border-r text-faint select-none" style={{ borderColor: "var(--border)" }}>{l.leftNum ?? ""}</div>
                <div className="px-3 py-0.5 border-r text-faint select-none hidden md:block" style={{ borderColor: "var(--border)" }}>{l.rightNum ?? ""}</div>
                <div className="px-3 py-0.5 whitespace-pre-wrap break-words" style={{ color }}>
                  <span className="inline-block w-4 select-none">{prefix}</span>{content ?? ""}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}



