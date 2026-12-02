import Link from "next/link";
import type { BlogPost, CompanyInfo, Project, Service, Stat, Testimonial } from "@/types";
import Chevron from "./Chevron";
import ServiceCard from "./ServiceCard";
import PostCard from "./PostCard";
import FilterGrid from "./FilterGrid";
import AboutTabs from "./AboutTabs";
import { ProjectCard, TechMarquee, type Partner } from "./Sections";

/*
 * Homepage sections, in the order and wording of the previous live homepage (swiftpsl.com),
 * restyled in the .fx look. Numbers and lists that the live site took from the admin
 * (stats, services, projects, testimonials, posts, company details) still come from the admin;
 * the rest is the live site's fixed copy. Styles: home-sections.css.
 */

const ACHIEVEMENTS = [
  { value: "CAC", label: "Registered" },
  { value: "3+", label: "States" },
  { value: "5.0", label: "Rating" },
];

const INDUSTRIES = ["Finance", "Healthcare", "Government", "Telecoms", "Retail", "Logistics"];

const INDUSTRY_STATS = [
  { value: "98%", label: "Client Satisfaction" },
  { value: "10+", label: "Clients Served" },
  { value: "6", label: "Core Services" },
  { value: "24/7", label: "Support Available" },
];

const SERVICE_FILTERS: [string, string][] = [
  ["infrastructure", "Infrastructure"],
  ["development", "Development"],
  ["security", "Security"],
  ["consulting", "Consulting"],
];

const VALUES = [
  { title: "Innovation", desc: "Embracing cutting-edge technologies" },
  { title: "Security", desc: "Enterprise-grade protection" },
  { title: "Client Focus", desc: "Your success is our priority" },
  { title: "Local Expertise", desc: "Nigeria market knowledge" },
];

const ABOUT_FACTS = [
  { value: "15+", label: "Projects Completed" },
  { value: "10+", label: "Happy Clients" },
  { value: "10+", label: "Years Combined Team Experience" },
];

const FOCUS = [
  { title: "Reliable System Design", text: "We build infrastructure and software that holds up under real-world conditions — not just demos." },
  { title: "Practical, Cost-Effective Solutions", text: "We recommend what fits your budget and actual needs, not the most expensive option on the shelf." },
  { title: "Long-Term Technology Planning", text: "We help you think beyond the immediate fix, so your technology grows with your business." },
  { title: "Responsive Support", text: "When something needs attention, you reach a person who knows your setup and responds quickly." },
];

const PROJECT_FILTERS: [string, string][] = [
  ["Web", "Web"],
  ["Infrastructure", "Infrastructure"],
  ["Software", "Software"],
  ["Security", "Security"],
];

function Head({ hud, title, sub }: { hud: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="head reveal">
      <div>
        <p className="hud">{hud}</p>
        <h2>{title}</h2>
      </div>
      {sub && <p>{sub}</p>}
    </div>
  );
}

