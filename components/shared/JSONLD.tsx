"use client";

import { useRouteContext } from "@/hooks/useRouteContext";
import { SERVICES } from "@/lib/constants";
import { DEFAULT_COMPANY_INFO } from "@/lib/company-info";
import { CompanyInfo } from "@/types";
import { SITE_URL, absoluteUrl } from "@/lib/site";

// Logo for Google: a raster file that exists (app/apple-icon.png, 180px).
const LOGO = absoluteUrl("/apple-icon.png");

export default function JSONLD({
  companyInfo = DEFAULT_COMPANY_INFO,
}: {
  companyInfo?: CompanyInfo;
}) {
  const pathname = useRouteContext();

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: companyInfo.name,
    url: SITE_URL,
    logo: LOGO,
    email: companyInfo.email,
    description: companyInfo.description,
    foundingDate: `2026-01-01`,
    address: {
      "@type": "PostalAddress",
      streetAddress: companyInfo.address,
      addressLocality: "Abuja",
      addressCountry: "NG",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: companyInfo.phone,
      contactType: "customer service",
      availableLanguage: ["English"],
    },
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: companyInfo.name,
    image: LOGO,
    address: {
      "@type": "PostalAddress",
      streetAddress: companyInfo.address,
      addressLocality: "Abuja",
      addressRegion: "FCT",
      addressCountry: "NG",
    },
    openingHours: "Mo-Fr 08:00-18:00",
    telephone: companyInfo.phone,
    email: companyInfo.email,
    url: SITE_URL,
    areaServed: { "@type": "Country", name: "Nigeria" },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: companyInfo.name,
    url: SITE_URL,
    inLanguage: "en-NG",
  };

  const serviceCatalogSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "IT Services by Swift Professional Solutions Limited",
    description: "Comprehensive ICT services for Nigerian businesses",
    url: absoluteUrl("/services"),
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.shortDescription,
        url: absoluteUrl(`/services/${service.slug}`),
        provider: {
          "@type": "Organization",
          name: companyInfo.name,
          url: SITE_URL,
        },
        areaServed: {
          "@type": "Country",
          name: "Nigeria",
        },
      },
    })),
  };

  const breadcrumbSchema = pathname && pathname !== "/"
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          ...pathname
            .split("/")
            .filter(Boolean)
            .map((segment, index, arr) => ({
              "@type": "ListItem",
              position: index + 2,
              name: segment
                .split("-")
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(" "),
              item: absoluteUrl(`/${arr.slice(0, index + 1).join("/")}`),
            })),
        ],
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceCatalogSchema) }}
      />
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
    </>
  );
}