import type { NextConfig } from "next";

// Theme assets (/assets/...) are served by app/assets/[...path]/route.ts with a
// one-year cache. The JS bundle and icon fonts have content hashes in their
// names; if you replace an image, give it a new file name.
const YEAR = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  // CSS is not inlined: Next.js put the ~120 KB stylesheet into each page three times
  // (the <style> tag plus twice in the RSC payload), making every page ~500 KB of HTML
  // (129 KB gzipped). As a cached file it is 35 KB gzipped once, and pages are 22 KB.
  // Addresses from the old acexpertsdubai.com site, so links and Google's old
  // entries land on the new pages instead of a 404.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/thank-you.html", destination: "/contact", permanent: true },
      { source: "/error.html", destination: "/contact", permanent: true },
      { source: "/mail.php", destination: "/contact", permanent: true },
      // Old URL Google still requests; commercial cooling lives on the chiller page.
      { source: "/services/commercial-maintenance", destination: "/services/chiller-maintenance-dubai", permanent: true },
    ];
  },
  async headers() {
    return [
      // Browsers that have visited once go straight to https:// next time,
      // skipping the http -> https redirect (about 0.6 s on mobile).
      { source: "/:path*", headers: [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] },
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: YEAR }] },
      {
        source: "/:file(icon-192.png|favicon.ico|icon.png|apple-icon.png)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
    ];
  },
};

export default nextConfig;
