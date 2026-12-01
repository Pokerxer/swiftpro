import type { Service } from "@/types";

// Services are grouped by what the client needs, not by internal category.
// Plain module (no "use client") so server pages and the client ServicesExplorer can both call groupOf().
export const GROUPS = [
  { id: "build", label: "Build", headline: "Software made for how your business works.", blurb: "Web apps, mobile apps and internal tools, built and looked after by our team." },
  { id: "protect", label: "Protect", headline: "Keep attackers out and your data safe.", blurb: "Find the weak spots, close them, and keep watching for new threats." },
  { id: "run", label: "Run", headline: "Systems that stay up, every working day.", blurb: "Networks, servers, cloud and day-to-day support, so your staff can just work." },
  { id: "advise", label: "Advise", headline: "Plan before you spend.", blurb: "Advice on what to buy, build or fix first, and what it will cost." },
] as const;

export type GroupId = (typeof GROUPS)[number]["id"];
export type Group = (typeof GROUPS)[number];

export function groupOf(s: Pick<Service, "slug" | "category">): GroupId {
  const slug = s.slug.toLowerCase();
  if (slug.includes("consult") || slug.includes("strategy")) return "advise";
  if (s.category === "security") return "protect";
  if (s.category === "development") return "build";
  return "run";
}

export function groupById(id: GroupId): Group {
  return GROUPS.find((g) => g.id === id) ?? GROUPS[0];
}
