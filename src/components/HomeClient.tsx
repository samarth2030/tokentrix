"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORIES, tools, type ToolCategory } from "@/data/tools";
import { TokenCounterHero } from "@/components/TokenCounterHero";

const CATEGORY_DESCRIPTIONS: Record<ToolCategory, string> = {
  "AI & LLM": "Measure tokens, estimate API costs, and build better prompts.",
  "JSON & Data": "Convert, validate, and reshape data formats.",
  "Web Dev & Code": "Debug, encode, compare, and generate common dev utilities.",
  "SEO & Frontend": "Ship cleaner metadata, markup, and CSS units.",
};

type HomeClientProps = {
  initialCategory?: ToolCategory | "All";
};

export function HomeClient({ initialCategory = "All" }: HomeClientProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ToolCategory | "All">(
    initialCategory === "All" || CATEGORIES.includes(initialCategory) ? initialCategory : "All"
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      const matchesCategory = activeCategory === "All" || t.category === activeCategory;
      const matchesQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q)) ||
        t.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  const grouped = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      category: cat,
      items: filtered.filter((t) => t.category === cat),
    })).filter((g) => g.items.length > 0);
  }, [filtered]);

  return (
    <div>
      <section className="page-hero">
        <div className="container-page">
          <div className="max-w-[760px] mb-10">
            <p className="text-[13px] text-muted mb-4">Client-side developer tools</p>
            <h1
              className="text-[40px] sm:text-[48px] md:text-[56px] font-medium tracking-tight mb-5"
              style={{ color: "var(--text)", letterSpacing: "-0.03em", lineHeight: 1.08 }}
            >
              Token and data utilities for AI work.
            </h1>
            <p className="text-[17px] leading-8 text-muted max-w-[640px]" style={{ textWrap: "pretty" }}>
              25 browser-based tools for counting tokens, comparing model costs, converting formats, and generating common project files. Inputs stay in your browser.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <a href="#tools" className="btn btn-primary">Browse tools</a>
              <Link href="/tools/openai-token-counter" className="btn btn-secondary">Open token counter</Link>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-[13px] text-muted">
              <span>Runs in your browser</span>
              <span style={{ color: "var(--border-strong)" }} aria-hidden="true">/</span>
              <span>No account</span>
              <span style={{ color: "var(--border-strong)" }} aria-hidden="true">/</span>
              <span>Free to use</span>
            </div>
          </div>

          <TokenCounterHero />
        </div>
      </section>

      {/* AdSense placeholder - homepage
      <div className="ad-placeholder container-page my-6" aria-hidden="true">Ad slot: home-top</div>
      */}

      <section id="tools" className="container-page py-12 md:py-16 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
          <div>
            <p className="text-[12px] font-medium text-muted mb-3">Tool directory</p>
            <h2 className="text-[28px] md:text-[32px] font-medium tracking-tight" style={{ letterSpacing: "-0.02em", color: "var(--text)", lineHeight: 1.15 }}>
              All tools
            </h2>
            <p className="text-[14px] text-muted mt-2">Search by name, keyword, or category.</p>
          </div>
          <div className="w-full md:w-auto">
            <label htmlFor="tool-search" className="sr-only">Search tools</label>
            <div className="relative md:w-[320px]">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ color: "var(--text-faint)" }} aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
              <input
                id="tool-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools"
                className="input-base !pl-9"
                autoComplete="off"
                spellCheck={false}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter by category">
          <button
            onClick={() => setActiveCategory("All")}
            className={`btn ${activeCategory === "All" ? "btn-primary" : "btn-secondary"} !py-2 !px-3 text-[12px]`}
            aria-pressed={activeCategory === "All"}
          >
            All tools
            <span className="ml-1 opacity-80 tabular-nums">{tools.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const count = tools.filter((t) => t.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`btn ${activeCategory === cat ? "btn-primary" : "btn-secondary"} !py-2 !px-3 text-[12px]`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
                <span className="ml-1 opacity-80 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        {grouped.length === 0 ? (
          <div className="card p-10 text-center max-w-[520px] mx-auto">
            <p className="text-[15px] font-medium" style={{ color: "var(--text)" }}>No tools match &ldquo;{query}&rdquo;</p>
            <p className="text-[13px] text-muted mt-2">Try a different keyword or clear the filter.</p>
            <button onClick={() => { setQuery(""); setActiveCategory("All"); }} className="btn btn-secondary mt-5">Clear filters</button>
          </div>
        ) : (
          <div className="space-y-10">
            {grouped.map(({ category, items }) => {
              const anchor = `cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
              return (
                <div key={category} id={anchor} className="scroll-mt-24">
                  <div className="flex items-end justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-[17px] font-medium" style={{ color: "var(--text)" }}>{category}</h3>
                      <p className="text-[13px] text-muted mt-1">{CATEGORY_DESCRIPTIONS[category]}</p>
                    </div>
                    <span className="text-[12px] text-faint mono tabular-nums shrink-0">{items.length} {items.length === 1 ? "tool" : "tools"}</span>
                  </div>
                  <div className="tool-grid">
                    {items.map((tool) => (
                      <Link key={tool.slug} href={`/tools/${tool.slug}`} className="tool-card group">
                        <h3>{tool.title}</h3>
                        <p>{tool.shortDescription}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="border-t" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
        <div className="container-page py-12 md:py-14 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          <div className="max-w-sm">
            <p className="text-[12px] text-muted mb-3">01</p>
            <h3 className="text-[15px] font-medium mb-2" style={{ color: "var(--text)" }}>Local processing</h3>
            <p className="text-[13px] text-muted leading-7">Tools run in the browser. Prompts, JSON, and files you paste stay on your device.</p>
          </div>
          <div className="max-w-sm">
            <p className="text-[12px] text-muted mb-3">02</p>
            <h3 className="text-[15px] font-medium mb-2" style={{ color: "var(--text)" }}>Practical estimates</h3>
            <p className="text-[13px] text-muted leading-7">Token counts and model costs are shown as quick estimates so you can sanity-check a prompt before using an API.</p>
          </div>
          <div className="max-w-sm">
            <p className="text-[12px] text-muted mb-3">03</p>
            <h3 className="text-[15px] font-medium mb-2" style={{ color: "var(--text)" }}>Common workflows</h3>
            <p className="text-[13px] text-muted leading-7">The catalog covers LLM checks, data conversion, debugging helpers, and frontend/SEO generators in one place.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

