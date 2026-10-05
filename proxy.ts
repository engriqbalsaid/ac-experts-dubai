import { NextResponse, type NextRequest } from "next/server";
import { site } from "@/lib/site";

// Keeps Google on the one real domain:
// - www.acexpertdubai.com and the old acexpertsdubai.com domain 301-redirect
//   to https://acexpertdubai.com (same path).
// - Any other host (e.g. the Hostinger *.hostingersite.com preview address,
//   localhost) is served with "noindex" so it never appears in search.
//   Every page's canonical tag also points at the real domain.

const CANONICAL = new URL(site.url);
const REDIRECT_HOSTS = new Set([
  `www.${CANONICAL.hostname}`,
  "acexpertsdubai.com",
  "www.acexpertsdubai.com",
]);

export function proxy(request: NextRequest) {
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "")
    .split(",")[0]
    .trim()
    .replace(/:\d+$/, "")
    .toLowerCase();

  if (REDIRECT_HOSTS.has(host)) {
    const target = new URL(request.nextUrl.pathname + request.nextUrl.search, CANONICAL);
    return NextResponse.redirect(target, 301);
  }

  const response = NextResponse.next();
  if (host !== CANONICAL.hostname) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  // Skip Next.js build assets; everything else (pages, robots, sitemap) goes through.
  matcher: "/((?!_next/static|_next/image).*)",
};
