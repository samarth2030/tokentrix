"use client";

import { useEffect } from "react";

const STORAGE_KEY = "tokentrix-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function GoogleAnalytics() {
  useEffect(() => {
    const gaId = process.env.NEXT_PUBLIC_GA_ID;
    if (!gaId) return;

    let loaded = false;

    const load = () => {
      if (loaded) return;
      try {
        if (window.localStorage.getItem(STORAGE_KEY) !== "accepted") return;
      } catch {
        return;
      }
      if (document.querySelector(`script[data-ga-id="${gaId}"]`)) {
        loaded = true;
        return;
      }

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      script.dataset.gaId = gaId;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      const gtag: (...args: unknown[]) => void = (...args) => {
        window.dataLayer?.push(args);
      };
      window.gtag = gtag;
      gtag("js", new Date());
      gtag("config", gaId, { anonymize_ip: true });
      loaded = true;
    };

    load();
    const onConsent = () => load();
    window.addEventListener("tokentrix-consent-change", onConsent);
    window.addEventListener("storage", onConsent);
    return () => {
      window.removeEventListener("tokentrix-consent-change", onConsent);
      window.removeEventListener("storage", onConsent);
    };
  }, []);

  return null;
}
