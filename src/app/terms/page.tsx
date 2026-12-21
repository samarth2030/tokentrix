import type { Metadata } from "next";
import { siteConfig } from "@/data/tools";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms for using Tokentrix, including estimates disclaimer, no warranty, and acceptable use.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: `Terms & Conditions | ${siteConfig.name}`,
    description: "Terms for using Tokentrix, including estimates disclaimer, no warranty, and acceptable use.",
    url: "/terms",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Terms & Conditions | ${siteConfig.name}`,
    description: "Terms for using Tokentrix, including estimates disclaimer, no warranty, and acceptable use.",
  },
};

export default function TermsPage() {
  return (
    <div className="container-page py-14 md:py-18">
      <div className="max-w-3xl">
        <p className="text-[12px] font-medium text-muted mb-3">Legal</p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-5" style={{ color: "var(--text)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
          Terms &amp; Conditions
        </h1>
        <p className="text-[15px] leading-8 text-muted mb-8">
          Last updated: 2026. By using {siteConfig.name}, you agree to these terms.
        </p>

        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Using Tokentrix</h2>
            <p className="text-[14px] leading-7 text-muted">
              Tokentrix provides browser-based utilities for developers and AI workflows. You may use the tools for lawful personal or business purposes, subject to these terms.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Estimates disclaimer</h2>
            <p className="text-[14px] leading-7 text-muted">
              Token counts, API cost estimates, and other calculated values are estimates for planning and comparison only. Actual provider billing, tokenization, and results may differ. Always verify important values with official provider documentation and your own measurements before making decisions.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>No warranty</h2>
            <p className="text-[14px] leading-7 text-muted">
              The site and tools are provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, express or implied. We do not guarantee accuracy, availability, fitness for a particular purpose, or uninterrupted operation.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Acceptable use</h2>
            <p className="text-[14px] leading-7 text-muted">
              You agree not to misuse the site, attempt to disrupt it, scrape or abuse it in ways that harm availability, or use it for illegal, harmful, or abusive activity.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Free tools and refunds</h2>
            <p className="text-[14px] leading-7 text-muted">
              All tools on Tokentrix are currently free to use. Because we do not sell paid products or subscriptions through the site, no refund policy applies.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Contact</h2>
            <p className="text-[14px] leading-7 text-muted">
              Questions about these terms? Email{" "}
              <a href={`mailto:${siteConfig.contactEmail}`} className="underline hover:text-[var(--text)]" style={{ color: "var(--accent-ink)" }}>
                {siteConfig.contactEmail}
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
