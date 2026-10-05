"use client";

import { useEffect } from "react";
import manifest from "@/lib/asset-manifest.json";

// Loads the theme's jQuery bundle (jQuery, slick, bootstrap, main.js — built
// by scripts/build-assets.mjs) once the page has finished loading and the
// browser is idle, so it never competes with the first paint. Sliders are
// pre-styled in CSS to look the same before the script runs (no layout shift).

let started = false;

function load() {
  const el = document.createElement("script");
  el.src = manifest.js;
  el.async = true;
  document.body.appendChild(el);
}

export default function LegacyScripts() {
  useEffect(() => {
    // Guard against React Strict Mode's double effect run in development.
    if (started) return;
    started = true;

    const whenIdle = () => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(load, { timeout: 1500 });
      else setTimeout(load, 200);
    };

    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
  }, []);

  return null;
}
