"use client";

import { useEffect } from "react";
import { onConsentChange, readConsent } from "@/lib/consent";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;
const SCRIPT_ID = "ga-gtag";

/** Inject gtag.js. Safe to call more than once. */
function startAnalytics(id: string) {
  const flags = window as unknown as Record<string, unknown>;
  flags[`ga-disable-${id}`] = false;
  if (document.getElementById(SCRIPT_ID)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js only understands the `arguments` object, not a plain array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);

  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  script.async = true;
  document.head.appendChild(script);
}

/** Stop sending data and remove the Google Analytics cookies (_ga, _ga_<id>). */
function stopAnalytics(id: string) {
  const flags = window as unknown as Record<string, unknown>;
  flags[`ga-disable-${id}`] = true;

  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((n) => n === "_ga" || n.startsWith("_ga_") || n === "_gid");
  const parts = window.location.hostname.split(".");
  // GA sets its cookies on the widest domain it can, so try every parent domain.
  const domains = parts.map((_, i) => parts.slice(i).join(".")).filter((d) => d.includes("."));
  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/; domain=.${d}`;
  }
}

/**
 * Google Analytics, loaded ONLY after the visitor accepts in the cookie banner
 * (localStorage.cookie_consent === "accepted"). Nothing is requested from Google before that.
 */
export default function Analytics() {
  useEffect(() => {
    const id = GA_MEASUREMENT_ID;
    if (!id) return;
    if (readConsent() === "accepted") startAnalytics(id);
    return onConsentChange((choice) => {
      if (choice === "accepted") startAnalytics(id);
      else stopAnalytics(id);
    });
  }, []);

  return null;
}
