import Link from "next/link";

export interface Crumb { label: string; href?: string }

/**
 * HUD-style header for inner .fx pages: breadcrumb, // label, h1, lede, then any extras (buttons, chips).
 * Styles live in services.css (.page-hero, .crumbs). The last crumb is the current page.
 */
export default function PageHero({
  crumbs,
  hud,
  title,
  lede,
  children,
  aside,
}: {
  crumbs: Crumb[];
  hud: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
  /** Optional right-hand column (e.g. an art frame); switches to the two-column hero grid. */
  aside?: React.ReactNode;
}) {
  const text = (
    <div>
      <nav aria-label="Breadcrumb">
        <ol className="crumbs">
          <li><Link href="/">Home</Link></li>
          {crumbs.map((c, i) => (
            <li key={c.label}>
              {c.href && i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <p className="hud">{hud}</p>
      <h1>{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </div>
  );
  return (
    <section className="page-hero">
      <div className="horizon" aria-hidden="true" />
      <div className="floor" aria-hidden="true" />
      <div className={`wrap${aside ? " svc-hero-grid" : ""}`}>
        {text}
        {aside}
      </div>
    </section>
  );
}
