"use client";

import { useEffect } from "react";

// Loads Google Tag Manager on the visitor's first interaction (scroll, tap,
// click, key press) or 6 s after the page has loaded, whichever comes first.
// GTM + the Google Ads tag are the largest script on the page; keeping them
// off the critical path improves mobile PageSpeed. Calls, WhatsApp clicks and
// form submissions all involve an interaction, so conversions are still tracked.

const EVENTS = ["scroll", "pointerdown", "keydown", "touchstart"] as const;
let loaded = false;

export default function GtmLoader({ id }: { id: string }) {
  useEffect(() => {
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
    const startTimer = () => window.setTimeout(load, 6000);
    if (document.readyState === "complete") startTimer();
    else window.addEventListener("load", startTimer, { once: true });
  }, [id]);

  return null;
}
