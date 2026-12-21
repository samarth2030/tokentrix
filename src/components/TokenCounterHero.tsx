"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { models, estimateTokens, formatUsd } from "@/data/models";
import { formatNumber } from "@/lib/utils";

const DEFAULT_TEXT = `You are a helpful assistant. Summarize the following article in 3 bullet points, keeping the tone professional and concise.

Article:
"""
Large language models are transforming how developers build products. From code generation to data extraction, teams are using LLMs to automate repetitive work and ship faster. But costs can add up quickly when prompts grow, so measuring tokens before you ship is essential.
"""`;

export function TokenCounterHero() {
  const [text, setText] = useState(DEFAULT_TEXT);
  const [selected, setSelected] = useState<string[]>(["gpt-4o-mini", "claude-sonnet-4", "gemini-2.0-flash"]);
  const [outputTokens, setOutputTokens] = useState(300);

  const tokenCount = useMemo(() => estimateTokens(text), [text]);
  const charCount = text.length;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const rows = useMemo(() => {
    return models
      .filter((m) => selected.includes(m.id))
      .map((m) => {
        const inputCost = (tokenCount / 1_000_000) * m.inputPerMillion;
        const outputCost = (outputTokens / 1_000_000) * m.outputPerMillion;
        return { ...m, inputCost, outputCost, total: inputCost + outputCost, fits: tokenCount <= m.contextWindow };
      });
  }, [selected, tokenCount, outputTokens]);

  const toggleModel = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="card overflow-hidden" style={{ padding: 0 }}>
      <div className="px-5 md:px-6 py-5 border-b flex flex-col md:flex-row md:items-center md:justify-between gap-4" style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}>
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[12px] text-faint">Estimate only</span>
          </div>
          <h2 className="text-[20px] md:text-[22px] font-medium tracking-tight" style={{ color: "var(--text)", letterSpacing: "-0.02em" }}>
            Token count and cost comparison
          </h2>
          <p className="text-[13px] text-muted mt-1.5 max-w-xl leading-6">Paste a prompt to estimate tokens and compare input/output cost across selected models.</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link href="/tools/openai-token-counter" className="btn btn-secondary text-[12px]">Open full tool</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        <div className="lg:col-span-7 p-5 md:p-6 border-b lg:border-b-0 lg:border-r" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center justify-between gap-3 mb-2">
            <label htmlFor="hero-prompt" className="label !mb-0">Prompt or text</label>
            <span className="text-[11px] text-faint">Estimated locally</span>
          </div>
          <textarea
            id="hero-prompt"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="input-base"
            style={{ minHeight: 280 }}
            placeholder="Paste your prompt here..."
            spellCheck={false}
          />
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <div className="stat-chip">
              <span className="text-faint">Tokens</span>
              <strong className="mono" style={{ color: "var(--text)" }}>{formatNumber(tokenCount)}</strong>
            </div>
            <div className="stat-chip">
              <span className="text-faint">Characters</span>
              <strong className="mono">{formatNumber(charCount)}</strong>
            </div>
            <div className="stat-chip">
              <span className="text-faint">Words</span>
              <strong className="mono">{formatNumber(wordCount)}</strong>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button onClick={() => setText("")} className="btn btn-ghost text-[12px]">Clear</button>
              <button onClick={() => setText(DEFAULT_TEXT)} className="btn btn-ghost text-[12px]">Load sample</button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 md:p-6" style={{ background: "var(--bg-subtle)" }}>
          <div className="flex items-center justify-between mb-3">
            <p className="label !mb-0">Models</p>
            <span className="text-[11px] text-faint tabular-nums">{selected.length} selected</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-5">
            {models.map((m) => {
              const active = selected.includes(m.id);
              return (
                <button
                  key={m.id}
                  onClick={() => toggleModel(m.id)}
                  className={`px-2.5 py-1.5 rounded-md text-[11px] border transition-colors ${active ? "pill-toggle active" : "pill-toggle"}`}
                  aria-pressed={active}
                >
                  {m.name}
                </button>
              );
            })}
          </div>

          <div className="mb-5 p-4 rounded-lg border" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="output-tokens" className="label !mb-0">Assumed output tokens</label>
              <span className="text-[12px] mono tabular-nums" style={{ color: "var(--text)" }}>{formatNumber(outputTokens)}</span>
            </div>
            <input
              id="output-tokens"
              type="range"
              min={0}
              max={4000}
              step={50}
              value={outputTokens}
              onChange={(e) => setOutputTokens(Number(e.target.value))}
              className="w-full"
              style={{ accentColor: "var(--accent)" }}
            />
            <div className="flex justify-between text-[11px] text-faint mt-2 tabular-nums">
              <span>0</span>
              <span>4,000</span>
            </div>
          </div>

          <div className="space-y-2">
            {rows.length === 0 && (
              <p className="text-[13px] text-muted py-6 text-center border rounded-lg" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                Select a model to see cost estimates.
              </p>
            )}
            {rows.map((r) => (
              <div key={r.id} className="p-3 rounded-lg border" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[13px] font-medium truncate" style={{ color: "var(--text)" }}>{r.name}</p>
                      {!r.fits && <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "var(--danger-soft)", color: "var(--danger)" }}>Over context</span>}
                    </div>
                    <p className="text-[11px] text-muted mt-0.5">{r.provider} · <span className="mono">{formatNumber(r.contextWindow)}</span> ctx</p>
                  </div>
                  <p className="text-[14px] font-medium mono tabular-nums" style={{ color: "var(--text)" }}>{formatUsd(r.total)}</p>
                </div>
                <div className="mt-2 flex items-center gap-3 text-[11px] text-muted">
                  <span>Input <span className="mono tabular-nums" style={{ color: "var(--text-muted)" }}>{formatUsd(r.inputCost)}</span></span>
                  <span style={{ color: "var(--border-strong)" }} aria-hidden="true">/</span>
                  <span>Output <span className="mono tabular-nums" style={{ color: "var(--text-muted)" }}>{formatUsd(r.outputCost)}</span></span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-faint mt-4 leading-5">
            Rough estimate using ~4 characters per token. Use a provider-specific counter when you need exact counts.
          </p>
        </div>
      </div>
    </div>
  );
}
