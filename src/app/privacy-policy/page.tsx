import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/tools";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Tokentrix handles data. Tools run locally in your browser and we only collect necessary data.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: `Privacy Policy | ${siteConfig.name}`,
    description: "Learn how Tokentrix handles data. Tools run locally in your browser and we only collect necessary data.",
    url: "/privacy-policy",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy | ${siteConfig.name}`,
    description: "Learn how Tokentrix handles data. Tools run locally in your browser and we only collect necessary data.",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container-page py-14 md:py-18">
      <div className="max-w-3xl">
        <p className="text-[12px] font-medium text-muted mb-3">Legal</p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-5" style={{ color: "var(--text)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
          Privacy Policy
        </h1>
        <p className="text-[15px] leading-8 text-muted mb-8">
          Last updated: 2026. This policy explains how {siteConfig.name} ({siteConfig.url}) handles information when you use our tools.
        </p>

        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Local-first processing</h2>
            <p className="text-[14px] leading-7 text-muted">
              Tokentrix tools run locally in your browser. Text, JSON, code, and other inputs you enter into a tool stay on your device and are not sent to our servers for processing. Some tools may save preferences (such as prompt templates) in your browser&apos;s local storage so they are available next time you visit.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Data we collect</h2>
            <p className="text-[14px] leading-7 text-muted">
              We only collect necessary data. We do not require an account to use the tools. If you contact us by email, we receive the information you choose to send (such as your email address and message) so we can respond.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Analytics and advertising cookies</h2>
            <p className="text-[14px] leading-7 text-muted mb-3">
              If you accept cookies, we may use Google Analytics (GA4) to understand how the site is used (for example, page views and general device/browser information). Analytics loads only when a GA4 measurement ID is configured and you have given consent.
            </p>
            <p className="text-[14px] leading-7 text-muted">
              We may also use Google AdSense in the future to display ads. Advertising cookies are used only after you accept cookies. You can decline or change your choice by clearing the site&apos;s local storage in your browser. See our <Link href="/cookie-policy" className="underline hover:text-[var(--text)]">Cookie Policy</Link> for details.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Third-party embeds and links</h2>
            <p className="text-[14px] leading-7 text-muted">
              Some tools or pages may link to third-party sites (for example, official model pricing pages) or load third-party embeds. Those services have their own privacy practices, and we are not responsible for their content or policies. Review their policies before providing personal information.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Your rights</h2>
            <p className="text-[14px] leading-7 text-muted">
              You can request access to, correction of, or deletion of personal information you have sent us by email. Because tool inputs are processed locally, you can remove locally stored data (such as saved templates or consent choices) by clearing your browser&apos;s site data/storage for this site.
            </p>
          </section>

          <section className="card p-6">
            <h2 className="text-[16px] font-semibold mb-3" style={{ color: "var(--text)" }}>Contact</h2>
            <p className="text-[14px] leading-7 text-muted">
              For privacy questions or requests, contact us at{" "}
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
