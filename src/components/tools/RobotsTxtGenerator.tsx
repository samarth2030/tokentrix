"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";

interface Rule { agent: string; allow: string; disallow: string; }

export function RobotsTxtGenerator() {
  const [rules, setRules] = useState<Rule[]>([
    { agent: "*", allow: "/", disallow: "/admin/\n/private/" },
  ]);
  const [sitemap, setSitemap] = useState("https://tokentrix.dev/sitemap.xml");
  const [crawlDelay, setCrawlDelay] = useState("");
  const [host, setHost] = useState("");

  const output = useMemo(() => {
    const blocks: string[] = [];
    for (const r of rules) {
      const lines: string[] = [`User-agent: ${r.agent || "*"}`];
      const allows = r.allow.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
      const disallows = r.disallow.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
      allows.forEach((p) => lines.push(`Allow: ${p}`));
      disallows.forEach((p) => lines.push(`Disallow: ${p}`));
      if (crawlDelay.trim()) lines.push(`Crawl-delay: ${crawlDelay.trim()}`);
      blocks.push(lines.join("\n"));
    }
    if (sitemap.trim()) {
      sitemap.split(/\r?\n/).map(s=>s.trim()).filter(Boolean).forEach(s => blocks.push(`Sitemap: ${s}`));
    }
    if (host.trim()) blocks.push(`Host: ${host.trim()}`);
    return blocks.join("\n\n") + "\n";
  }, [rules, sitemap, crawlDelay, host]);

  const updateRule = (i: number, patch: Partial<Rule>) => {
    setRules((prev) => prev.map((r, idx) => idx === i ? { ...r, ...patch } : r));
  };

  return (
    <div className="space-y-5">
      <div className="space-y-4">
        {rules.map((rule, i) => (
          <div key={i} className="rounded-lg border p-4 space-y-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-[13px] font-medium" style={{ color: "var(--text)" }}>Rule {i + 1}</p>
              {rules.length > 1 && (
                <button className="btn btn-ghost text-[12px]" onClick={() => setRules(rules.filter((_, idx) => idx !== i))} type="button">Remove</button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="label">User-agent</label>
                <input className="input-base" value={rule.agent} onChange={(e) => updateRule(i, { agent: e.target.value })} placeholder="* or Googlebot" />
              </div>
              <div>
                <label className="label">Allow (one per line)</label>
                <textarea className="input-base" style={{ minHeight: 90 }} value={rule.allow} onChange={(e) => updateRule(i, { allow: e.target.value })} placeholder="/" />
              </div>
              <div>
                <label className="label">Disallow (one per line)</label>
                <textarea className="input-base" style={{ minHeight: 90 }} value={rule.disallow} onChange={(e) => updateRule(i, { disallow: e.target.value })} placeholder="/admin/" />
              </div>
            </div>
          </div>
        ))}
        <button className="btn btn-secondary text-[12px]" onClick={() => setRules([...rules, { agent: "*", allow: "", disallow: "" }])} type="button">+ Add rule</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label" htmlFor="robots-sitemap">Sitemap URL(s) (one per line)</label>
          <textarea id="robots-sitemap" className="input-base" style={{ minHeight: 80 }} value={sitemap} onChange={(e) => setSitemap(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="robots-delay">Crawl-delay (optional)</label>
          <input id="robots-delay" className="input-base" value={crawlDelay} onChange={(e) => setCrawlDelay(e.target.value)} placeholder="e.g. 10" />
        </div>
        <div>
          <label className="label" htmlFor="robots-host">Host (optional)</label>
          <input id="robots-host" className="input-base" value={host} onChange={(e) => setHost(e.target.value)} placeholder="https://example.com" />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="label !mb-0">robots.txt</label>
          <CopyButton text={output} label="Copy robots.txt" />
        </div>
        <pre className="result-box" style={{ minHeight: 180 }}>{output}</pre>
      </div>
    </div>
  );
}
