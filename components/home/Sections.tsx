/* eslint-disable @next/next/no-img-element -- images come from the admin backend / external URLs */
import Link from "next/link";
import type { CompanyInfo, Project, Service, Stat, Testimonial } from "@/types";
import Chevron, { SiteLogo } from "./Chevron";

// Server-rendered homepage sections. Motion (reveal, count-up, card tilt) is attached by FxEffects.

const TECH = ["AWS", "Microsoft Azure", "Google Cloud", "Kubernetes", "Docker", "Fortinet", "Palo Alto", "Splunk", "CrowdStrike", "React", "Node.js", "PostgreSQL", "Terraform"];

export interface Partner { name: string; logo?: string }

/** Scrolling band: real partners from the admin if there are any, otherwise the technology stack. */
export function TechMarquee({ partners, label: labelOverride }: { partners: Partner[]; label?: string }) {
  const items: Partner[] = partners.length > 0 ? partners : TECH.map((name) => ({ name }));
  const label = labelOverride ?? (partners.length > 0 ? "Our partners" : "Technologies we work with");
  return (
    <div className="marquee" aria-label={label}>
      <div className="track">
        {[0, 1].map((copy) =>
          items.map((p) => (
            <span key={`${copy}-${p.name}`} aria-hidden={copy === 1 || undefined}>
              {p.logo ? <img src={p.logo} alt={copy === 0 ? p.name : ""} loading="lazy" /> : p.name}
            </span>
          ))
        )}
      </div>
    </div>
  );
}

export function WorkSection({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <section className="block flush" id="work">
      <div className="wrap">
        <div className="head reveal">
          <div>
            <p className="hud">Our work</p>
            <h2>Systems running in hospitals, banks and businesses.</h2>
          </div>
          <Link className="more" href="/portfolio">All projects <Chevron /></Link>
        </div>
        <div className="work">
          {projects.map((p, i) => <ProjectCard key={p.id || p.slug} project={p} index={i} href="/portfolio" />)}
        </div>
      </div>
    </section>
  );
}

/**
 * Project card: image, category, client/year, summary, tags. Tilt + spotlight come from FxEffects (.case).
 * Links to href when given, else to the project's own external link, else it is not a link.
 * reveal=false swaps the scroll fade for a quick pop-in (cards that appear after a filter change).
 */
export function ProjectCard({ project: p, index = 0, href, reveal = true }: { project: Project; index?: number; href?: string; reveal?: boolean }) {
  const body = (
    <>
      <div className="media">
        {p.image && <img src={p.image} alt="" loading="lazy" />}
        <div className="metric">{p.category}</div>
      </div>
      <div className="body">
        <span className="sector">{[p.client, p.year].filter(Boolean).join(" · ") || p.category}</span>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        {p.tags.length > 0 && (
          <div className="tags">{p.tags.slice(0, 4).map((t) => <span key={t}>{t}</span>)}</div>
        )}
      </div>
    </>
  );
  const className = `case ${reveal ? "reveal" : "pop"}`;
  const style = { "--d": index } as React.CSSProperties;
  if (href) return <Link className={className} style={style} href={href}>{body}</Link>;
  if (p.link)
    return <a className={className} style={style} href={p.link} target="_blank" rel="noopener noreferrer">{body}</a>;
  return <article className={className} style={style}>{body}</article>;
}

/** Up to four stat tiles; the numbers count up when scrolled into view (FxEffects). */
export function Facts({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null;
  return (
    <div className="facts">
      {stats.slice(0, 4).map((s, i) => (
        <div key={s.label} className="fact reveal" style={{ "--d": i } as React.CSSProperties}>
          <b className="grad"><span className="count" data-to={s.value}>{s.value}</span>{s.suffix}</b>
          <span className="l">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

const STEPS = [
  { title: "Free consultation", text: "Tell us what's slowing you down. We visit or call, and the advice is free." },
  { title: "Plan & fixed quote", text: "You get a written plan with timeline and price in naira, before any work starts." },
  { title: "Deliver & support", text: "We build or install it, train your staff, and stay on call afterwards." },
];

export function ProcessSection({ stats }: { stats: Stat[] }) {
  return (
    <section className="block flush" id="how">
      <div className="wrap">
        <div className="head reveal">
          <div>
            <p className="hud">How we work</p>
            <h2>From first call to running system.</h2>
          </div>
        </div>
        <div className="process">
          <div className="beam" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <div key={s.title} className="stage reveal" style={{ "--d": i } as React.CSSProperties}>
              <div className="ix">0{i + 1}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <Facts stats={stats} />
      </div>
    </section>
  );
}

export function QuoteSection({ testimonial }: { testimonial?: Testimonial }) {
  if (!testimonial) return null;
  return (
    <section className="block flush">
      <div className="wrap">
        <figure className="quote reveal" style={{ margin: 0 }}>
          <div className="quote-in">
            <p className="hud">What clients say</p>
            <div>
              <blockquote>&ldquo;{testimonial.quote}&rdquo;</blockquote>
              <figcaption className="who">
                <b>{testimonial.name}</b>
                {[testimonial.role, testimonial.company].filter(Boolean).join(", ")}
              </figcaption>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}

export function CtaSection({ company }: { company: CompanyInfo }) {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="cta reveal">
          <i className="blob b1" /><i className="blob b2" /><i className="blob b3" />
          <p className="hud">Free consultation</p>
          <h2>Tell us what&apos;s not working. We&apos;ll show you how to fix it.</h2>
          <p className="sub">30 minutes, by phone or in person in Abuja. No cost, no obligation.</p>
          <div className="ctas">
            <Link className="btn btn-primary" href="/contact">Book a free consultation <Chevron /></Link>
            <a className="btn btn-ghost" href={`tel:+${company.phoneRaw}`}>Call {company.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FxFooter({ company, services, whatsappHref }: { company: CompanyInfo; services: Service[]; whatsappHref: string }) {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Link className="logo" href="/" aria-label="Swift Professional Solutions, home">
              <SiteLogo height={60} />
            </Link>
            <p>{company.address}</p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>{services.slice(0, 6).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/portfolio">Our work</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Reach us</h4>
            <ul>
              <li><a href={`tel:+${company.phoneRaw}`}>{company.phone}</a></li>
              {company.emails.map((e) => <li key={e}><a href={`mailto:${e}`}>{e}</a></li>)}
              <li><a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {company.name} · {company.rcNumber}</span>
          <span><Link href="/privacy-policy">Privacy</Link> · <Link href="/terms">Terms</Link></span>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab({ href }: { href: string }) {
  return (
    <a className="wa" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z" />
      </svg>
    </a>
  );
}
