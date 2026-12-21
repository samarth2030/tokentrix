import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="container-page py-20 md:py-28">
      <div className="max-w-2xl">
        <p className="text-[12px] font-medium text-muted mb-3">404</p>
        <h1
          className="text-4xl md:text-5xl font-semibold tracking-tight mb-5"
          style={{ color: "var(--text)", letterSpacing: "-0.03em", lineHeight: 1.08 }}
        >
          Page not found
        </h1>
        <p className="text-[17px] leading-8 text-muted mb-8">
          The page you’re looking for doesn’t exist or may have moved. Try browsing the tool directory or head back home.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary min-h-[44px]">Go home</Link>
          <Link href="/tools" className="btn btn-secondary min-h-[44px]">Browse all tools</Link>
          <Link href="/contact" className="btn btn-ghost min-h-[44px]">Contact</Link>
        </div>
      </div>
    </div>
  );
}
