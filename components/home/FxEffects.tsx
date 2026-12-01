"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Page-wide motion for the .fx pages (home, services), attached once so the sections themselves can stay
 * server components:
 *  - .reveal elements fade up when scrolled into view
 *  - .count numbers count up from 0 to their data-to value
 *  - .case / .tilt cards tilt in 3D and track a spotlight under the mouse
 * Everything is skipped under prefers-reduced-motion.
 */
export default function FxEffects() {
  // Re-attach after client-side navigation between .fx pages (e.g. one service to another).
  const pathname = usePathname();
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.querySelector(".fx");
    if (!root) return;

    const reveals = root.querySelectorAll<HTMLElement>(".reveal");
    if (reduce) {
      reveals.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
          e.target.querySelectorAll<HTMLElement>(".count").forEach((c) => {
            const to = Number(c.dataset.to) || 0;
            const t0 = performance.now();
            const step = (now: number) => {
              const k = Math.min((now - t0) / 1600, 1);
              c.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
              if (k < 1) requestAnimationFrame(step);
            };
            c.textContent = "0";
            requestAnimationFrame(step);
          });
        }),
      { threshold: 0.15 }
    );
    reveals.forEach((el) => io.observe(el));

    const cleanups: (() => void)[] = [];
    if (matchMedia("(hover: hover)").matches) {
      root.querySelectorAll<HTMLElement>(".case, .tilt").forEach((c) => {
        const move = (e: PointerEvent) => {
          const r = c.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          c.style.transform = `rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg)`;
          c.style.setProperty("--mx", `${x * 100}%`);
          c.style.setProperty("--my", `${y * 100}%`);
        };
        const leave = () => { c.style.transform = ""; };
        c.addEventListener("pointermove", move);
        c.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          c.removeEventListener("pointermove", move);
          c.removeEventListener("pointerleave", leave);
        });
      });
    }

    return () => {
      io.disconnect();
      cleanups.forEach((f) => f());
    };
  }, [pathname]);

  return null;
}
