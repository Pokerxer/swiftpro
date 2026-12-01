import type { Service } from "@/types";

type ArtKind = "code" | "shield" | "rack" | "cloud" | "monitor" | "route";

// Pick the looping motion graphic for a service from its icon, falling back to its slug.
export function artFor(service: Pick<Service, "icon" | "slug">): ArtKind {
  const key = `${service.icon} ${service.slug}`.toLowerCase();
  if (key.includes("code") || key.includes("software")) return "code";
  if (key.includes("shield") || key.includes("lock") || key.includes("secur")) return "shield";
  if (key.includes("cloud")) return "cloud";
  if (key.includes("headphone") || key.includes("support") || key.includes("managed")) return "monitor";
  if (key.includes("briefcase") || key.includes("consult")) return "route";
  return "rack";
}

interface ArtProps {
  kind: ArtKind;
  /** Extra class, e.g. "art-xl" for the large hero version. */
  className?: string;
  /** Prefix for the SVG's internal ids; give each copy on one page its own so clip paths don't collide. */
  uid?: string;
}

export default function ServiceArt({ kind, className, uid = "fx" }: ArtProps) {
  const common = { className: `art glow${className ? ` ${className}` : ""}`, viewBox: "0 0 150 150", "aria-hidden": true } as const;
  switch (kind) {
    case "code":
      return (
        <svg {...common}>
          <rect className="s" x="18" y="28" width="114" height="94" rx="12" />
          <path className="s v" d="M18 46h114" />
          <circle cx="30" cy="37" r="2.5" fill="#7C5CFF" />
          <circle cx="40" cy="37" r="2.5" fill="#2A9FDB" />
          <circle cx="50" cy="37" r="2.5" fill="#14C3EE" />
          <path className="s" d="M38 66l-10 10 10 10M112 66l10 10-10 10" />
          <rect className="type" x="50" y="62" width="44" height="5" rx="2.5" fill="#14C3EE" />
          <rect className="type b" x="50" y="74" width="34" height="5" rx="2.5" fill="#7C5CFF" />
          <rect className="type c" x="50" y="86" width="50" height="5" rx="2.5" fill="#2A9FDB" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <defs>
            <clipPath id={`${uid}-shield`}>
              <path d="M75 16l48 18v36c0 32-21 54-48 64-27-10-48-32-48-64V34z" />
            </clipPath>
            <linearGradient id={`${uid}-rg`} x1="0" x2="1">
              <stop offset="0" stopColor="#14C3EE" stopOpacity="0" />
              <stop offset="1" stopColor="#14C3EE" stopOpacity=".55" />
            </linearGradient>
          </defs>
          <path className="s" d="M75 16l48 18v36c0 32-21 54-48 64-27-10-48-32-48-64V34z" />
          <g clipPath={`url(#${uid}-shield)`}>
            <path className="radar" d="M75 78 L75 8 A70 70 0 0 1 135 44 Z" fill={`url(#${uid}-rg)`} />
          </g>
          <circle className="s v" cx="75" cy="78" r="22" strokeDasharray="4 5" />
          <path className="s" d="M64 78l8 8 15-17" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...common}>
          <path className="s" d="M44 70a22 22 0 0 1 6-43 30 30 0 0 1 56 6 19 19 0 0 1 2 37z" />
          <rect className="s v" x="40" y="108" width="70" height="22" rx="5" />
          <circle className="up" cx="58" cy="90" r="3.5" fill="#14C3EE" />
          <circle className="up b" cx="75" cy="90" r="3.5" fill="#14C3EE" />
          <circle className="up c" cx="92" cy="90" r="3.5" fill="#14C3EE" />
          <circle className="down" cx="66" cy="84" r="3" fill="#7C5CFF" />
          <circle className="down b" cx="84" cy="84" r="3" fill="#7C5CFF" />
        </svg>
      );
    case "monitor":
      return (
        <svg {...common}>
          <rect className="s" x="16" y="30" width="118" height="84" rx="12" />
          <path className="s" d="M58 132h34M75 114v18" />
          <path className="s" d="M26 72h22l8-18 12 36 10-26 8 8h38" strokeOpacity=".2" />
          <path className="s ecg" d="M26 72h22l8-18 12 36 10-26 8 8h38" />
        </svg>
      );
    case "route":
      return (
        <svg {...common}>
          <path className="s route" d="M28 118 C50 118 46 76 72 76 S96 34 122 32" />
          <circle className="node" cx="28" cy="118" r="8" fill="#0A1430" stroke="#7C5CFF" strokeWidth="2" />
          <circle className="node b" cx="72" cy="76" r="8" fill="#0A1430" stroke="#14C3EE" strokeWidth="2" />
          <circle className="node c" cx="122" cy="32" r="10" fill="#14C3EE" />
          <path d="M117 32l4 4 7-8" stroke="#040919" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect className="s" x="32" y="20" width="86" height="28" rx="6" />
          <rect className="s" x="32" y="61" width="86" height="28" rx="6" />
          <rect className="s" x="32" y="102" width="86" height="28" rx="6" />
          <path className="s v" d="M46 34h30M46 75h30M46 116h30" />
          <circle className="led" cx="96" cy="34" r="3.5" fill="#2BE38C" />
          <circle className="led b" cx="106" cy="34" r="3.5" fill="#14C3EE" />
          <circle className="led c" cx="96" cy="75" r="3.5" fill="#14C3EE" />
          <circle className="led" cx="106" cy="75" r="3.5" fill="#2BE38C" />
          <circle className="led b" cx="96" cy="116" r="3.5" fill="#2BE38C" />
          <circle className="led c" cx="106" cy="116" r="3.5" fill="#7C5CFF" />
        </svg>
      );
  }
}
