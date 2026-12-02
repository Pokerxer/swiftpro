/**
 * The site's public address, used for canonical URLs, the sitemap, robots.txt, Open Graph and JSON-LD.
 * Set NEXT_PUBLIC_SITE_URL in Vercel to the production domain (https://www.swiftpsl.com). Without it the
 * production domain below is used, so search engines never see a wrong or local domain.
 */
const PRODUCTION_URL = "https://www.swiftpsl.com";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_URL).replace(/\/+$/, "");

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** The site-wide share image (app/opengraph-image.tsx), for pages that set their own openGraph. */
export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Swift Professional Solutions Limited, ICT solutions for Nigerian businesses",
};
