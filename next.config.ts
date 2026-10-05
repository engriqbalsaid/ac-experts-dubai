import type { NextConfig } from "next";

// Long-lived browser caching for static theme assets (fonts, images, scripts).
// The JS bundle has a content hash in its name. If you replace an image or
// font, give the new file a new name so returning visitors get the update.
const YEAR = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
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
