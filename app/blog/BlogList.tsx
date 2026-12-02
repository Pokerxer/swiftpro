"use client";

import { useState } from "react";
import type { BlogPost } from "@/types";
import PostCard from "@/components/home/PostCard";

// Search + category filter over the posts the server already loaded.
export default function BlogList({ posts, featuredSlug }: { posts: BlogPost[]; featuredSlug?: string }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const categories = Array.from(new Set(posts.map((p) => p.category))).filter(Boolean);

  const q = query.trim().toLowerCase();
  const filtering = category !== "all" || q !== "";
  const shown = posts.filter((p) => {
    if (!filtering && p.slug === featuredSlug) return false; // already shown as the featured card
    const inCategory = category === "all" || p.category === category;
    const matches = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
    return inCategory && matches;
  });

  return (
    <>
      <div className="toolbar">
        <div className="chipbar" role="group" aria-label="Filter articles by topic">
          {["all", ...categories].map((c) => (
            <button key={c} type="button" className="fchip" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c === "all" ? "All topics" : c}
            </button>
          ))}
        </div>
        <div className="search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
          <label htmlFor="blog-search" className="sr-only">Search articles</label>
          <input id="blog-search" type="search" placeholder="Search articles" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>
      {filtering && (
        <p className="count-line" aria-live="polite">
          {shown.length} {shown.length === 1 ? "article" : "articles"} found
        </p>
      )}
      {shown.length > 0 ? (
        <div className="posts" key={`${category}|${q}`}>
          {shown.map((p, i) => <PostCard key={p.id || p.slug} post={p} index={i % 3} animate="pop" />)}
        </div>
      ) : filtering ? (
        <p className="empty">No articles match. Try another topic or search term.</p>
      ) : null}
    </>
  );
}
