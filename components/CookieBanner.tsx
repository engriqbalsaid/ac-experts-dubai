"use client";

import { useSyncExternalStore } from "react";
import { recordChoice, storedChoice } from "@/lib/consent";

// Shows once, until the visitor accepts or declines. The server snapshot is
// "decided", so nothing is rendered until the page has hydrated.
const listeners = new Set<() => void>();
let decidedThisPageView = false;

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

const hasDecided = () => decidedThisPageView || storedChoice() !== null;

export default function CookieBanner() {
  const decided = useSyncExternalStore(subscribe, hasDecided, () => true);
  if (decided) return null;

  function choose(choice: "accepted" | "declined") {
    decidedThisPageView = true;
    recordChoice(choice);
    listeners.forEach((listener) => listener());
  }

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookies on this website">
      <p className="cookie-banner__title">Cookies on this website</p>
      <p className="cookie-banner__text">
        We use cookies to understand how visitors use this website and to measure our advertising. You can accept or
        decline them. <a href="/privacy-policy">Privacy Policy</a>
      </p>
      <div className="cookie-banner__actions">
        <button type="button" className="cookie-banner__btn cookie-banner__btn--accept" onClick={() => choose("accepted")}>
          Accept
        </button>
        <button type="button" className="cookie-banner__btn" onClick={() => choose("declined")}>
          Decline
        </button>
      </div>
    </div>
  );
}
