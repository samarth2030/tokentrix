import type { Metadata } from "next";
import { siteConfig } from "@/data/tools";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Tokentrix uses essential storage, analytics cookies, and advertising cookies.",
  alternates: { canonical: "/cookie-policy" },
  openGraph: {
    title: `Cookie Policy | ${siteConfig.name}`,
    description: "How Tokentrix uses essential storage, analytics cookies, and advertising cookies.",
    url: "/cookie-policy",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Cookie Policy | ${siteConfig.name}`,
    description: "How Tokentrix uses essential storage, analytics cookies, and advertising cookies.",
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="container-page py-14 md:py-18">
      <div className="max-w-3xl">
        <p className="text-[12px] font-medium text-muted mb-3">Legal</p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-5" style={{ color: "var(--text)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
          Cookie Policy
        </h1>
        <p className="text-[15px] leading-8 text-muted mb-8">
          Last updated: 2026. This page explains how {siteConfig.name} uses cookies and similar browser storage.
        </p>

        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Essential storage</h2>
            <p className="text-[14px] leading-7 text-muted">
              We use essential browser storage (such as localStorage) to remember choices you make, including your cookie consent preference. Some tools may also store local preferences (for example, saved prompt templates) on your device so the tool works as expected.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Analytics cookies</h2>
            <p className="text-[14px] leading-7 text-muted">
              If you accept cookies and a Google Analytics (GA4) measurement ID is configured, we load Google Analytics to measure site usage (such as page views and general traffic patterns). Analytics cookies are not loaded before consent.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Advertising cookies</h2>
            <p className="text-[14px] leading-7 text-muted">
              We may use Google AdSense in the future to show ads. Advertising cookies may be used to measure ad performance and, depending on your settings and region, personalize ads. Advertising cookies are only used after you accept cookies.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Managing your choice</h2>
            <p className="text-[14px] leading-7 text-muted">
              You can accept or decline non-essential cookies using the consent banner. To change your choice later, clear this site&apos;s local storage/cookies in your browser settings and reload the page. You can also contact us at{" "}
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
