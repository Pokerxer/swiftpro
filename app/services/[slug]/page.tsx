import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { notFound } from "next/navigation";
import Link from "next/link";
import "@/components/home/services.css";
import FxShell, { whatsappLink } from "@/components/home/FxShell";
import Chevron from "@/components/home/Chevron";
import ServiceArt, { artFor } from "@/components/home/ServiceArt";
import ServiceCard from "@/components/home/ServiceCard";
import { CtaSection } from "@/components/home/Sections";
import { groupById, groupOf } from "@/components/home/groups";
import { getServiceBySlug, getServices } from "@/lib/api";
import { SERVICES } from "@/lib/constants";
import { getCompanyInfoServer } from "@/lib/company-info";

export const revalidate = 60;

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  let service = SERVICES.find((s) => s.slug === slug) || null;

  try {
    const strapiService = await getServiceBySlug(slug);
    if (strapiService) {
      service = strapiService;
    }
  } catch (error) {
    console.error("Error fetching service:", error);
  }

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.title}`,
    description: service.shortDescription,
    keywords: [
      service.title,
      `${service.title} Nigeria`,
      `${service.title} Abuja`,
      "ICT services Nigeria",
      "IT solutions Abuja",
      "Swift Professional Solutions",
    ],
    openGraph: {
      images: [OG_IMAGE],
      title: `${service.title} | Swift Professional Solutions Limited`,
      description: service.shortDescription,
      type: "website",
      locale: "en_NG",
      siteName: "Swift Professional Solutions Limited",
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Swift Professional Solutions Limited`,
      description: service.shortDescription,
    },
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [company, apiService, apiServices] = await Promise.all([
    getCompanyInfoServer(),
    getServiceBySlug(slug),
    getServices(),
  ]);

  // Admin content wins; the constants are the fallback when the backend is empty or unreachable.
  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const service = apiService ?? services.find((s) => s.slug === slug) ?? SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const group = groupById(groupOf(service));
  const others = services.filter((s) => s.slug !== service.slug);
  const sameGroup = others.filter((s) => groupOf(s) === group.id);
  const related = (sameGroup.length > 0 ? sameGroup : others).slice(0, 3);
  const whatsappHref = whatsappLink(company, company.whatsappMessage);
  const serviceWhatsapp = whatsappLink(company, `Hello, I'm interested in your ${service.title} services.`);
  const features = service.features ?? [];
  const steps = service.processSteps ?? [];

  return (
    <FxShell company={company} services={services} whatsappHref={whatsappHref}>
      <section className="page-hero">
        <div className="horizon" aria-hidden="true" />
        <div className="floor" aria-hidden="true" />
        <div className="wrap svc-hero-grid">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="crumbs">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><span aria-current="page">{service.title}</span></li>
              </ol>
            </nav>
            <p className="hud">{group.label}</p>
            <h1>{service.title}</h1>
            <p className="lede">{service.shortDescription}</p>
            <div className="ctas">
              <Link className="btn btn-primary" href="/contact">Book a free consultation <Chevron /></Link>
              <a className="btn btn-ghost" href={serviceWhatsapp} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
            </div>
          </div>
          <div className="art-frame" aria-hidden="true">
            <i className="corner c1" /><i className="corner c2" /><i className="corner c3" /><i className="corner c4" />
            <span className="ring" />
            <ServiceArt kind={artFor(service)} className="art-xl" uid="hero" />
            <span className="tag"><span>{group.label}</span><span>{service.title}</span></span>
          </div>
        </div>
      </section>

      {(service.fullDescription || features.length > 0 || steps.length > 0) && (
        <section className="block flush" id="details">
          <div className="wrap">
            <div className="head reveal">
              <div>
                <p className="hud">The details</p>
                <h2>What you get, and how we deliver it.</h2>
              </div>
            </div>
            {service.fullDescription && <p className="detail-intro reveal">{service.fullDescription}</p>}
            <div className="duo">
              {features.length > 0 && (
                <div className="panel reveal">
                  <p className="hud">What&apos;s included</p>
                  <h2>Included in {service.title.toLowerCase()}</h2>
                  <ul className="feat">
                    {features.map((f, i) => (
                      <li key={f} style={{ "--i": i } as React.CSSProperties}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
              {steps.length > 0 && (
                <div className="panel reveal" style={{ "--d": 1 } as React.CSSProperties}>
                  <p className="hud">How it runs</p>
                  <h2>{steps.length} steps, start to finish</h2>
                  <ol className="steps">
                    {steps.map((p, i) => (
                      <li key={p.title} style={{ "--i": i } as React.CSSProperties}>
                        <b>{p.title}</b>
                        {p.description}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="block flush" id="related">
          <div className="wrap">
            <div className="head reveal">
              <div>
                <p className="hud">{sameGroup.length > 0 ? `More in ${group.label}` : "Other services"}</p>
                <h2>{sameGroup.length > 0 ? group.headline : "Other ways we can help."}</h2>
              </div>
              <Link className="more" href="/services">All services <Chevron /></Link>
            </div>
            <div className={`gcards${related.length > 1 ? " two" : ""}`}>
              {related.map((s, i) => (
                <ServiceCard key={s.id || s.slug} service={s} index={i} maxFeatures={3} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection company={company} />
    </FxShell>
  );
}
