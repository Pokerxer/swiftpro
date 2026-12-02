"use client";

import { useSyncExternalStore } from "react";
import { ANALYTICS_ENABLED, onConsentChange, readConsent, setConsent } from "@/lib/consent";

type Snapshot = "accepted" | "declined" | "none" | "server";

const subscribe = (cb: () => void) => onConsentChange(() => cb());
const getSnapshot = (): Snapshot => readConsent() ?? "none";
// localStorage doesn't exist during server rendering.
const getServerSnapshot = (): Snapshot => "server";

const LABELS: Record<Snapshot, string> = {
  accepted: "on (you accepted)",
  declined: "off (you declined)",
  none: "off (no choice made yet)",
  server: "checking…",
};

/**
 * Lets a visitor see and change their analytics choice on /privacy-policy, so withdrawing consent is
 * as easy as giving it. Styled by .consent-controls in components/home/pages.css.
 */
export default function ConsentControls() {
  const choice = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!ANALYTICS_ENABLED) {
    return (
      <div className="consent-controls">
        <p className="consent-state">Analytics status: <b>not in use on this site</b></p>
      </div>
    );
  }

  return (
    <div className="consent-controls">
      <p className="consent-state" aria-live="polite">Analytics status: <b>{LABELS[choice]}</b></p>
      <div className="consent-actions">
        <button type="button" className="btn btn-ghost" onClick={() => setConsent("accepted")} aria-pressed={choice === "accepted"}>
          Allow analytics
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => setConsent("declined")} aria-pressed={choice === "declined"}>
          Turn analytics off
        </button>
      </div>
    </div>
  );
}
