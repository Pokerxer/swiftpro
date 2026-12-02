import "@/components/home/services.css";
import "@/components/home/pages.css";
import FxShell, { whatsappLink } from "@/components/home/FxShell";
import PageHero from "@/components/home/PageHero";
import PostCard from "@/components/home/PostCard";
import { CtaSection } from "@/components/home/Sections";
import { getBlogPosts, getServices } from "@/lib/api";
import { getCompanyInfoServer } from "@/lib/company-info";
import { BLOG_POSTS, SERVICES } from "@/lib/constants";
import BlogList from "./BlogList";

// Metadata lives in ./layout.tsx. Re-fetch admin posts at most once a minute.
export const revalidate = 60;

export default async function BlogPage() {
  const [company, apiPosts, apiServices] = await Promise.all([getCompanyInfoServer(), getBlogPosts(), getServices()]);
  // Admin content wins; the constants are the fallback when the backend is empty or unreachable.
  const posts = apiPosts.length > 0 ? apiPosts : BLOG_POSTS;
  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const whatsappHref = whatsappLink(company, company.whatsappMessage);
  const featured = posts[0];

  return (
    <FxShell company={company} services={services} whatsappHref={whatsappHref}>
      <PageHero
        crumbs={[{ label: "Blog" }]}
        hud="Insights"
        title={<>Plain-language notes on <span className="grad">running IT well.</span></>}
        lede="Practical articles on security, cloud and digital transformation for Nigerian businesses."
      />
      <section className="block flush" aria-label="Articles">
        <div className="wrap">
          {featured && <PostCard post={featured} featured />}
          <BlogList posts={posts} featuredSlug={featured?.slug} />
        </div>
      </section>
      <CtaSection company={company} />
    </FxShell>
  );
}
