import type { Metadata } from "next";
import "@/components/home/home.css";
import "@/components/home/services.css";
import "@/components/home/pages.css";
import "@/components/home/home-sections.css";
import { unbounded, manrope } from "@/components/home/fonts";
import FxNav from "@/components/home/FxNav";
import FxHero from "@/components/home/FxHero";
import FxEffects from "@/components/home/FxEffects";
import { FxFooter, WhatsAppFab, type Partner } from "@/components/home/Sections";
import {
  ImpactSection,
  IndustriesSection,
  HomeServicesSection,
  HomeAboutSection,
  HomePortfolioSection,
  HomeTestimonialsSection,
  HomeBlogSection,
  HomeCtaSection,
} from "@/components/home/HomeSections";
import { getServices, getProjects, getTestimonials, getStats, getPartners, getBlogPosts } from "@/lib/api";
import { getCompanyInfoServer } from "@/lib/company-info";
import { SERVICES, PROJECTS, TESTIMONIALS, STATS, BLOG_POSTS } from "@/lib/constants";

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
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swift Professional Solutions Limited",
    description: "Empowering Businesses with ICT Solutions. Innovative ICT Solutions in Nigeria.",
  },
  alternates: { canonical: "/" },
};

// Re-fetch admin-managed content (services, projects, testimonials, stats, partners, posts) at most once a minute.
export const revalidate = 60;

/** Homepage: the sections and wording of the previous live site (swiftpsl.com) in the .fx look. */
export default async function HomePage() {
  const [company, apiServices, apiProjects, apiTestimonials, apiStats, apiPartners, apiPosts] = await Promise.all([
    getCompanyInfoServer(),
    getServices(),
    getProjects(),
    getTestimonials(),
    getStats(),
    getPartners(),
    getBlogPosts(),
  ]);

  // Admin content wins; the constants are the fallback when the backend is empty or unreachable.
  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const projects = (apiProjects.length > 0 ? apiProjects : PROJECTS).slice(0, 6);
  const testimonials = apiTestimonials.length > 0 ? apiTestimonials : TESTIMONIALS;
  const stats = apiStats.length > 0 ? apiStats : STATS;
  const partners: Partner[] = (apiPartners as Partner[]).filter((p) => p?.name);
  const posts = [...(apiPosts.length > 0 ? apiPosts : BLOG_POSTS)]
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .slice(0, 3);

  const projectsStat = stats.find((s) => /project/i.test(s.label));
  const whatsappHref = `https://wa.me/${company.phoneRaw}?text=${encodeURIComponent(company.whatsappMessage)}`;

  return (
    <div className={`fx ${unbounded.variable} ${manrope.variable}`}>
      <FxNav />
      <main>
        <FxHero
          rcNumber={company.rcNumber}
          projectsDelivered={projectsStat ? `${projectsStat.value}${projectsStat.suffix}` : undefined}
        />
        <ImpactSection stats={stats} />
        <IndustriesSection partners={partners} />
        <HomeServicesSection services={services} />
        <HomeAboutSection company={company} />
        <HomePortfolioSection projects={projects} />
        <HomeTestimonialsSection testimonials={testimonials} />
        <HomeBlogSection posts={posts} />
        <HomeCtaSection company={company} whatsappHref={whatsappHref} />
      </main>
      <FxFooter company={company} services={services} whatsappHref={whatsappHref} />
      <WhatsAppFab href={whatsappHref} />
      <FxEffects />
    </div>
  );
}
