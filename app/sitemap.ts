import type { MetadataRoute } from "next";
import { areas, getAreaPhoto } from "@/lib/areas";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

// Real last-changed dates (from git history) instead of the build time: a date that changes on
// every deploy tells search engines nothing about which pages changed. Update the entry for a
// page when its content changes.
const SERVICES_DEFAULT = "2026-12-16";
const AREAS_DEFAULT = "2026-12-16";
const CHANGED: Record<string, string> = {
  "": "2026-12-18",
  "/services": "2026-12-11",
  "/areas": "2026-12-11",
  "/about": "2026-12-11",
  "/contact": "2026-10-05",
  "/services/central-ac-chiller-services-dubai": "2026-12-21",
  "/services/emergency-ac-repair-dubai": "2026-12-21",
  "/services/ac-gas-refill-dubai": "2026-12-21",
  "/services/ac-repair-dubai": "2026-12-21",
  "/services/ac-maintenance-dubai": "2026-12-21",
  "/services/ac-cleaning-dubai": "2026-12-21",
  "/services/chiller-maintenance-dubai": "2026-12-27",
};

const lastChanged = (path: string) =>
  new Date(CHANGED[path] ?? (path.startsWith("/areas/") ? AREAS_DEFAULT : SERVICES_DEFAULT));

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, images?: string[]): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    lastModified: lastChanged(path),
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
