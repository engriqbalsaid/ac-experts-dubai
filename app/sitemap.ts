import type { MetadataRoute } from "next";
import { areas, getAreaPhoto } from "@/lib/areas";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, priority: number, images?: string[]): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
    ...(images && { images: images.map((src) => `${site.url}${src}`) }),
  });

  return [
    page("", 1, ["/assets/img/hero/hero_bg_2_1.webp", "/assets/img/normal/about_2_1.webp"]),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9, [s.image.src])),
    page("/areas", 0.8),
    ...areas.map((a) => {
      const photo = getAreaPhoto(a);
      return page(`/areas/${a.slug}`, 0.8, photo ? [photo.image.src] : undefined);
    }),
    page("/about", 0.7),
    page("/contact", 0.7),
  ];
}
