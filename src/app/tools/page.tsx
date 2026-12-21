import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import { CATEGORIES, categorySlug, siteConfig, type ToolCategory } from "@/data/tools";

export const instant = false;

type ToolsPageProps = {
  searchParams?: Promise<{ category?: string | string[] }>;
};

function resolveCategory(value: string | string[] | undefined): ToolCategory | "All" {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return "All";
  const match = CATEGORIES.find((c) => categorySlug(c) === raw || c === raw);
  return match ?? "All";
}

export const metadata: Metadata = {
  title: "All tools",
  description: "Browse all Tokentrix tools by category, including AI token counters, format converters, and developer utilities.",
  alternates: { canonical: "/tools" },
  openGraph: {
    title: `All tools | ${siteConfig.name}`,
    description: "Browse all Tokentrix tools by category, including AI token counters, format converters, and developer utilities.",
    url: "/tools",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `All tools | ${siteConfig.name}`,
    description: "Browse all Tokentrix tools by category, including AI token counters, format converters, and developer utilities.",
  },
};

export default async function ToolsPage({ searchParams }: ToolsPageProps) {
  const resolved = (await searchParams) ?? {};
  const initialCategory = resolveCategory(resolved.category);
  return <HomeClient initialCategory={initialCategory} />;
}
