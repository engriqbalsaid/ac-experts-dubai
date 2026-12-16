import overrides from "./seo-overrides.json";

// Approved SEO title / meta description changes from the Top Tier SEO dashboard.
// seo-overrides.json is keyed by the page's public path ("/", "/services/ac-repair-dubai", "/areas/jvc").
// The dashboard edits that file only through pull requests; `npm run seo:check` validates it.
// pageMetadata() (lib/seo.ts) applies an entry on top of the page's own title and description, so it reaches the
// <title>, the meta description, Open Graph and the Twitter card.

export interface SeoOverride {
  title?: string;
  description?: string;
  // Change request id in the SEO dashboard, for the audit trail.
  ref?: string;
}

const table = overrides as Record<string, SeoOverride>;

/** The decoded path without a trailing slash or query, as used for the keys. */
export function overrideKey(path: string): string {
  let p = path.replace(/[?#].*$/, "");
  try {
    p = decodeURI(p);
  } catch {
    // keep as is
  }
  return p.length > 1 ? p.replace(/\/+$/, "") : p || "/";
}

export function seoOverride(path: string): SeoOverride | undefined {
  return table[overrideKey(path)];
}
