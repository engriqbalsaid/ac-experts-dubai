import type { Metadata } from "next";
import { site } from "@/lib/site";

// Fallback share image for pages without a photo of their own.
const DEFAULT_IMAGE = {
  src: "/assets/img/hero/hero_bg_2_1.webp",
  alt: "AC technician repairing a split air conditioner in a Dubai home",
  width: 1600,
  height: 708,
};

type ShareImage = { src: string; alt: string; width: number; height: number };

// Per-page metadata with its own canonical URL. Open Graph is rebuilt in full
// because Next.js replaces (not merges) the layout's openGraph object.
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  image = DEFAULT_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: ShareImage;
}): Metadata {
  const ogImage = { url: image.src, alt: image.alt, width: image.width, height: image.height };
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
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.src] },
  };
}
