import { MetadataRoute } from "next";
import { getBlogPosts, getServices } from "@/lib/api";
import { SERVICES, BLOG_POSTS } from "@/lib/constants";
import { absoluteUrl } from "@/lib/site";

// Rebuilt at most once an hour, so new services and posts from the admin get listed.
export const revalidate = 3600;

const STATIC_ROUTES: { route: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { route: "/", priority: 1.0, changeFrequency: "weekly" },
  { route: "/services", priority: 0.9, changeFrequency: "weekly" },
  { route: "/about", priority: 0.8, changeFrequency: "monthly" },
  { route: "/portfolio", priority: 0.8, changeFrequency: "weekly" },
  { route: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { route: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { route: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { route: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

function toDate(value?: string): Date | undefined {
  const d = value ? new Date(value) : undefined;
  return d && !Number.isNaN(d.getTime()) ? d : undefined;
}

/** Only pages that exist: projects have no pages of their own (they live on /portfolio), so they aren't listed. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [apiServices, apiPosts] = await Promise.all([getServices(), getBlogPosts()]);
  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const posts = apiPosts.length > 0 ? apiPosts : BLOG_POSTS;

  return [
    ...STATIC_ROUTES.map(({ route, priority, changeFrequency }) => ({
      url: absoluteUrl(route),
      changeFrequency,
      priority,
    })),
    ...services.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: toDate(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
