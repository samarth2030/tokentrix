"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { downloadText } from "@/lib/utils";

function htmlToMarkdown(html: string): string {
  const doc = new DOMParser().parseFromString(html, "text/html");

  function walk(node: Node): string {
    if (node.nodeType === Node.TEXT_NODE) {
      return (node.textContent || "").replace(/\s+/g, " ");
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const el = node as HTMLElement;
    const tag = el.tagName.toLowerCase();
    const children = Array.from(el.childNodes).map(walk).join("");

    switch (tag) {
      case "h1": return `\n\n# ${children.trim()}\n\n`;
      case "h2": return `\n\n## ${children.trim()}\n\n`;
      case "h3": return `\n\n### ${children.trim()}\n\n`;
      case "h4": return `\n\n#### ${children.trim()}\n\n`;
      case "h5": return `\n\n##### ${children.trim()}\n\n`;
      case "h6": return `\n\n###### ${children.trim()}\n\n`;
      case "p": return `\n\n${children.trim()}\n\n`;
      case "br": return "  \n";
      case "hr": return "\n\n---\n\n";
      case "strong":
      case "b": return `**${children.trim()}**`;
      case "em":
      case "i": return `*${children.trim()}*`;
      case "del":
      case "s": return `~~${children.trim()}~~`;
      case "code":
        if (el.parentElement?.tagName.toLowerCase() === "pre") return children;
        return `\`${children.trim()}\``;
      case "pre": {
        const code = el.querySelector("code");
        const text = (code ? code.textContent : el.textContent) || "";
        return `\n\n\`\`\`\n${text.replace(/\n$/, "")}\n\`\`\`\n\n`;
      }
      case "a": {
        const href = el.getAttribute("href") || "";
        return `[${children.trim()}](${href})`;
      }
      case "img": {
        const alt = el.getAttribute("alt") || "";
        const src = el.getAttribute("src") || "";
        return `![${alt}](${src})`;
      }
      case "ul": {
        const items = Array.from(el.children)
          .filter((c) => c.tagName.toLowerCase() === "li")
          .map((li) => `- ${Array.from(li.childNodes).map(walk).join("").trim()}`)
          .join("\n");
        return `\n\n${items}\n\n`;
      }
      case "ol": {
        const items = Array.from(el.children)
          .filter((c) => c.tagName.toLowerCase() === "li")
          .map((li, idx) => `${idx + 1}. ${Array.from(li.childNodes).map(walk).join("").trim()}`)
          .join("\n");
        return `\n\n${items}\n\n`;
      }
      case "li": return children;
      case "blockquote": {
        const inner = Array.from(el.childNodes).map(walk).join("").trim();
        return "\n\n" + inner.split("\n").map((l) => `> ${l}`).join("\n") + "\n\n";
      }
      case "table": {
        const rows = Array.from(el.querySelectorAll("tr"));
        if (rows.length === 0) return children;
        const rowData = rows.map((row) =>
          Array.from(row.querySelectorAll("th,td")).map((cell) => cell.textContent?.trim() || "")
        );
        const header = rowData[0];
        const sep = header.map(() => "---");
        const body = rowData.slice(1);
        const lines = [
          `| ${header.join(" | ")} |`,
          `| ${sep.join(" | ")} |`,
          ...body.map((r) => `| ${r.join(" | ")} |`),
        ];
        return `\n\n${lines.join("\n")}\n\n`;
      }
      case "script":
      case "style":
      case "noscript":
        return "";
      default:
        return children;
    }
  }

  const out = walk(doc.body).replace(/\n{3,}/g, "\n\n").trim();
  return out + (out ? "\n" : "");
}

const DEFAULT_HTML = `<h1>Hello Tokentrix</h1>
<p>This is an <strong>HTML to Markdown</strong> converter. It runs <em>100% in your browser</em>.</p>
<h2>Features</h2>
<ul>
  <li>Headings and paragraphs</li>
  <li><strong>Bold</strong>, <em>italic</em>, and <code>inline code</code></li>
  <li><a href="https://tokentrix.dev">Links</a></li>
</ul>
<blockquote>
  <p>Your data stays in your browser.</p>
</blockquote>
<pre><code>console.log("Hello, world!");</code></pre>`;

export function HtmlToMarkdown() {
  const [input, setInput] = useState(DEFAULT_HTML);
  const [error, setError] = useState("");

  const output = useMemo(() => {
    try {
      return htmlToMarkdown(input);
    } catch {
      return "";
    }
  }, [input]);

  const convert = () => {
    try {
      const result = htmlToMarkdown(input);
      if (!result && input.trim()) setError("Could not extract markdown from this HTML.");
      else setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={convert} type="button">Convert to Markdown</button>
        <button className="btn btn-secondary" onClick={() => { setInput(""); setError(""); }} type="button">Clear</button>
        {output && <button className="btn btn-secondary" onClick={() => downloadText("output.md", output, "text/markdown;charset=utf-8")} type="button">Download .md</button>}
      </div>
      {error && <p className="text-[13px]" style={{ color: "var(--danger)" }}>{error}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="html-in">HTML input</label>
          <textarea id="html-in" className="input-base" style={{ minHeight: 360 }} value={input} onChange={(e) => setInput(e.target.value)} placeholder="<h1>Hello</h1>" />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0">Markdown output</label>
            {output && <CopyButton text={output} label="Copy Markdown" />}
          </div>
          <pre className="result-box" style={{ minHeight: 360 }}>{output || "# Markdown will appear here"}</pre>
        </div>
      </div>
      <p className="text-[11px] text-faint">Conversion runs locally using your browser&apos;s DOMParser. Complex layouts may need manual cleanup.</p>
    </div>
  );
}

