/* eslint-disable @next/next/no-img-element -- cover images come from the admin backend / external URLs */
import { SITE_URL, OG_IMAGE } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "@/components/home/services.css";
import "@/components/home/pages.css";
import FxShell, { whatsappLink } from "@/components/home/FxShell";
import PageHero from "@/components/home/PageHero";
import PostCard from "@/components/home/PostCard";
import Chevron from "@/components/home/Chevron";
import { CtaSection } from "@/components/home/Sections";
import { BLOG_POSTS, SERVICES } from "@/lib/constants";
import { getBlogPostBySlug, getBlogPosts, getServices } from "@/lib/api";
import { getCompanyInfoServer } from "@/lib/company-info";
import { hasBody, renderMarkdown } from "@/lib/markdown";
import { BlogPost } from "@/types";

// Re-fetch admin posts at most once a minute.
export const revalidate = 60;

const SITE = SITE_URL;

interface Props {
  params: Promise<{ slug: string }>;
}

async function getPost(slug: string): Promise<BlogPost | null> {
  // Try Strapi first
  const strapiPost = await getBlogPostBySlug(slug);
  if (strapiPost) return strapiPost;
  
  // Fallback to constants
  return BLOG_POSTS.find((p) => p.slug === slug) || null;
}

async function getAllPosts(): Promise<BlogPost[]> {
  // Try Strapi first
  const strapiPosts = await getBlogPosts();
  if (strapiPosts.length > 0) return strapiPosts;
  
  // Fallback to constants
  return BLOG_POSTS;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  
  if (!post) {
    return { title: "Blog Post Not Found" };
  }

  return {
    title: `${post.title}`,
    description: post.excerpt,
    keywords: [post.category, "IT blog Nigeria", "technology insights", "Swift Professional Solutions"],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      locale: "en_NG",
      siteName: "Swift Professional Solutions Limited",
      tags: [post.category],
      images: post.image ? [post.image] : [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
  };
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [post, allPosts, company, apiServices] = await Promise.all([getPost(slug), getAllPosts(), getCompanyInfoServer(), getServices()]);
  if (!post) notFound();

  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const whatsappHref = whatsappLink(company, company.whatsappMessage);
  const others = allPosts.filter((p) => p.slug !== post.slug);
  const related = [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 3);
  const url = `${SITE}/blog/${post.slug}`;
  const text = encodeURIComponent(post.title);
  const share = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "X", href: `https://x.com/intent/post?text=${text}&url=${encodeURIComponent(url)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
  ];

  return (
    <FxShell company={company} services={services} whatsappHref={whatsappHref}>
      <PageHero
        crumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
        hud={post.category}
        title={post.title}
      >
        <p className="meta" style={{ fontSize: 13 }}>
          {[post.author, post.date, post.readTime].filter(Boolean).map((m) => <span key={m}>{m}</span>)}
        </p>
      </PageHero>

      <section className="block flush">
        <div className="wrap">
          {post.image && (
            <figure className="cover reveal">
              <img src={post.image} alt="" />
            </figure>
          )}
          <div className="article">
            <article className="prose">
              <p className="lead">{post.excerpt}</p>
              {hasBody(post.content) && renderMarkdown(post.content)}
            </article>
            <aside className="side" aria-label="Share and next steps">
              <div className="tile">
                <p className="hud">Share</p>
                <div className="share">
                  {share.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                  ))}
                </div>
              </div>
              <div className="tile">
                <p className="hud">Need help with this?</p>
                <h3>Talk it through with our team.</h3>
                <Link className="more" href="/contact" style={{ marginTop: 4 }}>Book a free consultation <Chevron /></Link>
              </div>
              <Link className="more" href="/blog">All articles <Chevron /></Link>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="block flush" aria-label="More articles">
          <div className="wrap">
            <div className="head reveal">
              <div>
                <p className="hud">Keep reading</p>
                <h2>More from the blog.</h2>
              </div>
            </div>
            <div className="posts">
              {related.map((p, i) => <PostCard key={p.id || p.slug} post={p} index={i} />)}
            </div>
          </div>
        </section>
      )}

      <CtaSection company={company} />
    </FxShell>
  );
}
