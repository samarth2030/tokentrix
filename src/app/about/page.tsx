import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, tools, siteConfig } from "@/data/tools";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Tokentrix, a client-side AI and developer utility hub.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About | ${siteConfig.name}`,
    description: "Learn about Tokentrix, a client-side AI and developer utility hub.",
    url: "/about",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `About | ${siteConfig.name}`,
    description: "Learn about Tokentrix, a client-side AI and developer utility hub.",
  },
};

const principles = [
  {
    title: "Client-side by default",
    body: "Inputs are processed in your browser. Prompts, JSON, and files stay on your device unless a tool explicitly says otherwise.",
  },
  {
    title: "Built for real workflows",
    body: "The tools are small on purpose: fast to load, easy to scan, and useful in the middle of actual dev work.",
  },
  {
    title: "Clear, inspectable outputs",
    body: "Pricing tables, converters, and generators are meant to be understandable — not black boxes.",
  },
];

export default function AboutPage() {
  return (
    <div className="container-page py-14 md:py-18">
      <div className="max-w-5xl">
        <p className="text-[12px] font-medium text-muted mb-3">About</p>
        <h1
          className="text-4xl md:text-5xl font-semibold tracking-tight mb-5 max-w-3xl"
          style={{ color: "var(--text)", letterSpacing: "-0.03em", lineHeight: 1.08 }}
        >
          Developer utilities,
          <span style={{ color: "var(--text-faint)" }}> without the clutter.</span>
        </h1>
        <p className="text-[17px] leading-8 text-muted max-w-2xl mb-10">
          Tokentrix is a hub of AI and developer tools. It brings token counters, format converters, regex helpers, and SEO generators into one place, with your data staying in the browser.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-14">
          <div className="card p-5">
            <div className="text-[28px] font-semibold tracking-tight" style={{ color: "var(--text)" }}>{tools.length}</div>
            <div className="text-[13px] text-muted mt-1">Focused tools</div>
          </div>
          <div className="card p-5">
            <div className="text-[28px] font-semibold tracking-tight" style={{ color: "var(--text)" }}>{CATEGORIES.length}</div>
            <div className="text-[13px] text-muted mt-1">Categories</div>
          </div>
          <div className="card p-5">
            <div className="text-[28px] font-semibold tracking-tight" style={{ color: "var(--accent)" }}>100%</div>
            <div className="text-[13px] text-muted mt-1">Client-side</div>
          </div>
          <div className="card p-5">
            <div className="text-[28px] font-semibold tracking-tight" style={{ color: "var(--text)" }}>0</div>
            <div className="text-[13px] text-muted mt-1">Accounts required</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14">
          <div className="md:col-span-7">
            <p className="section-heading">Why it exists</p>
            <div className="prose-muted space-y-4">
              <p>
                Most developer utility sites are either overloaded with ads and popups or split across a dozen bookmarks. Tokentrix is meant to be the opposite: a calm place where the tool you need is obvious and ready to use.
              </p>
              <p>
                The first focus is practical AI work — understanding token counts and API costs before you ship. Around that, Tokentrix includes the everyday converters and generators developers reach for: JSON, YAML, CSV, regex, cron, JWTs, meta tags, and more.
              </p>
              <p>
                Everything is designed to run locally in your browser. That keeps the experience quick and makes it safe to use with real work-in-progress content.
              </p>
            </div>
          </div>
          <div className="md:col-span-5">
            <p className="section-heading">Principles</p>
            <div className="space-y-4">
              {principles.map((p) => (
                <div key={p.title} className="border-b pb-4" style={{ borderColor: "var(--border)" }}>
                  <h2 className="text-[14px] font-semibold mb-1.5" style={{ color: "var(--text)" }}>{p.title}</h2>
                  <p className="text-[13px] leading-6 text-muted">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 card p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h2 className="text-[18px] font-semibold mb-1.5" style={{ color: "var(--text)" }}>Have a tool idea?</h2>
            <p className="text-[14px] text-muted">Bug reports and pricing corrections are welcome too.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/contact" className="btn btn-primary">Contact</Link>
            <Link href="/tools" className="btn btn-secondary">Browse tools</Link>
          </div>
        </div>
      </div>
    </div>
  );
}


