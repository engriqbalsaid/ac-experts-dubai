import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import CookieBanner from "@/components/CookieBanner";
import GtmLoader from "@/components/GtmLoader";
import WebMcp from "@/components/WebMcp";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { contactInfo } from "@/lib/agent-content";
import { BusinessJsonLd } from "@/components/JsonLd";
import LegacyScripts from "@/components/LegacyScripts";
import PopupForm from "@/components/PopupForm";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { site } from "@/lib/site";
import "./globals.css";
// Theme CSS (bundled and trimmed by scripts/build-assets.mjs), then site styles.
import "./styles/site.css";
import "./styles/custom.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: [
    "ac repair dubai",
    "ac services in dubai",
    "ac maintenance dubai",
    "ac service dubai",
    "ac repair company in dubai",
    "air conditioner repair and maintenance",
    "hvac company in dubai",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.operator.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  formatDetection: { telephone: true, email: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

const GTM_ID = "GTM-NXRWWHPJ";

// Lato is self-hosted by next/font (no request to Google at runtime). The
// theme reads it through --title-font / --body-font in custom.css.
const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AE" className={`no-js ${lato.variable}`}>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <BusinessJsonLd />
        <WebMcp
          services={services.map((s) => ({ slug: s.slug, name: s.h1 }))}
          areas={areas.map((a) => ({ slug: a.slug, name: a.name }))}
          contact={contactInfo()}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <PopupForm />
        <CookieBanner />
        <LegacyScripts />
        <GtmLoader id={GTM_ID} />
      </body>
    </html>
  );
}
