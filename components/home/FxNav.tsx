"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Chevron, { LogoMark } from "./Chevron";

const LINKS = [
  { label: "Services", href: "/services" },
  { label: "Our work", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function FxNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "/";
  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);
  return (
    <header className="nav">
      <div className="wrap nav-bar">
        <Link className="logo" href="/" aria-label="Swift Professional Solutions — home">
          <LogoMark />
          <div><b>Swift</b><small>Professional Solutions</small></div>
        </Link>
        <nav aria-label="Main">
          <ul className="nav-links">
            {LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} aria-current={current(l.href)}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <Link className="btn btn-primary" href="/contact">Book a consultation</Link>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="fx-mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="fx-mobile-menu" className={`mobile-menu${open ? " open" : ""}`} aria-label="Mobile">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} aria-current={current(l.href)} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link className="btn btn-primary" href="/contact" onClick={() => setOpen(false)}>
          Book a free consultation <Chevron />
        </Link>
      </nav>
    </header>
  );
}
