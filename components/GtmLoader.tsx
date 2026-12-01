"use client";

import { useEffect } from "react";
import { setDefaultConsent } from "@/lib/consent";

// Loads Google Tag Manager on the visitor's first interaction (scroll, tap,
// click, key press, mouse movement). GTM + the Google Ads tag are the largest
// script on the page; keeping them off page load improves PageSpeed. Calls,
// WhatsApp clicks and form submissions all involve an interaction, so
// conversions are still tracked. Visitors who never interact aren't counted.

const EVENTS = ["scroll", "pointerdown", "pointermove", "keydown", "touchstart", "wheel"] as const;
let loaded = false;

export default function GtmLoader({ id }: { id: string }) {
  useEffect(() => {
    // Consent Mode default (granted unless the visitor declined in the cookie
    // banner), queued ahead of gtm.js so no tag fires before it is set.
    setDefaultConsent();

    const load = () => {
      if (loaded) return;
      loaded = true;
      EVENTS.forEach((e) => window.removeEventListener(e, load));
      const w = window as unknown as { dataLayer: unknown[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
      document.head.appendChild(s);
    };

    EVENTS.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
    return () => EVENTS.forEach((e) => window.removeEventListener(e, load));
  }, [id]);

  return null;
}
