import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import "@/components/home/services.css";
import "@/components/home/pages.css";
import FxShell, { whatsappLink } from "@/components/home/FxShell";
import PageHero from "@/components/home/PageHero";
import LegalDoc, { type LegalSection } from "@/components/home/LegalDoc";
import ConsentControls from "@/components/shared/ConsentControls";
import { getServices } from "@/lib/api";
import { getCompanyInfoServer } from "@/lib/company-info";
import { SERVICES } from "@/lib/constants";

// Company details (address, email) come from the admin settings; re-fetch at most once a minute.
export const revalidate = 60;

/*
 * Written against what the site actually does (contact form → Resend email, Google Analytics only
 * after consent, localStorage keys, Google Maps embed, WhatsApp/share links, Vercel hosting).
 * If any of that changes, update this text and UPDATED below. Have it reviewed by a Nigerian lawyer.
 */
const UPDATED = "2 December 2026";
const UPDATED_ISO = "2026-12-02";

const DESCRIPTION =
  "How Swift Professional Solutions Limited collects, uses and protects personal data on its website, in line with the Nigeria Data Protection Act 2023.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: DESCRIPTION,
  keywords: ["privacy policy", "Nigeria Data Protection Act 2023", "NDPA", "NDPC", "data protection Nigeria", "Swift Professional Solutions"],
  openGraph: {
    images: [OG_IMAGE],
    title: "Privacy Policy | Swift Professional Solutions Limited",
    description: DESCRIPTION,
    type: "website",
    locale: "en_NG",
    siteName: "Swift Professional Solutions Limited",
  },
  twitter: { card: "summary", title: "Privacy Policy | Swift Professional Solutions Limited", description: DESCRIPTION },
  alternates: { canonical: "/privacy-policy" },
};

