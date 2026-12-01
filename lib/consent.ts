// Cookie consent for the Google tags (Tag Manager, Analytics, Ads).
//
// Notice-style banner: the tags keep working by default. A visitor who clicks
// "Decline" has ad and analytics storage switched off, and the choice is kept
// in localStorage so it also applies from the start of every later page.

export const CONSENT_STORAGE_KEY = "acx_cookie_consent";

type ConsentState = "granted" | "denied";
type DataLayerWindow = Window & { dataLayer?: unknown[] };

// Google Tag Manager only understands consent commands pushed as an
// `arguments` object, which is why this is a function declaration.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._commands: unknown[]) {
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  w.dataLayer.push(arguments);
}

function consentSettings(state: ConsentState) {
  return { ad_storage: state, analytics_storage: state, ad_user_data: state, ad_personalization: state };
}

export function storedChoice(): "accepted" | "declined" | null {
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

// Call once, before Google Tag Manager loads.
export function setDefaultConsent() {
  gtag("consent", "default", consentSettings(storedChoice() === "declined" ? "denied" : "granted"));
}

export function recordChoice(choice: "accepted" | "declined") {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Storage blocked: the choice still applies to this page view.
  }
  gtag("consent", "update", consentSettings(choice === "accepted" ? "granted" : "denied"));
}
