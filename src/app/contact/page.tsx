import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/data/tools";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Tokentrix team with feedback, bug reports, or tool suggestions.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${siteConfig.name}`,
    description: "Contact the Tokentrix team with feedback, bug reports, or tool suggestions.",
    url: "/contact",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${siteConfig.name}`,
    description: "Contact the Tokentrix team with feedback, bug reports, or tool suggestions.",
  },
};

const topics = [
  {
    title: "Bug report",
    body: "Include the tool name, what you entered (if safe to share), and what you expected to happen.",
  },
  {
    title: "Pricing correction",
    body: "Link the official provider pricing page so the model table can be updated accurately.",
  },
  {
    title: "Tool request",
    body: "Describe the job you’re trying to do and the input/output you need.",
  },
];

export default function ContactPage() {
  return (
    <div className="container-page py-14 md:py-18">
      <div className="max-w-5xl">
        <p className="text-[12px] font-medium text-muted mb-3">Contact</p>
        <h1
          className="text-4xl md:text-5xl font-semibold tracking-tight mb-5 max-w-3xl"
          style={{ color: "var(--text)", letterSpacing: "-0.03em", lineHeight: 1.08 }}
        >
          Feedback makes the tools
          <span style={{ color: "var(--text-faint)" }}> better.</span>
        </h1>
        <p className="text-[17px] leading-8 text-muted max-w-2xl mb-10">
          Tokentrix is intentionally small. If something is off, missing, or could save you time, send a note.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
          <div className="md:col-span-5 space-y-6">
            <div className="card p-6 md:p-7">
              <p className="label">Email</p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex text-[20px] md:text-[22px] font-semibold tracking-tight hover:opacity-90 transition-opacity break-all"
                style={{ color: "var(--accent-ink)", letterSpacing: "-0.02em" }}
              >
                {siteConfig.contactEmail}
              </a>
              <p className="text-[14px] leading-7 text-muted mt-4">
                Best for bug reports, tool suggestions, pricing updates, and general feedback.
              </p>
              <div className="mt-6 pt-5 border-t flex flex-wrap gap-3" style={{ borderColor: "var(--border)" }}>
                <a href={`mailto:${siteConfig.contactEmail}`} className="btn btn-primary min-h-[44px]">
                  Send email
                </a>
              </div>
            </div>

            <div className="p-5 rounded-xl border" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
              <p className="text-[13px] leading-6 text-muted">
                <strong style={{ color: "var(--text)", fontWeight: 550 }}>Privacy note:</strong> Tokentrix tools run client-side. If you report a bug, only share sample input you’re comfortable sending by email.
              </p>
            </div>
          </div>

          <div className="md:col-span-7 space-y-6">
            <div>
              <p className="section-heading">Send a message</p>
              <ContactForm />
            </div>

            <div>
              <p className="section-heading">What to include</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {topics.map((topic) => (
                  <div key={topic.title} className="card p-5">
                    <h2 className="text-[14px] font-semibold mb-2" style={{ color: "var(--text)" }}>
                      {topic.title}
                    </h2>
                    <p className="text-[13px] leading-6 text-muted">{topic.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