export default async function PrivacyPolicyPage() {
  const [company, apiServices] = await Promise.all([getCompanyInfoServer(), getServices()]);
  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const whatsappHref = whatsappLink(company, company.whatsappMessage);
  const email = company.email;
  const mail = <a href={`mailto:${email}?subject=${encodeURIComponent("Data protection request")}`}>{email}</a>;

  const sections: LegalSection[] = [
    {
      id: "who-we-are",
      title: "Who we are",
      body: (
        <>
          <p>
            This website is run by <strong>{company.name}</strong>, a company registered in Nigeria with the Corporate
            Affairs Commission. For the personal data described in this policy, we are the <strong>data controller</strong>:
            we decide why and how it is used.
          </p>
          <dl className="legal-record">
            <dt>Company</dt><dd>{company.name}</dd>
            <dt>CAC number</dt><dd>{company.rcNumber}</dd>
            <dt>Address</dt><dd>{company.address}</dd>
            <dt>Privacy contact</dt><dd>{mail}</dd>
          </dl>
          <p>
            This policy covers this website and enquiries you send us. When we carry out work for a client, any personal
            data we handle in that work is governed by our written agreement with that client, including any data
            processing terms in it.
          </p>
        </>
      ),
    },
    {
      id: "what-we-collect",
      title: "What we collect",
      body: (
        <>
          <h3>When you use our contact form</h3>
          <p>We ask for:</p>
          <ul>
            <li>your name, email address and phone number;</li>
            <li>your company name (optional);</li>
            <li>the service you are interested in; and</li>
            <li>your message.</li>
          </ul>
          <p>
            Please don&apos;t include passwords, bank details, health information or other sensitive data in your message.
            We don&apos;t need it to reply to you.
          </p>
          <h3>When you contact us directly</h3>
          <p>
            If you email, call or message us on WhatsApp, we receive whatever you choose to share, along with your email
            address or phone number.
          </p>
          <h3>Analytics, only if you agree</h3>
          <p>
            If you accept analytics cookies, Google Analytics records how the site is used: the pages you visit, roughly
            where you are (city or country, worked out from your IP address), your device and browser type, and how you
            arrived (for example from a search engine). We use this in aggregate to see which pages are useful. If you
            decline or make no choice, Google Analytics does not load. See <a href="#cookies">section 7</a>.
          </p>
          <h3>Technical data needed to run the site</h3>
          <p>
            Like any website, our hosting provider receives your IP address, browser details and the pages you request so
            it can deliver the site and protect it from abuse. These records are kept by the provider for a short period
            under its own retention rules.
          </p>
          <p>
            We don&apos;t ask you to create an account, we don&apos;t run a mailing list, and we don&apos;t knowingly collect
            sensitive personal data through this website.
          </p>
        </>
      ),
    },
    {
      id: "how-we-use",
      title: "How we use it, and our lawful basis",
      body: (
        <>
          <p>The Nigeria Data Protection Act 2023 (NDPA) requires a lawful basis for each use. Ours are:</p>
          <ul>
            <li>
              <strong>Replying to your enquiry, and preparing a proposal or quote you ask for.</strong> Basis: taking
              steps at your request before entering into a contract, and our legitimate interest in answering people who
              contact us.
            </li>
            <li>
              <strong>Delivering services if you become a client.</strong> Basis: performance of our contract with you or
              your organisation.
            </li>
            <li>
              <strong>Measuring how the site is used (Google Analytics).</strong> Basis: your consent, which you can
              withdraw at any time.
            </li>
            <li>
              <strong>Keeping the site and our systems secure, and preventing spam and abuse.</strong> Basis: our
              legitimate interests, balanced against your rights.
            </li>
            <li>
              <strong>Meeting legal duties</strong>, such as keeping business and tax records or responding to a lawful
              request from an authority. Basis: legal obligation.
            </li>
          </ul>
          <p>
            We don&apos;t sell your personal data, we don&apos;t use it for advertising, and we don&apos;t make decisions
            about you by purely automated means. We will only send you marketing messages if you have asked for them.
          </p>
        </>
      ),
    },
    {
      id: "sharing",
      title: "Who we share it with",
      body: (
        <>
          <p>We share personal data only with service providers that help us run the site, and only as much as they need:</p>
          <ul>
            <li><strong>Vercel</strong> hosts this website and its server functions.</li>
            <li><strong>Resend</strong> delivers contact-form messages to our inbox by email.</li>
            <li><strong>Our business email provider</strong> stores the messages we receive.</li>
            <li><strong>Google</strong> provides Google Analytics (only if you accept) and the map on our contact page.</li>
          </ul>
          <p>
            These providers act on our instructions or under their own published terms. We may also disclose personal
            data where Nigerian law requires it, to protect our legal rights, or to our professional advisers (such as
            lawyers and accountants) under a duty of confidentiality.
          </p>
        </>
      ),
    },
    {
      id: "transfers",
      title: "Transfers outside Nigeria",
      body: (
        <>
          <p>
            Vercel, Resend and Google are based outside Nigeria, mainly in the United States, so data you send through
            this site is processed there. Under sections 41 to 43 of the NDPA, we transfer personal data abroad only
            where it is adequately protected or another lawful ground applies. We rely on these providers&apos; data
            protection terms, which commit them to safeguard the data, and on the transfer being necessary to respond to
            the request you made (for example, to deliver your message to us).
          </p>
          <p>You can ask us for more information about these safeguards using the contact details in section 1.</p>
        </>
      ),
    },
    {
      id: "retention",
      title: "How long we keep it",
      body: (
        <ul>
          <li>
            <strong>Enquiries</strong> (contact form, email, WhatsApp): for as long as we need to deal with your
            enquiry and follow up, and no longer than 24 months after our last contact with you, unless you become a
            client.
          </li>
          <li>
            <strong>Client records</strong>: for the length of our agreement and afterwards for as long as Nigerian law
            requires us to keep business, accounting and tax records.
          </li>
          <li>
            <strong>Google Analytics data</strong>: no longer than 14 months. The cookies themselves expire after up to
            two years unless you clear them or withdraw consent sooner.
          </li>
          <li><strong>Hosting logs</strong>: kept by our hosting provider for a short period under its own rules.</li>
        </ul>
      ),
    },
    {
      id: "cookies",
      title: "Cookies and your choices",
      body: (
        <>
          <p>This site stores very little on your device:</p>
          <ul>
            <li>
              <code>cookie_consent</code> (browser storage): remembers whether you accepted or declined analytics, so we
              don&apos;t ask again on every page. Strictly necessary.
            </li>
            <li>
              <code>theme</code> (browser storage): may remember a display preference. Strictly necessary.
            </li>
            <li>
              <code>_ga</code> and <code>_ga_&lt;id&gt;</code> (cookies set by Google Analytics): <strong>only if you
              accept</strong>. They tell visits apart without identifying you by name.
            </li>
          </ul>
          <p>
            The two browser-storage items stay on your device and are not sent to us. You can change your analytics
            choice here at any time; turning analytics off stops it and removes its cookies from this site:
          </p>
          <ConsentControls />
          <p>
            <strong>Third-party content.</strong> The map on our <Link href="/contact">contact page</Link> is provided by
            Google Maps. When it loads, Google receives your IP address and may set its own cookies under Google&apos;s
            privacy policy. WhatsApp links and the share links on our blog only contact WhatsApp, LinkedIn, X or Facebook
            if you tap them, and those services then apply their own privacy policies. You can also block or delete
            cookies in your browser settings.
          </p>
        </>
      ),
    },
    {
      id: "security",
      title: "How we protect it",
      body: (
        <p>
          The site is served only over encrypted HTTPS connections. Access to enquiries is limited to the people at{" "}
          {company.name} who need it to respond, and we use established providers that maintain their own security
          programmes. No method of sending or storing data is completely secure, so we can&apos;t guarantee absolute
          security, but we work to protect your data and review our measures as the site changes.
        </p>
      ),
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: (
        <>
          <p>Under the NDPA you have the right to:</p>
          <ul>
            <li>be told how your personal data is used (this policy);</li>
            <li>get a copy of the personal data we hold about you;</li>
            <li>have inaccurate or incomplete data corrected;</li>
            <li>have your data deleted where there is no good reason for us to keep it;</li>
            <li>ask us to restrict how we use your data;</li>
            <li>object to our use of your data based on legitimate interests, and to any direct marketing;</li>
            <li>receive data you gave us in a commonly used, machine-readable format, or have it sent to someone else;</li>
            <li>withdraw your consent at any time, without affecting what we did before you withdrew it;</li>
            <li>not be subject to a decision based solely on automated processing that significantly affects you; and</li>
            <li>complain to the Nigeria Data Protection Commission (see section 12).</li>
          </ul>
          <h3>How to use your rights</h3>
          <p>
            Email {mail} with the subject &ldquo;Data protection request&rdquo; and tell us what you would like us to do.
            We may ask you to confirm your identity before we act, so that we don&apos;t give your data to someone else.
            We will reply within 30 days. Making a request is free, unless it is clearly unfounded or excessive.
          </p>
        </>
      ),
    },
    {
      id: "children",
      title: "Children",
      body: (
        <p>
          This website is meant for businesses and adults. It is not directed at children under 18, and we don&apos;t
          knowingly collect their personal data. If you believe a child has sent us personal data without a parent&apos;s
          or guardian&apos;s consent, contact us and we will delete it.
        </p>
      ),
    },
    {
      id: "breaches",
      title: "If something goes wrong",
      body: (
        <p>
          If we become aware of a personal data breach that is likely to put people&apos;s rights and freedoms at risk, we
          will notify the Nigeria Data Protection Commission within 72 hours, as the NDPA requires. If the breach is
          likely to result in a high risk to you, we will also tell you directly and without undue delay, in plain
          language, with steps you can take to protect yourself.
        </p>
      ),
    },
    {
      id: "complaints",
      title: "Complaints",
      body: (
        <p>
          If you are unhappy with how we have handled your personal data, please contact us first at {mail} so we can try
          to put it right. You also have the right to complain to the{" "}
          <a href="https://ndpc.gov.ng" target="_blank" rel="noopener noreferrer">Nigeria Data Protection Commission (NDPC)</a>,
          the regulator for data protection in Nigeria.
        </p>
      ),
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: (
        <p>
          We will update this policy when the site or the law changes. The date at the top shows when it last changed. If
          we make a significant change to how we use personal data, we will say so clearly on this website, and we will
          ask for your consent again where the law requires it.
        </p>
      ),
    },
    {
      id: "contact",
      title: "Contact us",
      body: (
        <p>
          Questions about this policy or your personal data: email {mail}, write to {company.name}, {company.address}, or
          call <a href={`tel:+${company.phoneRaw}`}>{company.phone}</a>. You can also reach us through our{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      ),
    },
  ];

  return (
    <FxShell company={company} services={services} whatsappHref={whatsappHref}>
      <PageHero
        crumbs={[{ label: "Privacy Policy" }]}
        hud="Legal · Privacy"
        title={<>Your data, <span className="grad">handled plainly.</span></>}
        lede="What we collect when you use this website, why, who sees it, and the rights you have under the Nigeria Data Protection Act 2023."
      />
      <LegalDoc
        updated={UPDATED}
        updatedIso={UPDATED_ISO}
        sections={sections}
        intro={
          <div className="legal-note">
            <p>
              <strong>In short:</strong> we collect what you send us through the contact form or by email, phone or
              WhatsApp, and use it to reply. Google Analytics only runs if you say yes. We don&apos;t sell your data, and
              you can ask us to see, correct or delete it at any time.
            </p>
          </div>
        }
      />
    </FxShell>
  );
}
