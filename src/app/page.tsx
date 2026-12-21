import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import { siteConfig } from "@/data/tools";

export const metadata: Metadata = {
  title: "Tokentrix — Free AI & Developer Utilities",
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tokentrix — Free AI & Developer Utilities",
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tokentrix — Free AI & Developer Utilities",
    description: siteConfig.description,
  },
};

export default function Home() {
  return <HomeClient />;
}

