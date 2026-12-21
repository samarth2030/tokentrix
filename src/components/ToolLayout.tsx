import Link from "next/link";
import { getRelatedTools, type ToolDef } from "@/data/tools";

interface ToolLayoutProps {
  tool: ToolDef;
  children: React.ReactNode;
}

export function ToolLayout({ tool, children }: ToolLayoutProps) {
  const related = getRelatedTools(tool.slug, 3);
  const categoryAnchor = `/#cat-${tool.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div className="container-page py-10 md:py-14">
      <nav className="flex flex-wrap items-center gap-2 text-[12px] text-muted mb-8" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[var(--text)] transition-colors">Home</Link>
        <span style={{ color: "var(--text-faint)" }} aria-hidden="true">/</span>
        <a href={categoryAnchor} className="hover:text-[var(--text)] transition-colors">{tool.category}</a>
        <span style={{ color: "var(--text-faint)" }} aria-hidden="true">/</span>
        <span style={{ color: "var(--text)" }} className="truncate">{tool.title}</span>
      </nav>

      <div className="max-w-[1120px]">
        <div className="mb-8 max-w-3xl">
          <h1
            className="text-3xl md:text-[42px] font-semibold tracking-tight mt-3 mb-4"
            style={{ color: "var(--text)", letterSpacing: "-0.03em", lineHeight: 1.1, textWrap: "balance" }}
          >
            {tool.title}
          </h1>
          <p className="text-[16px] md:text-[17px] leading-8 text-muted max-w-2xl" style={{ textWrap: "pretty" }}>
            {tool.shortDescription}
          </p>
        </div>

        {/* AdSense placeholder - top of tool
        <div className="ad-placeholder my-6" aria-hidden="true">
          Ad slot: tool-top
        </div>
        */}

        <div className="card p-5 md:p-7 lg:p-8">
          {children}
        </div>

        {/* AdSense placeholder - below tool
        <div className="ad-placeholder my-6" aria-hidden="true">
          Ad slot: tool-bottom
        </div>
        */}

        <section className="mt-14 md:mt-16" aria-labelledby="faq-heading">
          <div className="mb-6">
            <p className="section-heading">FAQ</p>
            <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight" style={{ color: "var(--text)", letterSpacing: "-0.02em" }}>
              Frequently asked questions
            </h2>
          </div>
          <div className="space-y-3">
            {tool.faqs.map((faq, i) => (
              <details
                key={i}
                className="group rounded-[14px] border"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
              >
                <summary className="cursor-pointer list-none px-5 py-4 flex items-center justify-between gap-4 text-[14px] font-medium" style={{ color: "var(--text)" }}>
                  <span style={{ textWrap: "pretty" }}>{faq.question}</span>
                  <svg className="shrink-0 transition-transform duration-200 group-open:rotate-180" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ color: "var(--text-faint)" }} aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </summary>
                <div className="px-5 pb-5 text-[14px] leading-7 text-muted border-t" style={{ borderColor: "var(--border)", paddingTop: "14px" }}>
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-14 md:mt-16" aria-labelledby="related-heading">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="section-heading">More tools</p>
              <h2 id="related-heading" className="text-2xl font-semibold tracking-tight" style={{ color: "var(--text)", letterSpacing: "-0.02em" }}>
                Related tools
              </h2>
            </div>
            <Link href="/#tools" className="text-[13px] text-muted hover:text-[var(--text)] transition-colors hidden sm:inline-flex">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link key={r.slug} href={`/tools/${r.slug}`} className="tool-card !min-h-0">
                <h3>{r.title}</h3>
                <p className="line-clamp-2">{r.shortDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

