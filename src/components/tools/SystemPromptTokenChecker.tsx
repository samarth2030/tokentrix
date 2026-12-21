"use client";

import { useMemo, useState } from "react";
import { estimateTokens, formatUsd } from "@/data/models";
import { formatNumber } from "@/lib/utils";

const MODEL_PRESETS = [
  { label: "GPT-4o (128k)", context: 128000, inputPerM: 2.5 },
  { label: "GPT-4.1 (1M)", context: 1047576, inputPerM: 2.0 },
  { label: "Claude Sonnet 4 (200k)", context: 200000, inputPerM: 3.0 },
  { label: "Gemini 2.5 Flash (1M)", context: 1048576, inputPerM: 0.3 },
  { label: "Custom", context: 0, inputPerM: 0 },
];

export function SystemPromptTokenChecker() {
  const [prompt, setPrompt] = useState("");
  const [presetIdx, setPresetIdx] = useState(0);
  const [customContext, setCustomContext] = useState(128000);
  const [customRate, setCustomRate] = useState(2.5);
  const [callsPerDay, setCallsPerDay] = useState(1000);

  const preset = MODEL_PRESETS[presetIdx];
  const contextWindow = preset.label === "Custom" ? customContext : preset.context;
  const rate = preset.label === "Custom" ? customRate : preset.inputPerM;

  const stats = useMemo(() => {
    const tokens = estimateTokens(prompt);
    const chars = prompt.length;
    const lines = prompt ? prompt.split("\n").length : 0;
    const words = prompt.trim() ? prompt.trim().split(/\s+/).length : 0;
    const pct = contextWindow > 0 ? (tokens / contextWindow) * 100 : 0;
    const costPerCall = (tokens / 1_000_000) * rate;
    const dailyCost = costPerCall * callsPerDay;
    const monthlyCost = dailyCost * 30;
    const remaining = contextWindow - tokens;
    return { tokens, chars, lines, words, pct, costPerCall, dailyCost, monthlyCost, remaining };
  }, [prompt, contextWindow, rate, callsPerDay]);

  const statusColor = stats.pct > 25 ? "var(--danger)" : stats.pct > 10 ? "var(--warn)" : "var(--accent)";
  const statusLabel = stats.pct > 25 ? "Heavy" : stats.pct > 10 ? "Moderate" : "Lean";

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="label" htmlFor="sp-preset">Model preset</label>
          <select id="sp-preset" className="input-base" value={presetIdx} onChange={(e) => setPresetIdx(Number(e.target.value))}>
            {MODEL_PRESETS.map((p, i) => <option key={p.label} value={i}>{p.label}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="sp-context">Context window</label>
          <input id="sp-context" type="number" className="input-base" value={contextWindow} onChange={(e) => setCustomContext(Number(e.target.value) || 0)} disabled={preset.label !== "Custom"} />
        </div>
        <div>
          <label className="label" htmlFor="sp-rate">Input rate ($/1M)</label>
          <input id="sp-rate" type="number" step="0.01" className="input-base" value={rate} onChange={(e) => setCustomRate(Number(e.target.value) || 0)} disabled={preset.label !== "Custom"} />
        </div>
        <div>
          <label className="label" htmlFor="sp-calls">Calls per day</label>
          <input id="sp-calls" type="number" min={0} className="input-base" value={callsPerDay} onChange={(e) => setCallsPerDay(Math.max(0, Number(e.target.value) || 0))} />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="sp-text">System prompt</label>
        <textarea id="sp-text" className="input-base" style={{ minHeight: 260 }} value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Paste your system prompt here..." />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {[
          { label: "Tokens", value: formatNumber(stats.tokens), accent: true },
          { label: "Characters", value: formatNumber(stats.chars) },
          { label: "Words", value: formatNumber(stats.words) },
          { label: "Lines", value: formatNumber(stats.lines) },
          { label: "Context used", value: `${stats.pct.toFixed(2)}%` },
        ].map((s) => (
          <div key={s.label} className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
            <p className="text-[11px] text-muted mb-1">{s.label}</p>
            <p className="text-[20px] font-semibold mono" style={{ color: s.accent ? "var(--accent)" : "var(--text)" }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-medium" style={{ color: "var(--text)" }}>System prompt footprint</span>
            <span className="pill" style={{ color: statusColor, borderColor: "transparent", background: "color-mix(in srgb, currentColor 10%, transparent)" }}>{statusLabel}</span>
          </div>
          <span className="text-[12px] mono text-muted">{formatNumber(stats.tokens)} / {formatNumber(contextWindow)}</span>
        </div>
        <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div className="h-full rounded-full" style={{ width: `${Math.min(stats.pct, 100)}%`, background: statusColor }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 text-[13px]">
          <div><p className="text-[11px] text-muted mb-1">Cost per call</p><p className="mono" style={{ color: "var(--text)" }}>{formatUsd(stats.costPerCall)}</p></div>
          <div><p className="text-[11px] text-muted mb-1">Daily ({formatNumber(callsPerDay)} calls)</p><p className="mono" style={{ color: "var(--text)" }}>{formatUsd(stats.dailyCost)}</p></div>
          <div><p className="text-[11px] text-muted mb-1">Monthly (30d)</p><p className="mono font-medium" style={{ color: "var(--accent)" }}>{formatUsd(stats.monthlyCost)}</p></div>
        </div>
      </div>
      <p className="text-[11px] text-faint">This measures the system prompt only. Add user messages and tool schemas in your real budget. Estimates are heuristic.</p>
    </div>
  );
}



