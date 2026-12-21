"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { downloadText } from "@/lib/utils";

export function SitemapGenerator() {
  const [urlsRaw, setUrlsRaw] = useState(`https://tokentrix.dev/
https://tokentrix.dev/about
https://tokentrix.dev/contact
https://tokentrix.dev/tools/openai-token-counter`);
  const [changefreq, setChangefreq] = useState("weekly");
  const [priority, setPriority] = useState("0.8");
  const [includeLastmod, setIncludeLastmod] = useState(true);
  const lastmod = "2026-03-10";

  const output = useMemo(() => {
    const urls = urlsRaw.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    const items = urls.map((u) => {
      const parts = [
        "  <url>",
        `    <loc>${u.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</loc>`,
      ];
      if (includeLastmod && lastmod) parts.push(`    <lastmod>${lastmod}</lastmod>`);
      if (changefreq) parts.push(`    <changefreq>${changefreq}</changefreq>`);
      if (priority) parts.push(`    <priority>${priority}</priority>`);
      parts.push("  </url>");
      return parts.join("\n");
    });
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</urlset>\n`;
  }, [urlsRaw, changefreq, priority, includeLastmod]);

  const urlCount = urlsRaw.split(/\r?\n/).map(s=>s.trim()).filter(Boolean).length;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <label className="label" htmlFor="sm-urls">URLs (one per line)</label>
          <textarea id="sm-urls" className="input-base" style={{ minHeight: 220 }} value={urlsRaw} onChange={(e) => setUrlsRaw(e.target.value)} placeholder="https://example.com/page" />
          <p className="text-[11px] text-faint mt-2">{urlCount} URL{urlCount === 1 ? "" : "s"}</p>
        </div>
        <div>
          <label className="label" htmlFor="sm-freq">changefreq</label>
          <select id="sm-freq" className="input-base" value={changefreq} onChange={(e) => setChangefreq(e.target.value)}>
            <option value="">(omit)</option>
            {["always","hourly","daily","weekly","monthly","yearly","never"].map(v => <option key={v} value={v}>{v}</option>)}
          </select>
          <label className="label mt-4" htmlFor="sm-priority">priority</label>
          <input id="sm-priority" className="input-base" value={priority} onChange={(e) => setPriority(e.target.value)} placeholder="0.8" />
          <label className="flex items-center gap-2 mt-4 text-[13px] text-muted">
            <input type="checkbox" checked={includeLastmod} onChange={(e) => setIncludeLastmod(e.target.checked)} />
            Include lastmod (today)
          </label>
        </div>
        <div className="rounded-lg border p-4 self-start" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[12px] font-medium mb-2" style={{ color: "var(--text)" }}>Tips</p>
          <ul className="text-[12px] text-muted space-y-2 leading-5 list-disc pl-4">
            <li>Include only canonical, indexable URLs.</li>
            <li>Use absolute URLs.</li>
            <li>Reference your sitemap in robots.txt.</li>
          </ul>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2 gap-3">
          <label className="label !mb-0">sitemap.xml</label>
          <div className="flex gap-2">
            <CopyButton text={output} label="Copy XML" />
            <button className="btn btn-secondary text-[12px] !px-3 !py-1.5" onClick={() => downloadText("sitemap.xml", output, "application/xml;charset=utf-8")} type="button">Download</button>
          </div>
        </div>
        <pre className="result-box" style={{ minHeight: 260 }}>{output}</pre>
      </div>
    </div>
  );
}
