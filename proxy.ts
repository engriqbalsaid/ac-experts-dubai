import { NextResponse, type NextRequest } from "next/server";
import { site } from "@/lib/site";

// Keeps Google on the one real domain:
// - www.acexpertsdubai.com and acexpertdubai.com (no "s") 301-redirect
//   to https://acexpertsdubai.com (same path).
// - Any other host (e.g. the Hostinger *.hostingersite.com preview address,
//   localhost) is served with "noindex" so it never appears in search.
//   Every page's canonical tag also points at the real domain.

const CANONICAL = new URL(site.url);
const REDIRECT_HOSTS = new Set([
  `www.${CANONICAL.hostname}`,
  "acexpertdubai.com",
  "www.acexpertdubai.com",
]);

// Agents that ask for Markdown (Accept: text/markdown) get the Markdown homepage
// instead of HTML; browsers never send text/markdown, so they are unaffected.
function wantsMarkdown(request: NextRequest): boolean {
  const accept = request.headers.get("accept") ?? "";
  return accept.split(",").some((part) => {
    const [type, ...params] = part.trim().toLowerCase().split(";");
    if (type.trim() !== "text/markdown") return false;
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    return !q || Number(q.slice(2)) > 0;
  });
}

// RFC 8288 Link header advertising the machine-readable versions of the site.
const HOME_LINKS = [
  `</index.md>; rel="alternate"; type="text/markdown"`,
  `</llms.txt>; rel="describedby"; type="text/plain"`,
  `</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"`,
  `</sitemap.xml>; rel="sitemap"; type="application/xml"`,
].join(", ");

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

  let response: NextResponse;
  if (request.nextUrl.pathname === "/") {
    response = wantsMarkdown(request)
      ? NextResponse.rewrite(new URL("/api/markdown", request.url))
      : NextResponse.next();
    response.headers.set("Link", HOME_LINKS);
    response.headers.set("Vary", "Accept");
  } else {
    response = NextResponse.next();
  }
  if (host !== CANONICAL.hostname) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  // Skip Next.js build assets; everything else (pages, robots, sitemap) goes through.
  matcher: "/((?!_next/static|_next/image).*)",
};
