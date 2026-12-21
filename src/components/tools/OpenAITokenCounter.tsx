"use client";

import { useState } from "react";
import { getModelsByProvider, estimateTokens, formatUsd } from "@/data/models";
import { formatNumber } from "@/lib/utils";
import { CopyButton } from "@/components/CopyButton";

export function OpenAITokenCounter() {
  const openaiModels = getModelsByProvider("OpenAI");
  const [text, setText] = useState("");
  const [modelId, setModelId] = useState(openaiModels[0].id);
  const [outputTokens, setOutputTokens] = useState(500);

  const model = openaiModels.find((m) => m.id === modelId) || openaiModels[0];
  const tokens = estimateTokens(text);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const inputCost = (tokens / 1_000_000) * model.inputPerMillion;
  const outputCost = (outputTokens / 1_000_000) * model.outputPerMillion;
  const contextUsed = (tokens / model.contextWindow) * 100;
  const stats = { tokens, words, chars, inputCost, outputCost, total: inputCost + outputCost, contextUsed };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label" htmlFor="oa-model">Model</label>
          <select id="oa-model" className="input-base" value={modelId} onChange={(e) => setModelId(e.target.value)}>
            {openaiModels.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Context window</label>
          <div className="input-base bg-surface-2 flex items-center mono text-[13px]" style={{ background: "var(--surface-2)" }}>{formatNumber(model.contextWindow)} tokens</div>
        </div>
        <div>
          <label className="label" htmlFor="oa-out">Estimated output tokens</label>
          <input id="oa-out" type="number" min={0} className="input-base" value={outputTokens} onChange={(e) => setOutputTokens(Math.max(0, Number(e.target.value) || 0))} />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-3 mb-2">
          <label className="label !mb-0" htmlFor="oa-text">Prompt / text</label>
          <div className="flex gap-2">
            <button className="btn btn-ghost text-[12px]" onClick={() => setText("")} type="button">Clear</button>
            <CopyButton text={text} label="Copy text" />
          </div>
        </div>
        <textarea id="oa-text" className="input-base" style={{ minHeight: 240 }} value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste your prompt, system message, or document here..." />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[11px] text-muted mb-1">Tokens</p>
          <p className="text-[22px] font-medium mono" style={{ color: "var(--accent)" }}>{formatNumber(stats.tokens)}</p>
        </div>
        <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[11px] text-muted mb-1">Words</p>
          <p className="text-[22px] font-medium mono" style={{ color: "var(--text)" }}>{formatNumber(stats.words)}</p>
        </div>
        <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[11px] text-muted mb-1">Characters</p>
          <p className="text-[22px] font-medium mono" style={{ color: "var(--text)" }}>{formatNumber(stats.chars)}</p>
        </div>
        <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[11px] text-muted mb-1">Input cost</p>
          <p className="text-[22px] font-medium mono" style={{ color: "var(--text)" }}>{formatUsd(stats.inputCost)}</p>
        </div>
        <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[11px] text-muted mb-1">Input + output</p>
          <p className="text-[22px] font-medium mono" style={{ color: "var(--accent)" }}>{formatUsd(stats.total)}</p>
        </div>
      </div>

      <div>
        <div className="flex justify-between text-[12px] text-muted mb-2">
          <span>Context window usage</span>
          <span className="mono">{stats.contextUsed.toFixed(2)}%</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--bg-subtle)", border: "1px solid var(--border)" }}>
          <div className="h-full rounded-full" style={{ width: `${Math.min(stats.contextUsed, 100)}%`, background: stats.contextUsed > 90 ? "var(--danger)" : "var(--accent)" }} />
        </div>
        <p className="text-[11px] text-faint mt-2"><span className="mono">{formatNumber(stats.tokens)}</span> of <span className="mono">{formatNumber(model.contextWindow)}</span> tokens used (<span className="mono">{formatNumber(Math.max(0, model.contextWindow - stats.tokens))}</span> remaining).</p>
      </div>
    </div>
  );
}



