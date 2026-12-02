/**
 * Analytics consent, stored in the visitor's browser only (localStorage).
 *
 * - "accepted": Google Analytics may load (components/shared/Analytics.tsx).
 * - "declined" or nothing stored: Google Analytics must not load.
 *
 * Every change is broadcast as a window event so the banner, the analytics loader and the
 * controls on /privacy-policy stay in sync without a page reload.
 */
export const CONSENT_KEY = "cookie_consent";
export const CONSENT_EVENT = "swiftpro:consent-change";

export type ConsentChoice = "accepted" | "declined";

/** True when a Google Analytics ID is configured, i.e. there is something to ask consent for. */
export const ANALYTICS_ENABLED = Boolean(process.env.NEXT_PUBLIC_GA_ID);

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

function broadcast(choice: ConsentChoice | null) {
  window.dispatchEvent(new CustomEvent<ConsentChoice | null>(CONSENT_EVENT, { detail: choice }));
}

export function setConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Storage blocked (private mode): the choice still applies to this page view.
  }
  broadcast(choice);
}

/** Forget the choice; the banner asks again. */
export function resetConsent() {
  try {
    window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // ignore
  }
  broadcast(null);
}

export function onConsentChange(handler: (choice: ConsentChoice | null) => void): () => void {
  const listener = (e: Event) => handler((e as CustomEvent<ConsentChoice | null>).detail);
  window.addEventListener(CONSENT_EVENT, listener);
  return () => window.removeEventListener(CONSENT_EVENT, listener);
}
