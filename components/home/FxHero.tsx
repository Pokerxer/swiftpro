"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Chevron from "./Chevron";

const HEADLINE = ["We", "build,", "secure", "and", "run", "the", "systems", "your", "business"];
const HEADLINE_ACCENT = ["depends", "on."];

// Illustrative rows — labelled "Example view" on the board so they are never read as live client data.
const BOARD_ROWS = [
  { what: "Office network", service: "IT Infrastructure", val: "99.98% up" },
  { what: "Nightly backup", service: "Managed IT Support", val: "done 02:00" },
  { what: "Threat watch", service: "Cybersecurity", val: "threats" },
  { what: "Cloud servers", service: "Cloud Solutions", val: "4 running" },
  { what: "Customer app", service: "Software Development", val: "v2.4 live" },
];

interface Props {
  whatsappHref: string;
  rcNumber: string;
  projectsDelivered?: string;
}

export default function FxHero({ whatsappHref, rcNumber, projectsDelivered }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const threatsRef = useRef<HTMLSpanElement>(null);

  // Live WAT clock + slowly rising "threats blocked" count (written straight to the DOM, no re-renders).
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const tick = () => {
      if (clockRef.current) clockRef.current.textContent = `${fmt.format(new Date())} WAT`;
    };
    tick();
    const c = setInterval(tick, 1000);
    let threats = 312;
    const t = reduce
      ? undefined
      : setInterval(() => {
          if (Math.random() < 0.5 && threatsRef.current) threatsRef.current.textContent = String(++threats);
        }, 1400);
    return () => {
      clearInterval(c);
      if (t) clearInterval(t);
    };
  }, []);

  // Network canvas: drifting nodes, links, glowing data packets, lines reaching for the cursor.
  useEffect(() => {
    const cv = canvasRef.current;
    const hero = heroRef.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !hero || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    type Node = { x: number; y: number; vx: number; vy: number; r: number };
    type Packet = { a: Node; b: Node; t: number; s: number; c: string };
    let W = 0, H = 0, nodes: Node[] = [], packets: Packet[] = [];
    const mouse = { x: -999, y: -999 };
    let visible = true, raf = 0;
    const LINK = 150;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = W < 700 ? 38 : 80;
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H * 0.62,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: Math.random() * 1.6 + 0.8,
      }));
      packets = [];
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of nodes) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H * 0.62) p.vy *= -1;
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(20,195,238,${(1 - d / LINK) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            if (!reduce && packets.length < 40 && Math.random() < 0.0012)
              packets.push({ a, b, t: 0, s: 0.008 + Math.random() * 0.012, c: Math.random() < 0.5 ? "#14C3EE" : "#7C5CFF" });
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 180) {
          ctx.strokeStyle = `rgba(124,92,255,${(1 - md / 180) * 0.55})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(160,220,255,.85)";
      for (const p of nodes) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
      packets = packets.filter((k) => (k.t += k.s) <= 1);
      for (const k of packets) {
        const x = k.a.x + (k.b.x - k.a.x) * k.t, y = k.a.y + (k.b.y - k.a.y) * k.t;
        ctx.shadowBlur = 12; ctx.shadowColor = k.c; ctx.fillStyle = k.c;
        ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 7); ctx.fill();
      }
      ctx.shadowBlur = 0;
    };
    const loop = () => {
      if (!visible) { raf = 0; return; }
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop); };

    size(); draw(); start();
    const onResize = () => { size(); draw(); };
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -999; };
    window.addEventListener("resize", onResize);
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
    io.observe(hero);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <canvas className="hero-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="horizon" aria-hidden="true" />
      <div className="floor" aria-hidden="true" />

      <div className="wrap hero-grid">
        <div>
          <span className="status-tag"><i />All client systems online · Abuja</span>
          <h1 aria-label="We build, secure and run the systems your business depends on.">
            <span aria-hidden="true">
              {HEADLINE.map((w, i) => (
                <span key={w + i}>
                  <span className="w" style={{ "--i": i } as React.CSSProperties}>{w}</span>{" "}
                </span>
              ))}
              {HEADLINE_ACCENT.map((w, i) => (
                <span key={w}>
                  <span className="w grad" style={{ "--i": HEADLINE.length + i } as React.CSSProperties}>{w}</span>{" "}
                </span>
              ))}
            </span>
          </h1>
          <p className="lede">
            Software, cybersecurity, cloud and 24/7 IT support from one Nigerian team. One partner for the whole
            stack, and someone who answers when it matters.
          </p>
          <div className="ctas">
            <Link className="btn btn-primary" href="/contact">Book a free consultation <Chevron /></Link>
            <a className="btn btn-ghost" href={whatsappHref} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
          <div className="trust">
            <span><b>CAC-registered</b> · {rcNumber}</span>
            {projectsDelivered && <span><b>{projectsDelivered}</b> projects delivered</span>}
            <span><b>24/7</b> help desk</span>
          </div>
        </div>

        <aside className="board" aria-label="Example of a client systems dashboard">
          <i className="corner c1" /><i className="corner c2" /><i className="corner c3" /><i className="corner c4" />
          <div className="board-head">
            <strong>Client systems</strong>
            <span ref={clockRef}>--:--:-- WAT</span>
          </div>
          <ul className="rows">
            {BOARD_ROWS.map((r, i) => (
              <li className="row" key={r.what} style={{ "--i": i } as React.CSSProperties}>
                <span className="dot" style={{ "--i": i } as React.CSSProperties} />
                <span className="what">{r.what}<small>{r.service}</small></span>
                <span className="val">
                  {r.val === "threats" ? <><span ref={threatsRef}>312</span> blocked</> : r.val}
                </span>
              </li>
            ))}
          </ul>
          <svg className="spark" viewBox="0 0 300 54" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="fx-sg" x1="0" x2="1">
                <stop offset="0" stopColor="#14C3EE" /><stop offset="1" stopColor="#7C5CFF" />
              </linearGradient>
              <linearGradient id="fx-sa" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#14C3EE" stopOpacity=".35" /><stop offset="1" stopColor="#14C3EE" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="area" d="M0 40 L20 36 L40 38 L60 30 L80 33 L100 24 L120 28 L140 18 L160 22 L180 14 L200 19 L220 10 L240 15 L260 8 L280 12 L300 6 L300 54 L0 54Z" />
            <path className="line" d="M0 40 L20 36 L40 38 L60 30 L80 33 L100 24 L120 28 L140 18 L160 22 L180 14 L200 19 L220 10 L240 15 L260 8 L280 12 L300 6" />
          </svg>
          <div className="board-foot"><span>Example view</span><span>Network traffic · 24h</span></div>
        </aside>
      </div>
      <div className="scroll-cue" aria-hidden="true">SCROLL<span /></div>
    </section>
  );
}
