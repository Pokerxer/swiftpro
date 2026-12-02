"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { Project } from "@/types";
import type { AppDispatch, RootState } from "@/store";
import { setFilter } from "@/store/slices/portfolioSlice";
import { ProjectCard } from "@/components/home/Sections";

// Filterable project grid. The active filter lives in the Redux portfolio slice.
export default function PortfolioContent({ projects }: { projects: Project[] }) {
  const dispatch = useDispatch<AppDispatch>();
  const active = useSelector((s: RootState) => s.portfolio.activeFilter);

  // Only offer categories that actually have projects.
  const categories: string[] = Array.from(new Set(projects.map((p) => p.category))).filter(Boolean);
  const current = active === "all" || categories.includes(active) ? active : "all";
  const shown = current === "all" ? projects : projects.filter((p) => p.category === current);

  // Start from "All" each time the page is opened.
  useEffect(() => {
    dispatch(setFilter("all"));
  }, [dispatch]);

  return (
    <>
      <div className="chipbar" role="group" aria-label="Filter projects by category">
        {["all", ...categories].map((c) => {
          const n = c === "all" ? projects.length : projects.filter((p) => p.category === c).length;
          return (
            <button key={c} type="button" className="fchip" aria-pressed={current === c} onClick={() => dispatch(setFilter(c))}>
              {c === "all" ? "All projects" : c}
              <small>{n}</small>
            </button>
          );
        })}
      </div>
      <p className="count-line" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>
      {shown.length > 0 ? (
        <div className="work" key={current}>
          {shown.map((p, i) => (
            <ProjectCard key={p.id || p.slug} project={p} index={i} reveal={false} />
          ))}
        </div>
      ) : (
        <p className="empty">No projects in this category yet.</p>
      )}
    </>
  );
}
