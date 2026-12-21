"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { downloadText } from "@/lib/utils";

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function inlineMd(text: string): string {
  let out = escapeHtml(text);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2" />');
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/__([^_]+)__/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
  out = out.replace(/_([^_\n]+)_/g, "<em>$1</em>");
  out = out.replace(/~~([^~]+)~~/g, "<del>$1</del>");
  return out;
}

function markdownToHtml(md: string): string {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const html: string[] = [];
  let inCode = false;
  let codeLang = "";
  let codeLines: string[] = [];
  let inUl = false;
  let inOl = false;
  let inBlockquote = false;
  let para: string[] = [];

  const flushPara = () => {
    if (para.length) {
      html.push(`<p>${inlineMd(para.join(" "))}</p>`);
      para = [];
    }
  };
  const closeLists = () => {
    if (inUl) { html.push("</ul>"); inUl = false; }
    if (inOl) { html.push("</ol>"); inOl = false; }
  };
  const closeBlockquote = () => {
    if (inBlockquote) { html.push("</blockquote>"); inBlockquote = false; }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      if (!inCode) {
        flushPara(); closeLists(); closeBlockquote();
        inCode = true;
        codeLang = line.trim().slice(3).trim();
        codeLines = [];
      } else {
        const cls = codeLang ? ` class="language-${escapeHtml(codeLang)}"` : "";
        html.push(`<pre><code${cls}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        inCode = false; codeLang = ""; codeLines = [];
      }
      continue;
    }
    if (inCode) { codeLines.push(line); continue; }

    if (/^\s*$/.test(line)) {
      flushPara(); closeLists(); closeBlockquote();
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      flushPara(); closeLists(); closeBlockquote();
      const level = heading[1].length;
      html.push(`<h${level}>${inlineMd(heading[2].trim())}</h${level}>`);
      continue;
    }

    const hr = line.match(/^(\-{3,}|\*{3,}|_{3,})\s*$/);
    if (hr) { flushPara(); closeLists(); closeBlockquote(); html.push("<hr />"); continue; }

    const bq = line.match(/^>\s?(.*)$/);
    if (bq) {
      flushPara(); closeLists();
      if (!inBlockquote) { html.push("<blockquote>"); inBlockquote = true; }
      html.push(`<p>${inlineMd(bq[1])}</p>`);
      continue;
    } else {
      closeBlockquote();
    }

    const ul = line.match(/^\s*[-*+]\s+(.*)$/);
    if (ul) {
      flushPara(); if (inOl) { html.push("</ol>"); inOl = false; }
      if (!inUl) { html.push("<ul>"); inUl = true; }
      html.push(`<li>${inlineMd(ul[1])}</li>`);
      continue;
    }

    const ol = line.match(/^\s*\d+\.\s+(.*)$/);
    if (ol) {
      flushPara(); if (inUl) { html.push("</ul>"); inUl = false; }
      if (!inOl) { html.push("<ol>"); inOl = true; }
      html.push(`<li>${inlineMd(ol[1])}</li>`);
      continue;
    }

    closeLists();
    para.push(line.trim());
  }

  if (inCode) {
    const cls = codeLang ? ` class="language-${escapeHtml(codeLang)}"` : "";
    html.push(`<pre><code${cls}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
  }
  flushPara(); closeLists(); closeBlockquote();
  return html.join("\n");
}

const DEFAULT_MD = `# Hello Tokentrix

This is a **Markdown to HTML** converter. It runs 100% in your browser.

## Features

- Headings, paragraphs, and lists
- **Bold**, *italic*, and \`inline code\`
- [Links](https://tokentrix.dev) and images
- Blockquotes and horizontal rules

> Your data stays in your browser.

### Code block

\`\`\`js
console.log("Hello, world!");
\`\`\`

1. First item
2. Second item
3. Third item
`;

export function MarkdownToHtml() {
  const [input, setInput] = useState(DEFAULT_MD);

  const output = useMemo(() => markdownToHtml(input), [input]);

  const previewSrc = useMemo(() => {
    return `<!doctype html><html><head><meta charset="utf-8"/><style>
      body{font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:20px;line-height:1.7;color:#111;max-width:800px;margin:0 auto;}
      pre{background:#f6f8fa;padding:12px;border-radius:8px;overflow:auto;}
      code{background:#f6f8fa;padding:2px 5px;border-radius:4px;font-size:0.9em;}
      pre code{background:transparent;padding:0;}
      blockquote{border-left:4px solid #ddd;margin:0;padding-left:16px;color:#555;}
      img{max-width:100%;}
      hr{border:none;border-top:1px solid #e5e7eb;margin:20px 0;}
      a{color:#0ea5e9;}
    </style></head><body>${output}</body></html>`;
  }, [output]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-secondary" onClick={() => setInput("")} type="button">Clear</button>
        {output && <button className="btn btn-secondary" onClick={() => downloadText("output.html", output, "text/html;charset=utf-8")} type="button">Download HTML</button>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="md-in">Markdown input</label>
          <textarea id="md-in" className="input-base" style={{ minHeight: 360 }} value={input} onChange={(e) => setInput(e.target.value)} placeholder="# Hello..." />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0">HTML output</label>
            {output && <CopyButton text={output} label="Copy HTML" />}
          </div>
          <pre className="result-box" style={{ minHeight: 360 }}>{output || "<!-- HTML will appear here -->"}</pre>
        </div>
      </div>

      <div>
        <label className="label">Live preview</label>
        <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--border)", background: "#fff" }}>
          <iframe
            title="HTML preview"
            sandbox=""
            srcDoc={previewSrc}
            style={{ width: "100%", minHeight: 360, border: "none", background: "#fff" }}
          />
        </div>
        <p className="text-[11px] text-faint mt-2">Preview is rendered in a sandboxed iframe (no scripts execute).</p>
      </div>
    </div>
  );
}

