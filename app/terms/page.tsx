import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import "@/components/home/services.css";
import "@/components/home/pages.css";
import FxShell, { whatsappLink } from "@/components/home/FxShell";
import PageHero from "@/components/home/PageHero";
import LegalDoc, { type LegalSection } from "@/components/home/LegalDoc";
import { getServices } from "@/lib/api";
import { getCompanyInfoServer } from "@/lib/company-info";
import { SERVICES } from "@/lib/constants";

// Company details come from the admin settings; re-fetch at most once a minute.
export const revalidate = 60;

/* Website terms only. Paid work is governed by each client's written agreement. Have it reviewed by a Nigerian lawyer. */
const UPDATED = "2 December 2026";
const UPDATED_ISO = "2026-12-02";

const DESCRIPTION =
  "The terms that apply when you use the Swift Professional Solutions Limited website, governed by the laws of Nigeria.";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: DESCRIPTION,
  keywords: ["terms of service", "website terms", "Swift Professional Solutions", "Nigeria"],
  openGraph: {
    images: [OG_IMAGE],
    title: "Terms of Service | Swift Professional Solutions Limited",
    description: DESCRIPTION,
    type: "website",
    locale: "en_NG",
    siteName: "Swift Professional Solutions Limited",
  },
  twitter: { card: "summary", title: "Terms of Service | Swift Professional Solutions Limited", description: DESCRIPTION },
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const [company, apiServices] = await Promise.all([getCompanyInfoServer(), getServices()]);
  const services = apiServices.length > 0 ? apiServices : SERVICES;
  const whatsappHref = whatsappLink(company, company.whatsappMessage);
  const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;

  const sections: LegalSection[] = [
    {
      id: "about",
      title: "About these terms",
      body: (
        <>
          <p>
            This website is run by <strong>{company.name}</strong> ({company.rcNumber}), {company.address}{" "}
            (&ldquo;we&rdquo;, &ldquo;us&rdquo;). These terms apply to your use of the website. By using it, you agree to
            them. If you don&apos;t agree, please don&apos;t use the site.
          </p>
          <p>
            If you use the site on behalf of a business, you confirm that you are allowed to accept these terms for that
            business.
          </p>
        </>
      ),
    },
    {
      id: "using-the-site",
      title: "Using the site",
      body: (
        <>
          <p>You may use the site for lawful purposes. You must not:</p>
          <ul>
            <li>try to gain unauthorised access to the site, its servers or any connected system;</li>
            <li>introduce viruses or other harmful code, or interfere with how the site works;</li>
            <li>overload the site, or copy its content in bulk with automated tools;</li>
            <li>use the contact form to send spam, unlawful, abusive or misleading content; or</li>
            <li>pretend to be someone else, or misrepresent your connection with any person or organisation.</li>
          </ul>
          <p>We may block access to the site where we reasonably believe these terms have been broken.</p>
        </>
      ),
    },
    {
      id: "information-only",
      title: "Information only",
      body: (
        <>
          <p>
            The content on this site, including service descriptions, articles and case studies, is general information
            about what we do. It is not professional advice for your particular situation, and you should not rely on it
            as such. Get advice that is specific to your organisation before you act.
          </p>
          <p>
            We try to keep the site accurate and up to date, but we don&apos;t promise that it is complete, current or
            error-free. Screens and dashboards shown on the site, such as the status board on our home page, are
            illustrations, not live data.
          </p>
        </>
      ),
    },
    {
      id: "quotes",
      title: "Quotes and engagements",
      body: (
        <>
          <p>
            Nothing on this site is an offer to provide services that you can accept. Prices, timelines and the scope of
            any work are only binding when they are set out in a written proposal, quotation or contract that both you and
            we have agreed.
          </p>
          <p>
            When we agree to work with you, that written agreement governs the work. If it conflicts with these terms, the
            written agreement wins.
          </p>
          <p>
            Free consultations carry no obligation on either side. Any recommendations we make in one are provisional until
            they are confirmed in writing.
          </p>
        </>
      ),
    },
    {
      id: "messages",
      title: "Messages you send us",
      body: (
        <p>
          Please make sure the information you send us is accurate and that you are allowed to share it. Don&apos;t send
          confidential information through the contact form; if we need it, we can agree a secure way to share it and sign
          a confidentiality agreement first. We aim to reply to every genuine enquiry but can&apos;t guarantee a response.
          How we handle personal data in your messages is explained in our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      ),
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      body: (
        <>
          <p>
            The site and its content, including text, graphics, the {company.name} name and logo, and the site&apos;s
            design, belong to us or to the people who licensed them to us, and are protected by copyright and other laws.
          </p>
          <p>
            You may view the site and print or save pages for your own reference or for internal use within your
            organisation. You may not copy, republish, sell or adapt the content for any other purpose without our written
            permission. Names and logos of other companies shown on the site belong to their owners.
          </p>
        </>
      ),
    },
    {
      id: "third-party-links",
      title: "Links to other sites",
      body: (
        <p>
          The site links to services we don&apos;t control, such as WhatsApp, Google Maps and social media sites. We
          provide these links for convenience. We are not responsible for their content, availability or privacy
          practices, and a link does not mean we endorse them. Their own terms apply when you use them.
        </p>
      ),
    },
    {
      id: "availability",
      title: "Availability and changes to the site",
      body: (
        <p>
          We may change, suspend or withdraw any part of the site at any time. We don&apos;t guarantee that the site will
          always be available or free of errors, viruses or interruptions, although we take reasonable care to keep it
          running and secure.
        </p>
      ),
    },
    {
      id: "no-warranty",
      title: "No warranty",
      body: (
        <p>
          To the extent the law allows, the site is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without
          any warranty or guarantee, express or implied, about its content, accuracy, fitness for a particular purpose or
          availability.
        </p>
      ),
    },
    {
      id: "liability",
      title: "Limitation of liability",
      body: (
        <>
          <p>
            To the extent the law allows, we are not liable for any loss or damage arising from your use of, or inability
            to use, the site or its content, or from relying on anything on it. This includes loss of profits, revenue,
            business, data or goodwill, and any indirect or consequential loss.
          </p>
          <p>
            Nothing in these terms limits or excludes liability that cannot be limited or excluded under Nigerian law,
            including liability for fraud, or for death or personal injury caused by negligence, and nothing affects your
            rights under the Federal Competition and Consumer Protection Act 2018. Our liability for services we provide
            is set by the written agreement for those services.
          </p>
        </>
      ),
    },
    {
      id: "indemnity",
      title: "Indemnity",
      body: (
        <p>
          You agree to compensate us for reasonable losses, costs and expenses (including reasonable legal fees) we suffer
          because of a claim by a third party arising from your breach of these terms or your misuse of the site.
        </p>
      ),
    },
    {
      id: "law",
      title: "Governing law and disputes",
      body: (
        <>
          <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>
          <p>
            If a dispute arises, please contact us first. Both sides will try in good faith to settle it within 30 days.
            If it isn&apos;t settled, the courts of the Federal Capital Territory, Abuja, will have jurisdiction.
          </p>
        </>
      ),
    },
    {
      id: "general",
      title: "General",
      body: (
        <p>
          If any part of these terms is found to be invalid or unenforceable, the rest stays in force. If we don&apos;t
          enforce a right straight away, we can still enforce it later. These terms, together with our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>, are the whole agreement between you and us about your use of
          the site.
        </p>
      ),
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: (
        <p>
          We may update these terms from time to time. The date at the top shows when they last changed. The version on
          the site when you use it is the one that applies, so please check back now and then.
        </p>
      ),
    },
    {
      id: "contact",
      title: "Contact us",
      body: (
        <p>
          Questions about these terms: email {mail}, call <a href={`tel:+${company.phoneRaw}`}>{company.phone}</a>, write
          to {company.name}, {company.address}, or use our <Link href="/contact">contact page</Link>.
        </p>
      ),
    },
  ];

  return (
    <FxShell company={company} services={services} whatsappHref={whatsappHref}>
      <PageHero
        crumbs={[{ label: "Terms of Service" }]}
        hud="Legal · Terms"
        title={<>The ground <span className="grad">rules.</span></>}
        lede="The terms that apply when you use this website. Work we do for clients is covered by a separate written agreement."
      />
      <LegalDoc
        updated={UPDATED}
        updatedIso={UPDATED_ISO}
        sections={sections}
        intro={
          <div className="legal-note">
            <p>
              <strong>In short:</strong> use the site lawfully, treat its content as general information rather than
              advice, and rely only on what we agree with you in writing. Nigerian law applies.
            </p>
          </div>
        }
      />
    </FxShell>
  );
}
