import { Fragment, type ReactNode } from "react";

/**
 * Tiny Markdown renderer for blog posts written in the admin's textarea.
 * Builds React elements only (no raw HTML is ever injected), so admin text can't run scripts.
 * Supports: # / ## / ### headings, paragraphs, "- " / "* " and "1. " lists, > quotes,
 * **bold**, *italic*, `code` and [links](https://…). Anything else renders as plain text.
 */

const INLINE = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

function safeHref(href: string): string | null {
  return /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(href) ? href : null;
}

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return <code key={i}>{part.slice(1, -1)}</code>;
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (link) {
      const href = safeHref(link[2]);
      if (!href) return <Fragment key={i}>{link[1]}</Fragment>;
      const external = /^https?:/i.test(href);
      return (
        <a key={i} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {link[1]}
        </a>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function renderMarkdown(source: string): ReactNode[] {
  const blocks = source.replace(/\r\n/g, "\n").trim().split(/\n{2,}/);
  return blocks.map((block, i) => {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length === 0) return null;
    const heading = /^(#{1,3})\s+(.*)$/.exec(lines[0]);
    if (heading && lines.length === 1) {
      return heading[1].length === 3 ? <h3 key={i}>{inline(heading[2])}</h3> : <h2 key={i}>{inline(heading[2])}</h2>;
    }
    if (lines.every((l) => /^[-*]\s+/.test(l))) {
      return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^[-*]\s+/, ""))}</li>)}</ul>;
    }
    if (lines.every((l) => /^\d+[.)]\s+/.test(l))) {
      return <ol key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+[.)]\s+/, ""))}</li>)}</ol>;
    }
    if (lines.every((l) => l.startsWith(">"))) {
      return <blockquote key={i}>{inline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "))}</blockquote>;
    }
    // A heading line followed by text in the same block: split it.
    if (heading) {
      const H = heading[1].length === 3 ? "h3" : "h2";
      return (
        <Fragment key={i}>
          <H>{inline(heading[2])}</H>
          <p>{inline(lines.slice(1).join(" "))}</p>
        </Fragment>
      );
    }
    return <p key={i}>{inline(lines.join(" "))}</p>;
  });
}

/** True when a post has real body text (not empty and not the "Full article content here..." placeholder). */
export function hasBody(content: string | undefined): content is string {
  const c = (content ?? "").trim();
  return c.length > 40 && !/^full article content here/i.test(c);
}
