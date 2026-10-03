"use client";

import { useEffect } from "react";

// The original theme's jQuery plugins, in the order index.html loaded them.
// They must run strictly in sequence (each depends on jQuery / the previous
// plugin) and only after hydration, since slick rewrites the slider DOM.
const SCRIPTS = [
  "/assets/js/vendor/jquery-3.6.0.min.js",
  "/assets/js/slick.min.js",
  "/assets/js/bootstrap.min.js",
  "/assets/js/jquery.magnific-popup.min.js",
  "/assets/js/jquery.counterup.min.js",
  "/assets/js/jquery-ui.min.js",
  "/assets/js/imagesloaded.pkgd.min.js",
  "/assets/js/isotope.pkgd.min.js",
  "/assets/js/main.js",
];

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const el = document.createElement("script");
    el.src = src;
    el.async = false;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(el);
  });
}

let started = false;

export default function LegacyScripts() {
  useEffect(() => {
    // Guard against React Strict Mode's double effect run in development.
    if (started) return;
    started = true;
    (async () => {
      for (const src of SCRIPTS) await loadScript(src);
    })().catch((err) => console.error(err));
  }, []);

  return null;
}
