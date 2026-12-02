import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import "@/components/home/services.css";
import "@/components/home/pages.css";
import FxShell, { whatsappLink } from "@/components/home/FxShell";
import PageHero from "@/components/home/PageHero";
import { CtaSection } from "@/components/home/Sections";
import { getProjects, getServices } from "@/lib/api";
import { getCompanyInfoServer } from "@/lib/company-info";
import { PROJECTS, SERVICES } from "@/lib/constants";
import PortfolioContent from "./PortfolioContent";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description: "Explore our IT projects and case studies showcasing our expertise in Software Development, Cybersecurity, Cloud Solutions, and IT Infrastructure across Nigeria.",
  keywords: [
    "IT portfolio Nigeria",
    "software development projects Abuja",
    "cybersecurity case studies Nigeria",
    "cloud migration Nigeria",
    "Swift Professional Solutions projects",
  ],
  openGraph: {
    images: [OG_IMAGE],
    title: "Portfolio & Case Studies | Swift Professional Solutions Limited",
    description: "Real-world IT projects and case studies — Software Development, Cybersecurity, Cloud Solutions, and IT Infrastructure in Nigeria.",
    type: "website",
    locale: "en_NG",
    siteName: "Swift Professional Solutions Limited",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio & Case Studies | Swift Professional Solutions Limited",
    description: "Real-world IT projects and case studies for Nigerian businesses.",
  },
  alternates: {
    canonical: "/portfolio",
  },
};

// Re-fetch admin-managed projects at most once a minute.
export const revalidate = 60;

export default async function PortfolioPage() {
  const [company, apiProjects, apiServices] = await Promise.all([getCompanyInfoServer(), getProjects(), getServices()]);
  // Admin content wins; the constants are the fallback when the backend is empty or unreachable.
  const projects = apiProjects.length > 0 ? apiProjects : PROJECTS;
  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const whatsappHref = whatsappLink(company, company.whatsappMessage);

  return (
    <FxShell company={company} services={services} whatsappHref={whatsappHref}>
      <PageHero
        crumbs={[{ label: "Our work" }]}
        hud="Our work"
        title={<>Projects we&apos;ve <span className="grad">built and run.</span></>}
        lede="Software, networks, security and cloud work for Nigerian organisations. Filter by the kind of work you need."
      />
      <section className="block flush" aria-label="Projects">
        <div className="wrap">
          <PortfolioContent projects={projects} />
        </div>
      </section>
      <CtaSection company={company} />
    </FxShell>
  );
}
