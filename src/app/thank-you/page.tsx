import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/tools";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Thanks for contacting Tokentrix. We'll review your message.",
  alternates: { canonical: "/thank-you" },
  openGraph: {
    title: `Thank you | ${siteConfig.name}`,
    description: "Thanks for contacting Tokentrix. We'll review your message.",
    url: "/thank-you",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Thank you | ${siteConfig.name}`,
    description: "Thanks for contacting Tokentrix. We'll review your message.",
  },
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <div className="container-page py-14 md:py-18">
      <div className="max-w-2xl">
        <p className="text-[12px] font-medium text-muted mb-3">Message received</p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-5" style={{ color: "var(--text)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
          Thank you
        </h1>
        <p className="text-[17px] leading-8 text-muted mb-8">
          Your message is ready to send. If your mail client opened, please send the draft. Otherwise, you can email us directly at{" "}
          <a href={`mailto:${siteConfig.contactEmail}`} className="underline hover:text-[var(--text)]" style={{ color: "var(--accent-ink)" }}>
            {siteConfig.contactEmail}
          </a>.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">Go home</Link>
          <Link href="/tools" className="btn btn-secondary">Browse all tools</Link>
        </div>
      </div>
    </div>
  );
}
