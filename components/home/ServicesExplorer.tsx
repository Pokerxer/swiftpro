"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { Service } from "@/types";
import Chevron from "./Chevron";
import ServiceArt, { artFor } from "./ServiceArt";

// Services are grouped by what the client needs, not by internal category.
const GROUPS = [
  { id: "build", label: "Build" },
  { id: "protect", label: "Protect" },
  { id: "run", label: "Run" },
  { id: "advise", label: "Advise" },
] as const;
type GroupId = (typeof GROUPS)[number]["id"];

export function groupOf(s: Service): GroupId {
  const slug = s.slug.toLowerCase();
  if (slug.includes("consult") || slug.includes("strategy")) return "advise";
  if (s.category === "security") return "protect";
  if (s.category === "development") return "build";
  return "run";
}

export default function ServicesExplorer({ services }: { services: Service[] }) {
  const ordered = GROUPS.flatMap((g) =>
    services.filter((s) => groupOf(s) === g.id).map((s) => ({ ...s, group: g }))
  );
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  if (ordered.length === 0) return null;
  const current = ordered[Math.min(active, ordered.length - 1)];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (i + d + ordered.length) % ordered.length;
    setActive(n);
    tabRefs.current[n]?.focus();
  };

  return (
    <div className="explorer reveal" style={{ "--d": 1 } as React.CSSProperties}>
      <div className="tabs" role="tablist" aria-label="Services">
        {ordered.map((s, i) => (
          <div key={s.id || s.slug} style={{ display: "contents" }}>
            {(i === 0 || ordered[i - 1].group.id !== s.group.id) && (
              <p className="group-label">{s.group.label}</p>
            )}
            <button
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              className="tab"
              role="tab"
              id={`fx-tab-${i}`}
              aria-selected={i === active}
              aria-controls="fx-service-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {s.title}
              <Chevron />
            </button>
          </div>
        ))}
      </div>

      {/* key remounts the panel so its stagger animation replays on every switch */}
      <div className="panel" role="tabpanel" id="fx-service-panel" aria-labelledby={`fx-tab-${active}`} key={current.slug}>
        <div className="panel-top">
          <div>
            <p className="hud">{current.group.label}</p>
            <h3>{current.title}</h3>
            <p className="sum">{current.shortDescription}</p>
          </div>
          <ServiceArt kind={artFor(current)} />
        </div>
        <div className="cols">
          {current.features?.length > 0 && (
            <div>
              <h4>What&apos;s included</h4>
              <ul className="feat">
                {current.features.map((f, i) => (
                  <li key={f} style={{ "--i": i } as React.CSSProperties}>{f}</li>
                ))}
              </ul>
            </div>
          )}
          {current.processSteps?.length > 0 && (
            <div>
              <h4>How it runs</h4>
              <ol className="steps">
                {current.processSteps.map((p, i) => (
                  <li key={p.title} style={{ "--i": i } as React.CSSProperties}>
                    <b>{p.title}</b>
                    {p.description}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
        <Link className="more" href={`/services/${current.slug}`}>
          See {current.title.toLowerCase()} <Chevron />
        </Link>
      </div>
    </div>
  );
}
