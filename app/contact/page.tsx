import "@/components/home/services.css";
import "@/components/home/pages.css";
import FxShell, { whatsappLink } from "@/components/home/FxShell";
import PageHero from "@/components/home/PageHero";
import { getServices } from "@/lib/api";
import { getCompanyInfoServer } from "@/lib/company-info";
import { SERVICES } from "@/lib/constants";
import ContactForm from "./ContactForm";

// Metadata lives in ./layout.tsx. Re-fetch admin services and company details at most once a minute.
export const revalidate = 60;

const FAQS = [
  { q: "What services do you offer?", a: "IT Infrastructure, Software Development, Cybersecurity, Cloud Solutions, IT Consulting and Managed IT Support. See the services page for what each one includes." },
  { q: "How quickly do you reply?", a: "We typically respond to all enquiries within 24 hours. For anything urgent, call us or send a WhatsApp message." },
  { q: "Is the first consultation really free?", a: "Yes. We'll talk through what you need and recommend an approach before you commit to anything." },
  { q: "Do you offer remote support?", a: "Yes, we provide remote IT support to clients across Nigeria." },
  { q: "What are your support hours?", a: "Our standard hours are Monday to Friday, 8:00 AM to 6:00 PM. Emergency support for critical issues is available through our managed IT support packages." },
  { q: "Do you provide ongoing maintenance?", a: "Yes. Maintenance packages cover updates, security patches, performance monitoring and proactive support." },
];

export default async function ContactPage() {
  const [company, apiServices] = await Promise.all([getCompanyInfoServer(), getServices()]);
  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const whatsappHref = whatsappLink(company, company.whatsappMessage);

  return (
    <FxShell company={company} services={services} whatsappHref={whatsappHref}>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        hud="Contact"
        title={<>Tell us what you <span className="grad">need.</span></>}
        lede="Send a message, call, or chat on WhatsApp. The first consultation is free, and we typically reply within 24 hours."
      />

      <section className="block flush" aria-label="Get in touch">
        <div className="wrap contact-grid">
          <div className="panel form-panel reveal">
            <p className="hud">Send a message</p>
            <h2>Start the conversation</h2>
            <ContactForm services={services.map((s) => s.title)} />
          </div>

          <aside className="reach reveal" style={{ "--d": 1 } as React.CSSProperties} aria-label="Other ways to reach us">
            <div className="reach-item">
              <span>Call</span>
              <a href={`tel:+${company.phoneRaw}`}>{company.phone}</a>
            </div>
            <div className="reach-item">
              <span>Email</span>
              {company.emails.map((e) => <a key={e} href={`mailto:${e}`}>{e}</a>)}
            </div>
            <div className="reach-item">
              <span>Office</span>
              <b>{company.address}</b>
            </div>
            <div className="reach-item">
              <span>Hours</span>
              <b>Mon to Fri, 8:00 AM to 6:00 PM</b>
            </div>
            <a className="btn btn-ghost" href={whatsappHref} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            <div className="map">
              <iframe
                title="Map of our office area in Abuja"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.886527379032!2d7.495697374853065!3d9.076607991092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0d26a7b8c8c3%3A0x5c4a5c5a5a5a5a5a!2sCentral%20Business%20District%2C%20Abuja!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="meta">CAC-registered · {company.rcNumber}</p>
          </aside>
        </div>
      </section>

      <section className="block flush" id="faq">
        <div className="wrap">
          <div className="head reveal">
            <div>
              <p className="hud">Questions</p>
              <h2>Before you get in touch.</h2>
            </div>
          </div>
          <div className="faq reveal">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </FxShell>
  );
}
