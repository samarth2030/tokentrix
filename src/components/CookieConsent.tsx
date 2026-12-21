"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "tokentrix-consent";

type ConsentValue = "accepted" | "declined";

function readConsent(): ConsentValue | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "accepted" || stored === "declined" ? stored : null;
  } catch {
    return null;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("tokentrix-consent-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("tokentrix-consent-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): ConsentValue | "unset" {
  return readConsent() ?? "unset";
}

function getServerSnapshot(): ConsentValue | "unset" {
  return "accepted"; // hide during SSR to avoid flash; real value resolved on client
}

export function CookieConsent() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [dismissed, setDismissed] = useState(false);

  const visible = consent === "unset" && !dismissed;
  if (!visible) return null;

  const setConsent = (value: ConsentValue) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage errors; still hide the banner for this session.
    }
    // Notify other components (e.g., GoogleAnalytics) in the same tab.
    window.dispatchEvent(new Event("tokentrix-consent-change"));
    setDismissed(true);
  };

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[60] px-4 pb-4 sm:px-6"
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
    >
      <div className="mx-auto max-w-4xl card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 shadow-lg">
        <p className="text-[13px] leading-6 text-muted flex-1">
          We use essential storage to remember your choice, and optional analytics/advertising cookies only if you accept.{" "}
          <Link href="/cookie-policy" className="underline hover:text-[var(--text)]">Cookie policy</Link>
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button type="button" className="btn btn-secondary min-h-[44px]" onClick={() => setConsent("declined")}>
            Decline
          </button>
          <button type="button" className="btn btn-primary min-h-[44px]" onClick={() => setConsent("accepted")}>
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
