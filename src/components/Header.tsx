"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { tools, CATEGORIES, categorySlug } from "@/data/tools";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const blurTimer = useRef<number | null>(null);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (searchOpen) setSearchOpen(false);
    if (query) setQuery("");
    if (activeIndex !== -1) setActiveIndex(-1);
  }

  const results = query.trim()
    ? tools
        .filter((t) => {
          const q = query.toLowerCase();
          return (
            t.title.toLowerCase().includes(q) ||
            t.shortDescription.toLowerCase().includes(q) ||
            t.keywords.some((k) => k.toLowerCase().includes(q))
          );
        })
        .slice(0, 7)
    : [];

  const closeDropdown = () => {
    setSearchOpen(false);
    setActiveIndex(-1);
  };

  const openDropdown = () => {
    setSearchOpen(true);
  };

  const navigateTo = (slug: string) => {
    closeDropdown();
    setQuery("");
    router.push(`/tools/${slug}`);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!searchOpen || results.length === 0) {
      if (e.key === "Escape") closeDropdown();
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i < results.length - 1 ? i + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i > 0 ? i - 1 : results.length - 1));
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && activeIndex < results.length) {
        e.preventDefault();
        navigateTo(results[activeIndex].slug);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeDropdown();
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b" style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
      <div className="container-page h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-7 min-w-0">
          <Link href="/" className="flex items-center gap-2.5 text-[15px] font-medium shrink-0" style={{ color: "var(--text)" }} aria-label="Tokentrix home">
            <span style={{ letterSpacing: "-0.01em" }}>Tokentrix</span>
          </Link>
          <Link href="/tools" className="md:hidden text-[13px] text-muted hover:text-[var(--text)] shrink-0">Tools</Link>
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            <Link href="/tools" className="btn btn-ghost text-[13px]">All tools</Link>
            <div className="relative group">
              <button className="btn btn-ghost text-[13px] flex items-center gap-1.5" aria-haspopup="true" aria-label="Browse categories">
                Categories
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div className="absolute left-0 top-full pt-2 hidden group-hover:block group-focus-within:block">
                <div className="card p-1.5 min-w-[220px]">
                  {CATEGORIES.map((c) => (
                    <Link
                      key={c}
                      href={`/tools?category=${encodeURIComponent(categorySlug(c))}`}
                      className="block px-3 py-2 rounded-md text-[13px] hover:bg-[var(--bg-subtle)] transition-colors"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {c}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>
        </div>

        <div className="flex items-center gap-2 min-w-0 flex-1 justify-end">
          <div className="relative w-full max-w-[360px] min-w-0">
            <div
              className="flex items-center gap-2 px-3 h-9 rounded-md border min-w-0"
              style={{ borderColor: "var(--border)", background: "var(--surface)" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ color: "var(--text-faint)" }} aria-hidden="true" className="shrink-0"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                  setActiveIndex(-1);
                }}
                onFocus={() => {
                  if (blurTimer.current) window.clearTimeout(blurTimer.current);
                  openDropdown();
                }}
                onBlur={() => {
                  blurTimer.current = window.setTimeout(() => closeDropdown(), 120);
                }}
                onKeyDown={onKeyDown}
                placeholder="Search tools"
                className="bg-transparent outline-none text-[13px] w-full min-w-0"
                style={{ color: "var(--text)" }}
                aria-label="Search tools"
                aria-expanded={searchOpen && !!query.trim()}
                aria-controls="header-search-results"
                aria-autocomplete="list"
                role="combobox"
              />
            </div>
            {searchOpen && query.trim() && (
              <div id="header-search-results" role="listbox" className="absolute top-full right-0 mt-2 w-[min(360px,calc(100vw-2rem))] card p-1.5 max-h-[70vh] overflow-auto">
                {results.length === 0 ? (
                  <p className="px-3 py-3 text-[13px] text-muted" role="status">No tools found.</p>
                ) : (
                  results.map((t, index) => (
                    <Link
                      key={t.slug}
                      href={`/tools/${t.slug}`}
                      role="option"
                      aria-selected={index === activeIndex}
                      onMouseDown={(e) => {
                        // Prevent input blur from closing the dropdown before navigation/click.
                        e.preventDefault();
                      }}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery("");
                        setActiveIndex(-1);
                      }}
                      onMouseEnter={() => setActiveIndex(index)}
                      className="block px-3 py-2.5 rounded-md transition-colors"
                      style={{
                        background: index === activeIndex ? "var(--bg-subtle)" : "transparent",
                      }}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-[13px] font-medium" style={{ color: "var(--text)" }}>{t.title}</p>
                        <span className="text-[11px] text-faint shrink-0">{t.category}</span>
                      </div>
                      <p className="text-[12px] text-muted mt-0.5 line-clamp-1">{t.shortDescription}</p>
                    </Link>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
