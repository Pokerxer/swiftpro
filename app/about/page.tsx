/* eslint-disable @next/next/no-img-element -- team photos come from the admin backend */
import "@/components/home/services.css";
import "@/components/home/pages.css";
import FxShell, { whatsappLink } from "@/components/home/FxShell";
import PageHero from "@/components/home/PageHero";
import { CtaSection, Facts } from "@/components/home/Sections";
import { getServices, getStats, getTeamMembers, getWhyChooseUs } from "@/lib/api";
import { getCompanyInfoServer } from "@/lib/company-info";
import { SERVICES, STATS, WHY_CHOOSE_US } from "@/lib/constants";

// Metadata lives in ./layout.tsx. Re-fetch admin content (team, stats, why-choose-us) at most once a minute.
export const revalidate = 60;

const STORY = [
  "Swift Professional Solutions Limited was founded with a clear vision: to bridge the gap between business needs and reliable technology in a fast-changing digital world.",
  "In many organisations, technology was seen as complex, slow and hard to manage. Projects were delayed, systems underperformed, and businesses struggled to keep up. We saw an opportunity to do things differently.",
  "From the beginning our focus has been simple: understand our clients' challenges, respond with speed, and deliver solutions that work, every time.",
  "We are not just service providers. We are partners in progress, committed to speed, precision and excellence in everything we do.",
];

const VALUES = [
  { title: "Excellence", text: "Delivering the highest quality in everything we do." },
  { title: "Innovation", text: "Embracing new technologies and creative solutions." },
  { title: "Integrity", text: "Building trust through transparency and honesty." },
  { title: "Client focus", text: "Putting client needs first and following through." },
];

interface WhyItem { title: string; description: string }

export default async function AboutPage() {
  const [company, apiServices, apiStats, apiTeam, apiWhy] = await Promise.all([
    getCompanyInfoServer(),
    getServices(),
    getStats(),
    getTeamMembers(),
    getWhyChooseUs(),
  ]);
  // Admin content wins; constants are the fallback. The team is only shown when the admin has real members.
  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const stats = apiStats.length > 0 ? apiStats : STATS;
  const why: WhyItem[] = ((apiWhy as WhyItem[]).filter((w) => w?.title).length > 0 ? (apiWhy as WhyItem[]) : WHY_CHOOSE_US).filter((w) => w?.title);
  const team = apiTeam.filter((m) => m?.name);
  const whatsappHref = whatsappLink(company, company.whatsappMessage);

  return (
    <FxShell company={company} services={services} whatsappHref={whatsappHref}>
      <PageHero
        crumbs={[{ label: "About" }]}
        hud="About us"
        title={<>Technology that <span className="grad">works for your business.</span></>}
        lede="A CAC-registered ICT company in Abuja, backed by over 10 years of combined team experience, delivering secure, scalable technology for Nigerian businesses."
      />

      <section className="block flush" id="story">
        <div className="wrap story">
          <div className="reveal">
            <p className="hud">Our story</p>
            <h2 className="story-h">Why we started.</h2>
            <div className="prose">
              {STORY.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </div>
          <aside className="record reveal" style={{ "--d": 1 } as React.CSSProperties} aria-label="Company record">
            <i className="corner c1" /><i className="corner c2" /><i className="corner c3" /><i className="corner c4" />
            <h2>Company record <span>ACTIVE</span></h2>
            <dl>
              <div><dt>Registered name</dt><dd>{company.name}</dd></div>
              <div><dt>CAC registration</dt><dd>{company.rcNumber}</dd></div>
              <div><dt>Established</dt><dd>{company.foundedYear}</dd></div>
              <div><dt>Office</dt><dd>{company.address}</dd></div>
              <div><dt>Phone</dt><dd><a href={`tel:+${company.phoneRaw}`}>{company.phone}</a></dd></div>
            </dl>
          </aside>
        </div>
        <div className="wrap" style={{ marginTop: 56 }}>
          <Facts stats={stats} />
        </div>
      </section>

      <section className="block flush" id="mission">
        <div className="wrap">
          <div className="mv">
            <div className="panel reveal">
              <p className="hud">Mission</p>
              <p>To provide world-class ICT and professional solutions by leveraging innovation, expertise and integrity, empowering businesses to achieve sustainable success with speed, precision and excellence.</p>
            </div>
            <div className="panel reveal" style={{ "--d": 1 } as React.CSSProperties}>
              <p className="hud">Vision</p>
              <p>To be the leading and trusted provider of ICT and professional solutions, recognised for innovation, expertise and for empowering businesses in a fast-evolving digital world.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="block flush" id="values">
        <div className="wrap">
          <div className="head reveal">
            <div>
              <p className="hud">Core values</p>
              <h2>How we work with you.</h2>
            </div>
          </div>
          <div className="tiles">
            {VALUES.map((v, i) => (
              <div key={v.title} className="tile reveal" style={{ "--d": i } as React.CSSProperties}>
                <span className="ix">0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {why.length > 0 && (
        <section className="block flush" id="why">
          <div className="wrap">
            <div className="head reveal">
              <div>
                <p className="hud">Why choose us</p>
                <h2>What you get with Swift.</h2>
              </div>
            </div>
            <div className="tiles three">
              {why.map((w, i) => (
                <div key={w.title} className="tile reveal" style={{ "--d": i % 3 } as React.CSSProperties}>
                  <span className="ix">0{i + 1}</span>
                  <h3>{w.title}</h3>
                  <p>{w.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section className="block flush" id="team">
          <div className="wrap">
            <div className="head reveal">
              <div>
                <p className="hud">Team</p>
                <h2>The people you&apos;ll work with.</h2>
              </div>
            </div>
            <div className="team">
              {team.map((m, i) => (
                <article key={m.id || m.name} className="member reveal" style={{ "--d": i % 4 } as React.CSSProperties}>
                  <div className="ph">
                    {m.image ? <img src={m.image} alt={`Photo of ${m.name}`} loading="lazy" /> : <span aria-hidden="true">{m.name.charAt(0)}</span>}
                  </div>
                  <div className="b">
                    <h3>{m.name}</h3>
                    <p>{m.role}</p>
                    {m.linkedin && (
                      <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}>LinkedIn</a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection company={company} />
    </FxShell>
  );
}
