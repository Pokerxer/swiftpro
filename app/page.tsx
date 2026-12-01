import type { Metadata } from "next";
import "@/components/home/home.css";
import { unbounded, manrope } from "@/components/home/fonts";
import FxNav from "@/components/home/FxNav";
import FxHero from "@/components/home/FxHero";
import ServicesExplorer from "@/components/home/ServicesExplorer";
import FxEffects from "@/components/home/FxEffects";
import {
  TechMarquee,
  WorkSection,
  ProcessSection,
  QuoteSection,
  CtaSection,
  FxFooter,
  WhatsAppFab,
  type Partner,
} from "@/components/home/Sections";
import { getServices, getProjects, getTestimonials, getStats, getPartners } from "@/lib/api";
import { getCompanyInfoServer } from "@/lib/company-info";
import { SERVICES, PROJECTS, TESTIMONIALS, STATS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Swift Professional Solutions Limited | IT Solutions for Nigerian Businesses",
  description: "Swift Professional Solutions Limited is a CAC-registered ICT company in Abuja, Nigeria — providing Software Development, Cybersecurity, Cloud Solutions, IT Infrastructure and Managed IT Support.",
  keywords: ["ICT", "IT Solutions", "Nigeria", "Abuja", "Software Development", "Cybersecurity", "Cloud Solutions", "IT Consulting"],
  openGraph: {
    title: "Swift Professional Solutions Limited",
    description: "Helping Nigerian Businesses Build Secure, Scalable IT Systems",
    type: "website",
    locale: "en_NG",
    siteName: "Swift Professional Solutions Limited",
  },
};

// Re-fetch admin-managed content (services, projects, testimonials, stats, partners) at most once a minute.
export const revalidate = 60;

export default async function HomePage() {
  const [company, apiServices, apiProjects, apiTestimonials, apiStats, apiPartners] = await Promise.all([
    getCompanyInfoServer(),
    getServices(),
    getProjects(),
    getTestimonials(),
    getStats(),
    getPartners(),
  ]);

  // Admin content wins; the constants are the fallback when the backend is empty or unreachable.
  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const projects = (apiProjects.length > 0 ? apiProjects : PROJECTS).slice(0, 3);
  const testimonial = apiTestimonials[0] ?? TESTIMONIALS.find((t) => t.id === "5") ?? TESTIMONIALS[0];
  const stats = apiStats.length > 0 ? apiStats : STATS;
  const partners: Partner[] = (apiPartners as Partner[]).filter((p) => p?.name);

  const projectsStat = stats.find((s) => /project/i.test(s.label));
  const whatsappHref = `https://wa.me/${company.phoneRaw}?text=${encodeURIComponent(company.whatsappMessage)}`;

  return (
    <div className={`fx ${unbounded.variable} ${manrope.variable}`}>
      <FxNav />
      <main>
        <FxHero
          whatsappHref={whatsappHref}
          rcNumber={company.rcNumber}
          projectsDelivered={projectsStat ? `${projectsStat.value}${projectsStat.suffix}` : undefined}
        />
        <TechMarquee partners={partners} />
        <section className="block" id="services">
          <div className="wrap">
            <div className="head reveal">
              <div>
                <p className="hud">Services</p>
                <h2>
                  One team to <span className="grad">build, protect, run</span> and plan your IT.
                </h2>
              </div>
              <p>Pick a service to see what&apos;s included and how a project with us runs, step by step.</p>
            </div>
            <ServicesExplorer services={services} />
          </div>
        </section>
        <WorkSection projects={projects} />
        <ProcessSection stats={stats} />
        <QuoteSection testimonial={testimonial} />
        <CtaSection company={company} />
      </main>
      <FxFooter company={company} services={services} whatsappHref={whatsappHref} />
      <WhatsAppFab href={whatsappHref} />
      <FxEffects />
    </div>
  );
}
