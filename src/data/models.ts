export interface ModelPricing {
  id: string;
  provider: "OpenAI" | "Anthropic" | "Google" | "Meta" | "Mistral";
  name: string;
  contextWindow: number;
  inputPerMillion: number; // USD per 1M input tokens
  outputPerMillion: number; // USD per 1M output tokens
  note?: string;
}

// Rates are approximate and should be verified against official pricing pages.
// Update this file to refresh pricing across the app.
export const models: ModelPricing[] = [
  // OpenAI
  { id: "gpt-4o", provider: "OpenAI", name: "GPT-4o", contextWindow: 128000, inputPerMillion: 2.5, outputPerMillion: 10 },
  { id: "gpt-4o-mini", provider: "OpenAI", name: "GPT-4o mini", contextWindow: 128000, inputPerMillion: 0.15, outputPerMillion: 0.6 },
  { id: "gpt-4.1", provider: "OpenAI", name: "GPT-4.1", contextWindow: 1047576, inputPerMillion: 2, outputPerMillion: 8 },
  { id: "gpt-4.1-mini", provider: "OpenAI", name: "GPT-4.1 mini", contextWindow: 1047576, inputPerMillion: 0.4, outputPerMillion: 1.6 },
  { id: "gpt-4.1-nano", provider: "OpenAI", name: "GPT-4.1 nano", contextWindow: 1047576, inputPerMillion: 0.1, outputPerMillion: 0.4 },
  { id: "o3", provider: "OpenAI", name: "o3", contextWindow: 200000, inputPerMillion: 2, outputPerMillion: 8 },
  { id: "o4-mini", provider: "OpenAI", name: "o4-mini", contextWindow: 200000, inputPerMillion: 1.1, outputPerMillion: 4.4 },

  // Anthropic
  { id: "claude-opus-4", provider: "Anthropic", name: "Claude Opus 4", contextWindow: 200000, inputPerMillion: 15, outputPerMillion: 75 },
  { id: "claude-sonnet-4", provider: "Anthropic", name: "Claude Sonnet 4", contextWindow: 200000, inputPerMillion: 3, outputPerMillion: 15 },
  { id: "claude-3-5-haiku", provider: "Anthropic", name: "Claude 3.5 Haiku", contextWindow: 200000, inputPerMillion: 0.8, outputPerMillion: 4 },
  { id: "claude-3-7-sonnet", provider: "Anthropic", name: "Claude 3.7 Sonnet", contextWindow: 200000, inputPerMillion: 3, outputPerMillion: 15 },

  // Google
  { id: "gemini-2.5-pro", provider: "Google", name: "Gemini 2.5 Pro", contextWindow: 1048576, inputPerMillion: 1.25, outputPerMillion: 10, note: "Pricing tiered by prompt size" },
  { id: "gemini-2.5-flash", provider: "Google", name: "Gemini 2.5 Flash", contextWindow: 1048576, inputPerMillion: 0.3, outputPerMillion: 2.5 },
  { id: "gemini-2.0-flash", provider: "Google", name: "Gemini 2.0 Flash", contextWindow: 1048576, inputPerMillion: 0.1, outputPerMillion: 0.4 },
  { id: "gemini-2.0-flash-lite", provider: "Google", name: "Gemini 2.0 Flash-Lite", contextWindow: 1048576, inputPerMillion: 0.075, outputPerMillion: 0.3 },

  // Meta (hosted pricing varies; representative)
  { id: "llama-3.1-405b", provider: "Meta", name: "Llama 3.1 405B (hosted)", contextWindow: 128000, inputPerMillion: 3, outputPerMillion: 3, note: "Hosted provider pricing varies" },
  { id: "llama-3.1-70b", provider: "Meta", name: "Llama 3.1 70B (hosted)", contextWindow: 128000, inputPerMillion: 0.88, outputPerMillion: 0.88, note: "Hosted provider pricing varies" },

  // Mistral
  { id: "mistral-large", provider: "Mistral", name: "Mistral Large", contextWindow: 128000, inputPerMillion: 2, outputPerMillion: 6 },
  { id: "mistral-small", provider: "Mistral", name: "Mistral Small", contextWindow: 128000, inputPerMillion: 0.2, outputPerMillion: 0.6 },
];

export function getModelsByProvider(provider: ModelPricing["provider"]) {
  return models.filter((m) => m.provider === provider);
}

export function estimateCost(modelId: string, inputTokens: number, outputTokens: number) {
  const model = models.find((m) => m.id === modelId);
  if (!model) return null;
  const inputCost = (inputTokens / 1_000_000) * model.inputPerMillion;
  const outputCost = (outputTokens / 1_000_000) * model.outputPerMillion;
  return {
    model,
    inputCost,
    outputCost,
    totalCost: inputCost + outputCost,
  };
}

export function formatUsd(value: number): string {
  if (value === 0) return "$0.00";
  if (value < 0.0001) return "<$0.0001";
  if (value < 0.01) return `$${value.toFixed(6)}`;
  if (value < 1) return `$${value.toFixed(4)}`;
  return `$${value.toFixed(2)}`;
}

// Simple heuristic token estimator (GPT-like BPE approximation).
// ~4 chars per token for English; counts punctuation/symbols more heavily.
export function estimateTokens(text: string): number {
  if (!text) return 0;
  // Split on whitespace and punctuation boundaries for a closer estimate
  const words = text.trim().split(/\s+/).filter(Boolean);
  let tokens = 0;
  for (const word of words) {
    // rough: 1 token per ~4 chars, but at least 1 per word, plus extra for long words
    const len = word.length;
    if (len <= 4) tokens += 1;
    else tokens += Math.ceil(len / 4);
    // punctuation attached adds tokens
    const punct = (word.match(/[^a-zA-Z0-9\s]/g) || []).length;
    tokens += Math.ceil(punct * 0.3);
  }
  // account for newlines/structure
  const newlines = (text.match(/\n/g) || []).length;
  tokens += Math.ceil(newlines * 0.5);
  return Math.max(1, tokens);
}
