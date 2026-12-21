"use client";

import { useState } from "react";
import { getModelsByProvider, estimateTokens, formatUsd } from "@/data/models";
import { formatNumber } from "@/lib/utils";

export function ClaudeContextCalculator() {
  const claudeModels = getModelsByProvider("Anthropic");
  const [modelId, setModelId] = useState(claudeModels[1]?.id || claudeModels[0].id);
  const [systemPrompt, setSystemPrompt] = useState("");
  const [userMessages, setUserMessages] = useState("");
  const [expectedOutput, setExpectedOutput] = useState(1000);

  const model = claudeModels.find((m) => m.id === modelId) || claudeModels[0];
  const systemTokens = estimateTokens(systemPrompt);
  const userTokens = estimateTokens(userMessages);
  const inputTokens = systemTokens + userTokens;
  const total = inputTokens + expectedOutput;
  const remaining = model.contextWindow - total;
  const usedPct = (total / model.contextWindow) * 100;
  const inputCost = (inputTokens / 1_000_000) * model.inputPerMillion;
  const outputCost = (expectedOutput / 1_000_000) * model.outputPerMillion;
  const stats = { systemTokens, userTokens, inputTokens, total, remaining, usedPct, inputCost, outputCost, totalCost: inputCost + outputCost };

  const over = stats.remaining < 0;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label" htmlFor="claude-model">Claude model</label>
          <select id="claude-model" className="input-base" value={modelId} onChange={(e) => setModelId(e.target.value)}>
            {claudeModels.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Context window</label>
          <div className="input-base flex items-center mono text-[13px]" style={{ background: "var(--surface-2)" }}>{formatNumber(model.contextWindow)} tokens</div>
        </div>
        <div>
          <label className="label" htmlFor="claude-out">Expected output tokens</label>
          <input id="claude-out" type="number" min={0} className="input-base" value={expectedOutput} onChange={(e) => setExpectedOutput(Math.max(0, Number(e.target.value) || 0))} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="claude-system">System prompt</label>
          <textarea id="claude-system" className="input-base" style={{ minHeight: 180 }} value={systemPrompt} onChange={(e) => setSystemPrompt(e.target.value)} placeholder="Paste your system prompt here..." />
          <p className="text-[11px] text-faint mt-2 mono">{formatNumber(stats.systemTokens)} tokens</p>
        </div>
        <div>
          <label className="label" htmlFor="claude-user">User messages / context</label>
          <textarea id="claude-user" className="input-base" style={{ minHeight: 180 }} value={userMessages} onChange={(e) => setUserMessages(e.target.value)} placeholder="Paste conversation context or user message here..." />
          <p className="text-[11px] text-faint mt-2 mono">{formatNumber(stats.userTokens)} tokens</p>
        </div>
      </div>

      <div className="rounded-lg border p-5" style={{ borderColor: over ? "rgba(248,113,113,0.4)" : "var(--border)", background: over ? "var(--danger-soft)" : "var(--bg-subtle)" }}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <p className="text-[14px] font-medium" style={{ color: "var(--text)" }}>Context budget</p>
          <p className="text-[13px] font-medium" style={{ color: over ? "var(--danger)" : "var(--accent)" }}>
            {over ? `Over budget by ${formatNumber(Math.abs(stats.remaining))} tokens` : `${formatNumber(stats.remaining)} tokens remaining`}
          </p>
        </div>
        <div className="h-3 rounded-full overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div className="h-full rounded-full" style={{ width: `${Math.min(stats.usedPct, 100)}%`, background: over ? "var(--danger)" : stats.usedPct > 85 ? "var(--warn)" : "var(--accent)" }} />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-[13px]">
          <div><p className="text-[11px] text-muted mb-1">Input total</p><p className="mono font-medium" style={{ color: "var(--text)" }}>{formatNumber(stats.inputTokens)}</p></div>
          <div><p className="text-[11px] text-muted mb-1">+ Output</p><p className="mono font-medium" style={{ color: "var(--text)" }}>{formatNumber(expectedOutput)}</p></div>
          <div><p className="text-[11px] text-muted mb-1">= Total request</p><p className="mono font-medium" style={{ color: "var(--text)" }}>{formatNumber(stats.total)}</p></div>
          <div><p className="text-[11px] text-muted mb-1">Est. cost</p><p className="mono font-medium" style={{ color: "var(--accent)" }}>{formatUsd(stats.totalCost)}</p></div>
        </div>
      </div>
      <p className="text-[11px] text-faint">Token counts are estimates. For exact counts use Anthropic&apos;s official tokenizer. Pricing is configurable in <code className="kbd">src/data/models.ts</code>.</p>
    </div>
  );
}


