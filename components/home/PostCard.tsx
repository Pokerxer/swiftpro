/* eslint-disable @next/next/no-img-element -- post images come from the admin backend / external URLs */
import Link from "next/link";
import type { BlogPost } from "@/types";
import Chevron from "./Chevron";

/**
 * Blog post card. The title link stretches over the whole card (one tap target, short link name).
 * featured=true renders the wide two-column version used at the top of /blog.
 */
export default function PostCard({ post, index = 0, featured = false, animate = "reveal" }: { post: BlogPost; index?: number; featured?: boolean; animate?: "reveal" | "pop" }) {
  return (
    <article className={`post-card ${animate}${featured ? " featured" : ""}`} style={{ "--d": index } as React.CSSProperties}>
      <div className="media">
        {post.image && <img src={post.image} alt="" loading={featured ? "eager" : "lazy"} />}
      </div>
      <div className="body">
        <p className="meta"><b>{post.category}</b>{post.readTime && <span>{post.readTime}</span>}</p>
        <h3>
          <Link className="stretch" href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <p className="meta">
          {[post.author, post.date].filter(Boolean).join(" · ")}
          {featured && <span className="more" aria-hidden="true" style={{ marginTop: 0 }}>Read article <Chevron /></span>}
        </p>
      </div>
    </article>
  );
}
