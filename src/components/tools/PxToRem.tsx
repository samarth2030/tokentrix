"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";

export function PxToRem() {
  const [base, setBase] = useState(16);
  const [pxValue, setPxValue] = useState(24);
  const [remValue, setRemValue] = useState(1.5);

  const pxToRemResult = useMemo(() => {
    if (!base) return { rem: 0, remStr: "0rem", css: "" };
    const rem = pxValue / base;
    const clean = Number.isFinite(rem) ? parseFloat(rem.toFixed(6)) : 0;
    return { rem: clean, remStr: `${clean}rem`, css: `font-size: ${clean}rem; /* ${pxValue}px / ${base}px */` };
  }, [pxValue, base]);

  const remToPxResult = useMemo(() => {
    const px = remValue * base;
    const clean = Number.isFinite(px) ? parseFloat(px.toFixed(6)) : 0;
    return { px: clean, pxStr: `${clean}px`, css: `font-size: ${clean}px; /* ${remValue}rem * ${base}px */` };
  }, [remValue, base]);

  const table = useMemo(() => {
    const values = [4, 8, 10, 12, 14, 16, 18, 20, 24, 32, 40, 48, 64];
    return values.map((px) => ({ px, rem: parseFloat((px / (base || 16)).toFixed(6)) }));
  }, [base]);

  return (
    <div className="space-y-6">
      <div className="max-w-xs">
        <label className="label" htmlFor="base-px">Base font size (px)</label>
        <input id="base-px" type="number" min={1} className="input-base" value={base} onChange={(e) => setBase(Math.max(1, Number(e.target.value) || 16))} />
        <p className="text-[11px] text-faint mt-2">Most browsers default to 16px.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-lg border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[13px] font-medium mb-4" style={{ color: "var(--text)" }}>PX ? REM</p>
          <label className="label" htmlFor="px-input">Pixels</label>
          <div className="flex items-center gap-2">
            <input id="px-input" type="number" className="input-base" value={pxValue} onChange={(e) => setPxValue(Number(e.target.value) || 0)} />
            <span className="text-muted text-[13px]">px</span>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-muted mb-1">Result</p>
              <p className="text-[28px] font-semibold mono" style={{ color: "var(--accent)" }}>{pxToRemResult.remStr}</p>
            </div>
            <CopyButton text={pxToRemResult.remStr} label="Copy" />
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 rounded-md px-3 py-2" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <code className="text-[12px] mono text-muted break-all">{pxToRemResult.css}</code>
            <CopyButton text={pxToRemResult.css} label="Copy CSS" />
          </div>
        </div>

        <div className="rounded-lg border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[13px] font-medium mb-4" style={{ color: "var(--text)" }}>REM ? PX</p>
          <label className="label" htmlFor="rem-input">Rem</label>
          <div className="flex items-center gap-2">
            <input id="rem-input" type="number" step="0.125" className="input-base" value={remValue} onChange={(e) => setRemValue(Number(e.target.value) || 0)} />
            <span className="text-muted text-[13px]">rem</span>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-muted mb-1">Result</p>
              <p className="text-[28px] font-semibold mono" style={{ color: "var(--accent)" }}>{remToPxResult.pxStr}</p>
            </div>
            <CopyButton text={remToPxResult.pxStr} label="Copy" />
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 rounded-md px-3 py-2" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <code className="text-[12px] mono text-muted break-all">{remToPxResult.css}</code>
            <CopyButton text={remToPxResult.css} label="Copy CSS" />
          </div>
        </div>
      </div>

      <div>
        <p className="label">Common PX to REM values (base {base}px)</p>
        <div className="rounded-lg border overflow-x-auto" style={{ borderColor: "var(--border)" }}>
          <table className="w-full min-w-[320px] text-[13px]" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--bg-subtle)", borderBottom: "1px solid var(--border)" }}>
                <th className="text-left px-4 py-2.5 font-medium text-muted">Pixels</th>
                <th className="text-left px-4 py-2.5 font-medium text-muted">Rem</th>
                <th className="text-left px-4 py-2.5 font-medium text-muted hidden sm:table-cell">CSS</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={row.px} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td className="px-4 py-2 mono" style={{ color: "var(--text)" }}>{row.px}px</td>
                  <td className="px-4 py-2 mono" style={{ color: "var(--accent)" }}>{row.rem}rem</td>
                  <td className="px-4 py-2 mono text-muted hidden sm:table-cell">font-size: {row.rem}rem;</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}



