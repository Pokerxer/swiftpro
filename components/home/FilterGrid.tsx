"use client";

import { useState } from "react";

export interface FilterItem {
  key: string;
  /** Filter value this item belongs to. */
  cat: string;
  /** The card, rendered on the server and passed in. */
  node: React.ReactNode;
}

/**
 * Filter chips (.chipbar/.fchip from pages.css) over a grid of server-rendered cards: the homepage
 * services, projects and articles. `filters` are [value, label] pairs; the first chip shows everything.
 */
export default function FilterGrid({
  label,
  allLabel,
  filters,
  items,
  gridClass,
}: {
  label: string;
  allLabel: string;
  filters: [string, string][];
  items: FilterItem[];
  gridClass: string;
}) {
  const [active, setActive] = useState<string>("all");
  const shown = active === "all" ? items : items.filter((i) => i.cat === active);

  return (
    <>
      <div className="chipbar" role="group" aria-label={label}>
        {[["all", allLabel] as [string, string], ...filters].map(([value, text]) => (
          <button key={value} type="button" className="fchip" aria-pressed={active === value} onClick={() => setActive(value)}>
            {text}
          </button>
        ))}
      </div>
      <div className={gridClass} key={active}>
        {shown.map((i) => (
          <div key={i.key} className="fg-item">{i.node}</div>
        ))}
      </div>
    </>
  );
}
