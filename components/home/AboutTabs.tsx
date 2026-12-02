"use client";

import { useState } from "react";

const TABS = [
  { id: "story", label: "Story" },
  { id: "mission", label: "Mission" },
  { id: "values", label: "Values" },
] as const;
type TabId = (typeof TABS)[number]["id"];

/** Story / Mission / Values tabs in the homepage About section. Panels are rendered on the server. */
export default function AboutTabs({ panels }: { panels: Record<TabId, React.ReactNode> }) {
  const [active, setActive] = useState<TabId>("story");
  return (
    <div className="about-tabs">
      <div className="chipbar" role="tablist" aria-label="About SwiftPro">
        {TABS.map((t) => (
          <button
            key={t.id}
            id={`about-tab-${t.id}`}
            type="button"
            role="tab"
            className="fchip"
            aria-selected={active === t.id}
            aria-controls={`about-panel-${t.id}`}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {TABS.map((t) => (
        <div
          key={t.id}
          id={`about-panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`about-tab-${t.id}`}
          hidden={active !== t.id}
          className="about-panel"
        >
          {panels[t.id]}
        </div>
      ))}
    </div>
  );
}
