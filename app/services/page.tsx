import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import "@/components/home/services.css";
import FxShell, { whatsappLink } from "@/components/home/FxShell";
import { CtaSection, ProcessSection } from "@/components/home/Sections";
import { getServices } from "@/lib/api";
import { getCompanyInfoServer } from "@/lib/company-info";
import { SERVICES } from "@/lib/constants";
import ServicesPageContent from "./ServicesPageContent";

export const metadata: Metadata = {
  title: "IT Services",
  description: "Explore our comprehensive IT services including IT Infrastructure, Software Development, Cybersecurity, Cloud Solutions, IT Consulting, and Managed IT Support for Nigerian businesses.",
  keywords: [
    "IT services Nigeria",
    "software development Abuja",
    "cybersecurity services Nigeria",
    "cloud solutions Abuja",
    "IT infrastructure Nigeria",
    "managed IT support",
    "IT consulting Abuja",
  ],
  openGraph: {
    images: [OG_IMAGE],
    title: "IT Services | Swift Professional Solutions Limited",
    description: "Comprehensive ICT services for Nigerian businesses — Software Development, Cybersecurity, Cloud Solutions, IT Infrastructure, and more.",
    type: "website",
    locale: "en_NG",
    siteName: "Swift Professional Solutions Limited",
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Services | Swift Professional Solutions Limited",
    description: "Comprehensive ICT services for Nigerian businesses.",
  },
  alternates: {
    canonical: "/services",
  },
};

export const revalidate = 60;

export default async function ServicesPage() {
  // Admin services win; the constants are the fallback when the backend is empty or unreachable.
  const [company, apiServices] = await Promise.all([getCompanyInfoServer(), getServices()]);
  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const whatsappHref = whatsappLink(company, company.whatsappMessage);

  return (
    <FxShell company={company} services={services} whatsappHref={whatsappHref}>
      <ServicesPageContent services={services} whatsappHref={whatsappHref} />
      <ProcessSection stats={[]} />
      <CtaSection company={company} />
    </FxShell>
  );
}
