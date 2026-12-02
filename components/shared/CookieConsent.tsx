"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ANALYTICS_ENABLED, onConsentChange, readConsent, setConsent } from "@/lib/consent";

/**
 * Asks for consent to analytics cookies (NDPA 2023 / GAID 2025): nothing optional runs until the
 * visitor chooses, and Accept and Decline carry equal weight. Only shown when Google Analytics is
 * configured (NEXT_PUBLIC_GA_ID), since that is the only optional tracking on the site.
 * The choice can be changed later on /privacy-policy (#cookies).
 */
export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!ANALYTICS_ENABLED) return;
    const timer = readConsent() ? undefined : window.setTimeout(() => setIsVisible(true), 1200);
    const off = onConsentChange((choice) => setIsVisible(choice === null));
    return () => {
      window.clearTimeout(timer);
      off();
    };
  }, []);

  const choose = (choice: "accepted" | "declined") => {
    setConsent(choice);
    setIsVisible(false);
  };

  const buttonClass =
    "flex-1 min-h-[44px] px-4 rounded-xl border border-[rgba(120,190,255,0.35)] bg-white/5 text-[#E6F1FF] text-sm font-semibold transition-colors hover:border-[#14C3EE] hover:bg-[#14C3EE]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14C3EE]";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-labelledby="consent-title"
          aria-describedby="consent-text"
          initial={reduceMotion ? { opacity: 0, x: "-50%" } : { opacity: 0, y: 60, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={reduceMotion ? { opacity: 0, x: "-50%" } : { opacity: 0, y: 60, x: "-50%" }}
          transition={reduceMotion ? { duration: 0.15 } : { type: "spring", damping: 26, stiffness: 300 }}
          className="fixed bottom-3 left-1/2 z-[60] w-[calc(100%-24px)] max-w-lg"
        >
          <div className="rounded-2xl border border-[rgba(120,190,255,0.22)] bg-[#0A1430]/95 p-4 text-[#E6F1FF] shadow-[0_20px_60px_-20px_rgba(20,195,238,0.45)] backdrop-blur-md sm:p-5">
            <p id="consent-title" className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#14C3EE]">
              <span className="text-[#7C5CFF]">{"// "}</span>Analytics cookies
            </p>
            <p id="consent-text" className="mt-2 text-sm leading-relaxed text-[#C4D3EC]">
              May we use Google Analytics cookies to count visits and see which pages are useful? They stay
              off unless you accept, and you can change your mind at any time. See our{" "}
              <Link href="/privacy-policy#cookies" className="font-semibold text-[#14C3EE] underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="mt-4 flex gap-3">
              <button type="button" onClick={() => choose("accepted")} className={buttonClass}>
                Accept
              </button>
              <button type="button" onClick={() => choose("declined")} className={buttonClass}>
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