function Tiles({ items, three = false }: { items: { value: string; label: string }[]; three?: boolean }) {
  return (
    <div className={`home-tiles${three ? " three" : ""}`}>
      {items.map((s, i) => (
        <div key={s.label} className="fact reveal" style={{ "--d": i } as React.CSSProperties}>
          <b className="grad">{s.value}</b>
          <span className="l">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

/** "Our Impact / Numbers That Speak": admin stats plus the live site's three achievements. */
export function ImpactSection({ stats }: { stats: Stat[] }) {
  return (
    <section className="block" id="impact">
      <div className="wrap">
        <Head hud="Our Impact" title="Numbers That Speak" sub="Built on over 10 years of combined industry experience across Nigeria" />
        <div className="facts home-facts">
          {stats.slice(0, 4).map((s, i) => (
            <div key={s.label} className="fact reveal" style={{ "--d": i } as React.CSSProperties}>
              <b className="grad"><span className="count" data-to={s.value}>{s.value}</span>{s.suffix}</b>
              <span className="l">{s.label}</span>
            </div>
          ))}
        </div>
        <Tiles items={ACHIEVEMENTS} three />
      </div>
    </section>
  );
}

/** "Our Partners / Industries We Serve": a logo slider, as on the live site. */
export function IndustriesSection({ partners }: { partners: Partner[] }) {
  // Admin partner logos when there are any, otherwise the industry names, as a scrolling slider.
  const items: Partner[] = partners.length > 0 ? partners : INDUSTRIES.map((name) => ({ name }));
  return (
    <section className="block flush" id="industries">
      <div className="wrap">
        <Head hud="Our Partners" title="Industries We Serve" />
      </div>
      <TechMarquee partners={items} label="Industries we serve" />
      <div className="wrap">
        <Tiles items={INDUSTRY_STATS} />
      </div>
    </section>
  );
}

/** "Our Services / Comprehensive IT Solutions" with the live filter tabs. */
export function HomeServicesSection({ services }: { services: Service[] }) {
  return (
    <section className="block flush" id="services">
      <div className="wrap">
        <Head
          hud="Our Services"
          title="Comprehensive IT Solutions"
          sub="We deliver end-to-end technology solutions tailored to drive your business forward in the digital age."
        />
        <FilterGrid
          label="Filter services"
          allLabel="All Services"
          filters={SERVICE_FILTERS.filter(([v]) => services.some((s) => s.category === v))}
          gridClass="home-svcs"
          items={services.map((s, i) => ({
            key: s.slug,
            cat: s.category,
            node: <ServiceCard service={s} index={i % 3} maxFeatures={3} moreLabel="Learn More" />,
          }))}
        />
        <div className="home-row reveal">
          <Link className="btn btn-ghost" href="/services">Explore All Services <Chevron /></Link>
        </div>
        <ul className="home-trust reveal">
          <li>Security First Approach</li>
          <li>10+ Years Combined Team Experience</li>
          <li>24/7 Support</li>
        </ul>
      </div>
    </section>
  );
}

/** "About SwiftPro": Story / Mission / Values, company facts, "What We Focus On" and contact details. */
export function HomeAboutSection({ company }: { company: CompanyInfo }) {
  const story = (
    <div className="prose home-story">
      <p>Swift Professional Solutions Limited was founded with a clear vision—to bridge the gap between business needs and reliable technology solutions in a fast-changing digital world.</p>
      <p>In many organizations, technology was often seen as complex, slow, and difficult to manage. Projects were delayed, systems underperformed, and businesses struggled to keep up with the pace of innovation. We saw an opportunity to do things differently.</p>
      <p>Driven by a passion for excellence and a commitment to efficiency, Swift Professional Solutions Limited was established to deliver fast, dependable, and high-quality ICT solutions that truly make a difference. From the beginning, our focus has been simple: understand our clients&apos; challenges, respond with speed, and deliver solutions that work—every time.</p>
      <p>We are your trusted partner for businesses seeking not just technology services, but reliable expertise and long-term value. Our strength lies in combining innovation, technical know-how, and integrity to help organizations operate smarter, scale faster, and achieve sustainable success.</p>
      <p>Today, Swift Professional Solutions Limited continues to evolve with the ever-changing technology landscape, staying true to our core belief—technology should empower businesses, not slow them down.</p>
      <p>We are not just service providers. We are partners in progress, committed to delivering speed, precision, and excellence in everything we do.</p>
    </div>
  );
  const mission = (
    <div className="home-mv">
      <div className="tile">
        <h3>Our Mission</h3>
        <p>To provide world-class ICT and professional solutions by leveraging innovation, expertise and integrity, empowering businesses to achieve sustainable success with speed, precision and excellence.</p>
      </div>
      <div className="tile">
        <h3>Our Vision</h3>
        <p>To be the leading and trusted provider of ICT and professional solutions, recognized for innovation, expertise and for empowering businesses to achieve sustainable success in a fast-evolving digital world.</p>
      </div>
      <ul className="home-trust"><li>Mission-Driven</li><li>Innovation-Focused</li></ul>
    </div>
  );
  const values = (
    <div className="home-values">
      {VALUES.map((v) => (
        <div key={v.title} className="tile">
          <h3>{v.title}</h3>
          <p>{v.desc}</p>
        </div>
      ))}
    </div>
  );

  return (
    <section className="block flush" id="about">
      <div className="wrap">
        <Head
          hud="About SwiftPro"
          title="Secure, Scalable IT Solutions for Nigerian Businesses"
          sub="Our team has supported businesses across finance, healthcare, Government, retail and many sectors with solutions ranging from system optimization to full IT deployments."
        />
        <div className="story">
          <div className="reveal">
            <AboutTabs panels={{ story, mission, values }} />
            <Link className="btn btn-ghost home-learn" href="/about">Learn More About Us <Chevron /></Link>
          </div>
          <aside className="record reveal" aria-label="Company facts">
            <h2>Est. {company.foundedYear} <span>Abuja, Nigeria</span></h2>
            <dl>
              {ABOUT_FACTS.map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
              ))}
              <div><dt>CAC Registered</dt><dd>{company.rcNumber}</dd></div>
            </dl>
          </aside>
        </div>

        <h3 className="home-sub reveal">What We Focus On</h3>
        <div className="tiles">
          {FOCUS.map((f, i) => (
            <div key={f.title} className="tile reveal" style={{ "--d": i } as React.CSSProperties}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>

        <div className="home-reach reveal">
          <div><span>Location</span><b>{company.address}</b></div>
          <div><span>Phone</span><a href={`tel:+${company.phoneRaw}`}>{company.phone}</a></div>
          {company.emails.map((e) => (
            <div key={e}><span>Email</span><a href={`mailto:${e}`}>{e}</a></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** "Our Portfolio / Featured Projects" with the live category filter. */
export function HomePortfolioSection({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <section className="block flush" id="work">
      <div className="wrap">
        <Head hud="Our Portfolio" title="Featured Projects" sub="Explore our recent work delivering exceptional results for clients across Nigeria" />
        <FilterGrid
          label="Filter projects"
          allLabel="All Projects"
          filters={PROJECT_FILTERS.filter(([v]) => projects.some((p) => p.category === v))}
          gridClass="work"
          items={projects.map((p, i) => ({
            key: p.id || p.slug,
            cat: p.category,
            node: <ProjectCard project={p} index={i % 3} href="/portfolio" reveal={false} />,
          }))}
        />
        <div className="home-row reveal">
          <Link className="btn btn-ghost" href="/portfolio">View All Projects <Chevron /></Link>
        </div>
      </div>
    </section>
  );
}

/** "Testimonials / What Our Clients Say": every admin testimonial, scrollable sideways on phones. */
export function HomeTestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;
  return (
    <section className="block flush" id="testimonials">
      <div className="wrap">
        <Head hud="Testimonials" title="What Our Clients Say" sub="Trusted by leading organizations across Nigeria and beyond" />
        <Tiles items={[{ value: "10+", label: "Clients" }, { value: "98%", label: "Satisfaction" }, { value: "6", label: "Industries" }]} three />
        <ul className="home-quotes">
          {testimonials.map((t) => (
            <li key={t.id || t.name}>
              <figure className="home-quote">
                <p className="stars" aria-label={`${t.rating || 5} out of 5 stars`}>{"★".repeat(Math.max(1, Math.min(5, t.rating || 5)))}</p>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption>
                  <b>{t.name}</b>
                  {t.role && <span>{t.role}</span>}
                  {t.company && <span>{t.company}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="home-row reveal">
          <p>Ready to join our satisfied clients?</p>
          <Link className="btn btn-primary" href="/contact">Get Started Today <Chevron /></Link>
        </div>
      </div>
    </section>
  );
}

/** "Latest Insights / Blog & Articles": latest three posts with the topic filter. */
export function HomeBlogSection({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;
  const cats = Array.from(new Set(posts.map((p) => p.category).filter(Boolean)));
  return (
    <section className="block flush" id="insights">
      <div className="wrap">
        <Head hud="Latest Insights" title="Blog & Articles" sub="Stay updated with the latest trends and insights in technology and business" />
        <FilterGrid
          label="Filter articles"
          allLabel="All"
          filters={cats.map((c) => [c, c] as [string, string])}
          gridClass="posts"
          items={posts.map((p, i) => ({ key: p.slug, cat: p.category, node: <PostCard post={p} index={i} animate="pop" /> }))}
        />
        <div className="home-row reveal">
          <Link className="btn btn-ghost" href="/blog">View All Articles <Chevron /></Link>
        </div>
      </div>
    </section>
  );
}

/** "Ready to Transform Your Business?" with the live contact strip. */
export function HomeCtaSection({ company, whatsappHref }: { company: CompanyInfo; whatsappHref: string }) {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="cta reveal">
          <i className="blob b1" /><i className="blob b2" /><i className="blob b3" />
          <h2>Ready to Transform Your Business?</h2>
          <p className="sub">Let&apos;s discuss how our IT solutions can help your business grow. Contact us today for a free consultation.</p>
          <div className="ctas">
            <Link className="btn btn-primary" href="/contact">Get Started <Chevron /></Link>
            <a className="btn btn-ghost" href={whatsappHref} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
          <div className="home-reach home-reach-cta">
            <div><span>Call Us</span><a href={`tel:+${company.phoneRaw}`}>{company.phone}</a></div>
            <div><span>Business Hours</span><b>Mon - Fri: 8AM - 6PM</b></div>
            <div><span>Location</span><b>Central Business District, Abuja</b></div>
          </div>
        </div>
      </div>
    </section>
  );
}
