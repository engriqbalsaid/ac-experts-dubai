import fs from "node:fs";
import path from "node:path";

// Serves the theme's static files (/assets/...) from site-assets/ through
// Next.js. They are deliberately NOT in public/: the host's CDN serves public/
// files directly and drops our Cache-Control headers. Served from here, every
// file gets a one-year cache. Files are pre-rendered at build time.

const ROOT = path.join(process.cwd(), "site-assets");

const TYPES: Record<string, string> = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
};

// Only what the site actually requests: images, the hashed script bundle and
// the subset icon fonts (not the theme's source CSS/JS or full font files).
function isServed(rel: string) {
  if (rel.startsWith("img/")) return true;
  if (/^js\/site\.[0-9a-f]+\.js$/.test(rel)) return true;
  if (/^fonts\/fontawesome\/fa-[a-z]+-\d+\.[0-9a-f]{8}\.woff2$/.test(rel)) return true;
  return false;
}

function listFiles(dir: string, base = ""): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const rel = base ? `${base}/${e.name}` : e.name;
    return e.isDirectory() ? listFiles(path.join(dir, e.name), rel) : [rel];
  });
}

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return listFiles(ROOT)
    .filter((rel) => isServed(rel) && TYPES[path.extname(rel).toLowerCase()])
    .map((rel) => ({ path: rel.split("/") }));
}

export async function GET(_req: Request, { params }: RouteContext<"/assets/[...path]">) {
  const rel = (await params).path.join("/");
  const type = TYPES[path.extname(rel).toLowerCase()];
  if (!type || !isServed(rel) || rel.includes("..")) return new Response("Not found", { status: 404 });

  const body = await fs.promises.readFile(path.join(ROOT, rel));
  return new Response(body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
