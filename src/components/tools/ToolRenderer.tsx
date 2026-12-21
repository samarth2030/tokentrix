"use client";

import dynamic from "next/dynamic";

const map: Record<string, React.ComponentType> = {
  "gemini-api-cost-calculator": dynamic(() => import("./GeminiCostCalculator").then(m => m.GeminiCostCalculator)),
  "openai-token-counter": dynamic(() => import("./OpenAITokenCounter").then(m => m.OpenAITokenCounter)),
  "claude-context-window-calculator": dynamic(() => import("./ClaudeContextCalculator").then(m => m.ClaudeContextCalculator)),
  "ai-prompt-template-builder": dynamic(() => import("./PromptTemplateBuilder").then(m => m.PromptTemplateBuilder)),
  "system-prompt-token-checker": dynamic(() => import("./SystemPromptTokenChecker").then(m => m.SystemPromptTokenChecker)),

  "json-to-typescript": dynamic(() => import("./JsonToTypescript").then(m => m.JsonToTypescript)),
  "json-to-zod": dynamic(() => import("./JsonToZod").then(m => m.JsonToZod)),
  "json-formatter-validator": dynamic(() => import("./JsonFormatter").then(m => m.JsonFormatter)),
  "json-to-csv": dynamic(() => import("./JsonToCsv").then(m => m.JsonToCsv)),
  "csv-to-json": dynamic(() => import("./CsvToJson").then(m => m.CsvToJson)),
  "yaml-to-json": dynamic(() => import("./YamlToJson").then(m => m.YamlToJson)),
  "env-validator": dynamic(() => import("./EnvValidator").then(m => m.EnvValidator)),

  "regex-tester": dynamic(() => import("./RegexTester").then(m => m.RegexTester)),
  "cron-expression-generator": dynamic(() => import("./CronGenerator").then(m => m.CronGenerator)),
  "diff-checker": dynamic(() => import("./DiffChecker").then(m => m.DiffChecker)),
  "base64-encoder-decoder": dynamic(() => import("./Base64Tool").then(m => m.Base64Tool)),
  "url-encoder-decoder": dynamic(() => import("./UrlEncoder").then(m => m.UrlEncoder)),
  "jwt-decoder": dynamic(() => import("./JwtDecoder").then(m => m.JwtDecoder)),

  "meta-tag-previewer": dynamic(() => import("./MetaTagPreviewer").then(m => m.MetaTagPreviewer)),
  "robots-txt-generator": dynamic(() => import("./RobotsTxtGenerator").then(m => m.RobotsTxtGenerator)),
  "sitemap-xml-generator": dynamic(() => import("./SitemapGenerator").then(m => m.SitemapGenerator)),
  "markdown-to-html": dynamic(() => import("./MarkdownToHtml").then(m => m.MarkdownToHtml)),
  "html-to-markdown": dynamic(() => import("./HtmlToMarkdown").then(m => m.HtmlToMarkdown)),
  "px-to-rem-converter": dynamic(() => import("./PxToRem").then(m => m.PxToRem)),
};

export function ToolRenderer({ slug }: { slug: string }) {
  const Comp = map[slug];
  if (!Comp) return <p className="text-muted">Tool not found.</p>;
  return <Comp />;
}