import Link from "next/link";
import "@/components/home/services.css";
import "@/components/home/pages.css";
import FxShell, { whatsappLink } from "@/components/home/FxShell";
import MissingPath from "@/components/home/MissingPath";
import { getServices } from "@/lib/api";
import { getCompanyInfoServer } from "@/lib/company-info";
import { SERVICES } from "@/lib/constants";

/**
 * 404, in the .fx look: a short HUD message plus a "terminal" panel with the path that wasn't found
 * and the main routes. not-found.tsx gets no params, so data is loaded here directly.
 */
export default async function NotFound() {
  const [company, apiServices] = await Promise.all([getCompanyInfoServer(), getServices()]);
  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const whatsappHref = whatsappLink(company, company.whatsappMessage);

  return (
    <FxShell company={company} services={services} whatsappHref={whatsappHref}>
      <section className="page-hero lost" aria-labelledby="lost-title">
        <div className="horizon" aria-hidden="true" />
        <div className="floor" aria-hidden="true" />
        <div className="wrap lost-grid">
          <div>
            <p className="hud">Error 404 · Route not found</p>
            <p className="lost-code grad" aria-hidden="true">404</p>
            <h1 id="lost-title">This page isn&apos;t here.</h1>
            <p className="lede">
              The link may be old, or the address may have a typo. Everything we offer is still a tap away.
            </p>
            <div className="lost-actions">
              <Link className="btn btn-primary" href="/">Back to home</Link>
              <Link className="btn btn-ghost" href="/services">See our services</Link>
              <Link className="btn btn-ghost" href="/contact">Contact us</Link>
            </div>
          </div>

          <div className="lost-term" role="group" aria-label="Diagnostics">
            <div className="dots" aria-hidden="true"><i /><i /><i /></div>
            <p><span className="cy">$</span> resolve <MissingPath /></p>
            <p className="err">✕ 404 no route matched</p>
            <p className="ok">✓ rest of the site is up</p>
            <p><span className="cy">$</span> suggest --routes</p>
            <ul className="lost-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              {services.slice(0, 3).map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
              <li><Link href="/contact">Contact</Link></li>
            </ul>
            <p><span className="cy">$</span> <span className="caret" aria-hidden="true" /></p>
          </div>
        </div>
      </section>
    </FxShell>
  );
}
