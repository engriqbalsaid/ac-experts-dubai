import type { Metadata } from "next";
import { site } from "@/lib/site";

// Per-page metadata with its own canonical URL. Open Graph is rebuilt in full
// because Next.js replaces (not merges) the layout's openGraph object.
export function pageMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_AE",
      siteName: site.name,
      url: path,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
