"use client";

import { useMemo, useState } from "react";

export function RegexTester() {
  const [pattern, setPattern] = useState(String.raw`\b[A-Z][a-z]+\b`);
  const [flags, setFlags] = useState({ g: true, i: false, m: true, s: false, u: false });
  const [text, setText] = useState(`Hello Tokentrix
This is a Regex Tester for Developers.
Match Words Like This.`);

  const flagString = useMemo(() => Object.entries(flags).filter(([, v]) => v).map(([k]) => k).join(""), [flags]);

  const result = useMemo(() => {
    try {
      const re = new RegExp(pattern, flagString);
      const matches: { match: string; index: number; groups: string[] }[] = [];
      if (pattern === "") return { error: "", matches, highlighted: text };

      if (re.global) {
        let m: RegExpExecArray | null;
        let guard = 0;
        while ((m = re.exec(text)) !== null && guard < 5000) {
          matches.push({ match: m[0], index: m.index, groups: m.slice(1) });
          if (m[0] === "") re.lastIndex++;
          guard++;
        }
      } else {
        const m = re.exec(text);
        if (m) matches.push({ match: m[0], index: m.index, groups: m.slice(1) });
      }
      return { error: "", matches, highlighted: text };
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Invalid regex", matches: [], highlighted: text };
    }
  }, [pattern, flagString, text]);

  const highlighted = useMemo(() => {
    if (result.error || !pattern || result.matches.length === 0) return null;
    type Range = { start: number; end: number; key: string };
    const ranges: Range[] = [];
    try {
      const re = new RegExp(pattern, flagString.includes("g") ? flagString : flagString + "g");
      let m: RegExpExecArray | null;
      let guard = 0;
      while ((m = re.exec(text)) !== null && guard < 5000) {
        const start = m.index;
        const end = start + m[0].length;
        ranges.push({ start, end, key: `m-${start}-${guard}` });
        if (m[0] === "") re.lastIndex++;
        guard++;
      }
    } catch {
      return null;
    }
    const parts: React.ReactNode[] = [];
    let last = 0;
    for (const r of ranges) {
      if (r.start > last) parts.push(<span key={`t-${last}`}>{text.slice(last, r.start)}</span>);
      parts.push(<mark key={r.key} style={{ background: "rgba(37, 99, 235, 0.25)", color: "var(--accent-ink)", borderRadius: 3, padding: "0 1px" }}>{text.slice(r.start, r.end)}</mark>);
      last = r.end;
    }
    if (last < text.length) parts.push(<span key={`t-${last}`}>{text.slice(last)}</span>);
    return parts;
  }, [pattern, flagString, text, result.error, result.matches.length]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <label className="label" htmlFor="re-pattern">Regular expression</label>
          <div className="flex items-center gap-2">
            <span className="text-muted mono text-[14px]">/</span>
            <input id="re-pattern" className="input-base mono" value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="pattern" />
            <span className="text-muted mono text-[14px]">/{flagString}</span>
          </div>
          {result.error && <p className="text-[12px] mt-2" style={{ color: "var(--danger)" }}>{result.error}</p>}
        </div>
        <div>
          <label className="label">Flags</label>
          <div className="flex flex-wrap gap-2">
            {(["g", "i", "m", "s", "u"] as const).map((f) => (
              <label key={f} className={`inline-flex items-center gap-1.5 text-[12px] px-2.5 py-2 rounded-md border cursor-pointer ${flags[f] ? "pill-toggle active" : "pill-toggle"}`}>
                <input type="checkbox" checked={flags[f]} onChange={(e) => setFlags((p) => ({ ...p, [f]: e.target.checked }))} className="sr-only" />
                <span className="mono">{f}</span>
                <span className="text-faint">{({g:"global",i:"ignore case",m:"multiline",s:"dotall",u:"unicode"} as const)[f]}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="re-text">Test string</label>
          <textarea id="re-text" className="input-base" style={{ minHeight: 280 }} value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <div>
          <label className="label">Matches highlighted</label>
          <div className="result-box" style={{ minHeight: 280, whiteSpace: "pre-wrap" }}>
            {highlighted || text || <span className="text-faint">Matches will be highlighted here...</span>}
          </div>
        </div>
      </div>

      <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
        <div className="flex items-center justify-between mb-3">
          <p className="text-[13px] font-medium" style={{ color: "var(--text)" }}>Match results</p>
          <span className="pill">{result.matches.length} match{result.matches.length === 1 ? "" : "es"}</span>
        </div>
        {result.matches.length === 0 ? (
          <p className="text-[13px] text-muted">No matches.</p>
        ) : (
          <div className="overflow-auto">
            <table className="w-full text-[12px]" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr className="text-left text-muted" style={{ borderBottom: "1px solid var(--border)" }}>
                  <th className="py-2 pr-3 font-medium">#</th>
                  <th className="py-2 pr-3 font-medium">Match</th>
                  <th className="py-2 pr-3 font-medium">Index</th>
                  <th className="py-2 font-medium">Groups</th>
                </tr>
              </thead>
              <tbody>
                {result.matches.slice(0, 100).map((m, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td className="py-2 pr-3 mono text-muted">{i + 1}</td>
                    <td className="py-2 pr-3 mono" style={{ color: "var(--accent)" }}>{m.match || <span className="text-faint">(empty)</span>}</td>
                    <td className="py-2 pr-3 mono text-muted">{m.index}</td>
                    <td className="py-2 mono text-muted">{m.groups.length ? m.groups.join(", ") : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
