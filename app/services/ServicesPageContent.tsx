import Link from "next/link";
import type { Service } from "@/types";
import Chevron from "@/components/home/Chevron";
import ServiceCard from "@/components/home/ServiceCard";
import { GROUPS, groupOf } from "@/components/home/groups";

// Server-rendered body of /services in the .fx look. Motion (reveal, tilt) is attached by FxEffects in FxShell.
export default function ServicesPageContent({ services, whatsappHref }: { services: Service[]; whatsappHref: string }) {
  const groups = GROUPS.map((g) => ({ ...g, items: services.filter((s) => groupOf(s) === g.id) })).filter((g) => g.items.length > 0);

  return (
    <>
      <section className="page-hero">
        <div className="horizon" aria-hidden="true" />
        <div className="floor" aria-hidden="true" />
        <div className="wrap">
          <nav aria-label="Breadcrumb">
            <ol className="crumbs">
              <li><Link href="/">Home</Link></li>
              <li><span aria-current="page">Services</span></li>
            </ol>
          </nav>
          <p className="hud">Services</p>
          <h1>
            One team for your <span className="grad">whole IT setup.</span>
          </h1>
          <p className="lede">
            We build software, protect your systems, keep them running and help you plan what comes next. Pick a
            service to see what&apos;s included and how the work runs.
          </p>
          <div className="ctas">
            <Link className="btn btn-primary" href="/contact">Book a free consultation <Chevron /></Link>
            <a className="btn btn-ghost" href={whatsappHref} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
          <ul className="gindex" aria-label="Service groups">
            {groups.map((g, i) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>
                  <span className="n">0{i + 1}</span>
                  <b>{g.label}</b>
                  <small>{g.items.length} {g.items.length === 1 ? "service" : "services"}</small>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="block flush" aria-label="All services">
        <div className="wrap">
          {groups.map((g, i) => (
            <div key={g.id} id={g.id} className="gsec">
              <div className="gintro reveal">
                <p className="hud">0{i + 1} · {g.label}</p>
                <h2>{g.headline}</h2>
                <p>{g.blurb}</p>
              </div>
              <div className={`gcards${g.items.length > 1 ? " two" : ""}`}>
                {g.items.map((s, j) => (
                  <ServiceCard key={s.id || s.slug} service={s} index={j} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
