import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { LegalDraftNotice } from "../legal-notice";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: "Terms governing the use of the Zylvexa website.",
  path: "/terms-of-service",
});

export default function TermsPage() {
  return (
    <>
      <h1>Terms of Service</h1>
      <p className="lead">Last updated: November 30, 2026</p>
      <LegalDraftNotice />
      <p>
        These terms govern your use of the {siteConfig.name} website. By using the website you agree to these terms.
        Separate agreements govern the use of our software products and services.
      </p>
      <h2>Use of the website</h2>
      <p>
        You may use this website for lawful purposes only. You must not attempt to disrupt, probe or gain unauthorized
        access to the website or its infrastructure, or submit content that is unlawful or malicious.
      </p>
      <h2>Intellectual property</h2>
      <p>
        The website content, including text, graphics, logos and software, is owned by {siteConfig.name} or its
        licensors and is protected by intellectual property laws.
      </p>
      <h2>Information on the website</h2>
      <p>
        We aim to keep information accurate but provide it for general purposes without warranties. Product features,
        availability and pricing may change and are confirmed in individual proposals and agreements.
      </p>
      <h2>Third-party links</h2>
      <p>We are not responsible for the content or practices of third-party websites linked from this site.</p>
      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, {siteConfig.name} is not liable for indirect or consequential losses arising
        from use of the website.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to{" "}
        <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
      </p>
    </>
  );
}
