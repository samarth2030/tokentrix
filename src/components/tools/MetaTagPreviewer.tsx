"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";

export function MetaTagPreviewer() {
  const [title, setTitle] = useState("Tokentrix - Free AI and developer utilities");
  const [description, setDescription] = useState("Count LLM tokens, compare API costs, convert JSON, test regex, and generate SEO essentials. 25 free client-side tools.");
  const [url, setUrl] = useState("https://tokentrix.dev");
  const [siteName, setSiteName] = useState("Tokentrix");

  const titleLen = title.length;
  const descLen = description.length;
  const titleStatus = titleLen === 0 ? "Missing" : titleLen < 30 ? "Too short" : titleLen <= 60 ? "Good" : "Too long";
  const descStatus = descLen === 0 ? "Missing" : descLen < 70 ? "Too short" : descLen <= 160 ? "Good" : "Too long";
  const titleColor = titleStatus === "Good" ? "var(--accent)" : titleStatus === "Missing" ? "var(--danger)" : "var(--warn)";
  const descColor = descStatus === "Good" ? "var(--accent)" : descStatus === "Missing" ? "var(--danger)" : "var(--warn)";

  const snippetTitle = title.length > 60 ? title.slice(0, 57) + "..." : title || "Page title";
  const snippetDesc = description.length > 160 ? description.slice(0, 157) + "..." : description || "Page description will appear here.";
  const displayUrl = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const html = `<!-- Primary Meta Tags -->
<title>${title}</title>
<meta name="title" content="${title}" />
<meta name="description" content="${description}" />

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website" />
<meta property="og:url" content="${url}" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${description}" />
<meta property="og:site_name" content="${siteName}" />

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image" />
<meta property="twitter:url" content="${url}" />
<meta property="twitter:title" content="${title}" />
<meta property="twitter:description" content="${description}" />`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="meta-title">Title</label>
          <input id="meta-title" className="input-base" value={title} onChange={(e) => setTitle(e.target.value)} />
          <p className="text-[11px] mt-2" style={{ color: titleColor }}>{titleLen} chars - {titleStatus} (recommended 50-60)</p>
        </div>
        <div>
          <label className="label" htmlFor="meta-url">URL</label>
          <input id="meta-url" className="input-base" value={url} onChange={(e) => setUrl(e.target.value)} />
        </div>
        <div className="md:col-span-2">
          <label className="label" htmlFor="meta-desc">Description</label>
          <textarea id="meta-desc" className="input-base" style={{ minHeight: 100 }} value={description} onChange={(e) => setDescription(e.target.value)} />
          <p className="text-[11px] mt-2" style={{ color: descColor }}>{descLen} chars - {descStatus} (recommended 120-160)</p>
        </div>
        <div>
          <label className="label" htmlFor="meta-site">Site name</label>
          <input id="meta-site" className="input-base" value={siteName} onChange={(e) => setSiteName(e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <p className="label">Google search preview (approximate)</p>
          <div className="rounded-lg border p-5" style={{ borderColor: "var(--border)", background: "#fff" }}>
            <p className="text-[12px] mb-1" style={{ color: "#202124" }}>{displayUrl || "example.com"}</p>
            <p className="text-[18px] leading-snug mb-1" style={{ color: "#1a0dab", fontFamily: "Arial, sans-serif" }}>{snippetTitle}</p>
            <p className="text-[13px] leading-6" style={{ color: "#4d5156", fontFamily: "Arial, sans-serif" }}>{snippetDesc}</p>
          </div>
        </div>
        <div>
          <p className="label">Social preview (approximate)</p>
          <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
            <div className="h-36 flex items-center justify-center text-[13px]" style={{ background: "var(--bg-subtle)", color: "var(--text-muted)", borderBottom: "1px solid var(--border)" }}>
              OG image preview
            </div>
            <div className="p-4 border-t" style={{ borderColor: "var(--border)" }}>
              <p className="text-[11px] text-faint mb-1">{displayUrl || "example.com"}</p>
              <p className="text-[14px] font-medium mb-1" style={{ color: "var(--text)" }}>{title || "Page title"}</p>
              <p className="text-[12px] text-muted line-clamp-2">{description || "Page description"}</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="label !mb-0">Generated HTML meta tags</label>
          <CopyButton text={html} label="Copy HTML" />
        </div>
        <pre className="result-box" style={{ minHeight: 200 }}>{html}</pre>
      </div>
    </div>
  );
}




