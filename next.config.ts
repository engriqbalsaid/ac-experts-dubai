import type { NextConfig } from "next";

// Theme assets (/assets/...) are served by app/assets/[...path]/route.ts with a
// one-year cache. The JS bundle and icon fonts have content hashes in their
// names; if you replace an image, give it a new file name.
const YEAR = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  // Inline the CSS (one trimmed file, ~20 KB compressed) into each page's HTML.
  // Removes the render-blocking CSS request on first visits from search.
  experimental: { inlineCss: true },
  // Addresses from the old acexpertsdubai.com site, so links and Google's old
  // entries land on the new pages instead of a 404.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/thank-you.html", destination: "/contact", permanent: true },
      { source: "/error.html", destination: "/contact", permanent: true },
      { source: "/mail.php", destination: "/contact", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: YEAR }] },
      {
        source: "/:file(icon-192.png|favicon.ico|icon.png|apple-icon.png)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
    ];
  },
};

export default nextConfig;
