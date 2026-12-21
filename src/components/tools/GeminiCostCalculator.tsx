"use client";

import { useState } from "react";
import { getModelsByProvider, formatUsd } from "@/data/models";
import { formatNumber } from "@/lib/utils";

export function GeminiCostCalculator() {
  const geminiModels = getModelsByProvider("Google");
  const [modelId, setModelId] = useState(geminiModels[1]?.id || geminiModels[0].id);
  const [inputTokens, setInputTokens] = useState(100000);
  const [outputTokens, setOutputTokens] = useState(20000);
  const [requestsPerDay, setRequestsPerDay] = useState(100);

  const model = geminiModels.find((m) => m.id === modelId) || geminiModels[0];
  const inputCost = (inputTokens / 1_000_000) * model.inputPerMillion;
  const outputCost = (outputTokens / 1_000_000) * model.outputPerMillion;
  const perRequest = inputCost + outputCost;
  const result = {
    inputCost,
    outputCost,
    perRequest,
    perDay: perRequest * requestsPerDay,
    perMonth: perRequest * requestsPerDay * 30,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="gemini-model">Gemini model</label>
          <select id="gemini-model" className="input-base" value={modelId} onChange={(e) => setModelId(e.target.value)}>
            {geminiModels.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
          <p className="text-[11px] text-faint mt-2">Context window: <span className="mono">{formatNumber(model.contextWindow)}</span> tokens</p>
          {model.note && <p className="text-[11px] mt-1" style={{ color: "var(--warn)" }}>{model.note}</p>}
        </div>
        <div>
          <label className="label" htmlFor="requests">Requests per day</label>
          <input id="requests" type="number" min={0} className="input-base" value={requestsPerDay} onChange={(e) => setRequestsPerDay(Math.max(0, Number(e.target.value) || 0))} />
        </div>
        <div>
          <label className="label" htmlFor="in-tokens">Input tokens (per request)</label>
          <input id="in-tokens" type="number" min={0} className="input-base" value={inputTokens} onChange={(e) => setInputTokens(Math.max(0, Number(e.target.value) || 0))} />
          <p className="text-[11px] text-faint mt-2">Rate: <span className="mono">{formatUsd(model.inputPerMillion)}</span> / 1M tokens</p>
        </div>
        <div>
          <label className="label" htmlFor="out-tokens">Output tokens (per request)</label>
          <input id="out-tokens" type="number" min={0} className="input-base" value={outputTokens} onChange={(e) => setOutputTokens(Math.max(0, Number(e.target.value) || 0))} />
          <p className="text-[11px] text-faint mt-2">Rate: <span className="mono">{formatUsd(model.outputPerMillion)}</span> / 1M tokens</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Per request", value: formatUsd(result.perRequest) },
          { label: "Per day", value: formatUsd(result.perDay) },
          { label: "Per month (30d)", value: formatUsd(result.perMonth), accent: true },
          { label: "Monthly tokens", value: formatNumber((inputTokens + outputTokens) * requestsPerDay * 30) },
        ].map((stat) => (
          <div key={stat.label} className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
            <p className="text-[11px] text-muted mb-1">{stat.label}</p>
            <p className="text-[20px] font-semibold mono" style={{ color: stat.accent ? "var(--accent)" : "var(--text)" }}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}>
        <p className="text-[12px] font-medium mb-2" style={{ color: "var(--text)" }}>Cost breakdown (per request)</p>
        <div className="space-y-2 text-[13px]">
          <div className="flex justify-between"><span className="text-muted">Input (<span className="mono">{formatNumber(inputTokens)}</span> tokens)</span><span className="mono">{formatUsd(result.inputCost)}</span></div>
          <div className="flex justify-between"><span className="text-muted">Output (<span className="mono">{formatNumber(outputTokens)}</span> tokens)</span><span className="mono">{formatUsd(result.outputCost)}</span></div>
          <div className="flex justify-between border-t pt-2" style={{ borderColor: "var(--border)" }}><span className="font-medium" style={{ color: "var(--text)" }}>Total</span><span className="mono font-medium" style={{ color: "var(--accent)" }}>{formatUsd(result.perRequest)}</span></div>
        </div>
      </div>
      <p className="text-[11px] text-faint">Pricing is configurable in <code className="kbd">src/data/models.ts</code>. Verify against Google&apos;s official pricing before production use.</p>
    </div>
  );
}


