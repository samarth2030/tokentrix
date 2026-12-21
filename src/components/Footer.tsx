import Link from "next/link";
import { CATEGORIES, tools, categorySlug } from "@/data/tools";

export function Footer() {
  return (
    <footer className="border-t mt-20" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
      <div className="container-page py-12 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="font-medium" style={{ color: "var(--text)" }}>Tokentrix</span>
            </div>
            <p className="text-[14px] leading-7 text-muted max-w-sm">
              Client-side AI and developer utilities. Your inputs stay in your browser.
            </p>
            <div className="mt-5 flex items-center gap-4 text-[12px] text-faint">
              <span>{tools.length} tools · {CATEGORIES.length} categories</span>
            </div>
          </div>
          <div className="md:col-span-3">
            <p className="text-[12px] font-medium text-muted mb-3">Categories</p>
            <ul className="space-y-2.5">
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <Link
                    href={`/tools?category=${encodeURIComponent(categorySlug(c))}`}
                    className="text-[13px] text-muted hover:text-[var(--text)] transition-colors"
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="text-[12px] font-medium text-muted mb-3">Project</p>
            <ul className="space-y-2.5">
              <li><Link href="/about" className="text-[13px] text-muted hover:text-[var(--text)] transition-colors">About</Link></li>
              <li><Link href="/contact" className="text-[13px] text-muted hover:text-[var(--text)] transition-colors">Contact</Link></li>
              <li><Link href="/tools" className="text-[13px] text-muted hover:text-[var(--text)] transition-colors">All tools</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="text-[12px] font-medium text-muted mb-3">Legal</p>
            <ul className="space-y-2.5">
              <li><Link href="/privacy-policy" className="text-[13px] text-muted hover:text-[var(--text)] transition-colors">Privacy policy</Link></li>
              <li><Link href="/terms" className="text-[13px] text-muted hover:text-[var(--text)] transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link href="/cookie-policy" className="text-[13px] text-muted hover:text-[var(--text)] transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" style={{ borderColor: "var(--border)" }}>
          <p className="text-[12px] text-faint">© 2026 Tokentrix. All rights reserved.</p>
          <p className="text-[12px] text-faint">Built for developers. No data leaves your browser.</p>
        </div>
      </div>
    </footer>
  );
}
