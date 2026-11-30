import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { LegalDraftNotice } from "../legal-notice";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Zylvexa collects, uses and protects personal information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="lead">Last updated: November 30, 2026</p>
      <LegalDraftNotice />
      <p>
        {siteConfig.name} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains what personal
        information we collect through {siteConfig.url.replace("https://", "")}, how we use it and the choices you have.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Information you provide:</strong> when you submit our contact or quote forms we collect your name,
          email address and, optionally, your company, phone number, country and the details of your inquiry.
        </li>
        <li>
          <strong>Usage information:</strong> if you accept analytics cookies, we use Google Analytics to collect
          aggregated information about how visitors use the website. See our{" "}
          <Link href="/cookie-policy">Cookie Policy</Link>.
        </li>
        <li>
          <strong>Technical information:</strong> our hosting and security providers process IP addresses and request
          data to deliver the website and protect it from abuse.
        </li>
      </ul>
      <h2>How we use information</h2>
      <ul>
        <li>To respond to inquiries and prepare proposals you request.</li>
        <li>To operate, secure and improve our website.</li>
        <li>To comply with legal obligations.</li>
      </ul>
      <p>
        We do not sell personal information and we do not use inquiry details for unrelated marketing without consent.
      </p>
      <h2>Service providers</h2>
      <p>
        We use trusted providers to run the website, including our hosting provider, Cloudflare (content delivery and
        security), Resend (email delivery) and, with your consent, Google Analytics. They process data on our behalf
        under appropriate safeguards.
      </p>
      <h2>Retention</h2>
      <p>
        We keep inquiry information only as long as needed to respond and maintain business records, then delete it.
      </p>
      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, delete or restrict the use of your
        personal information, and to withdraw consent. To make a request, email{" "}
        <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
      </p>
      <h2>Security</h2>
      <p>
        We use encryption in transit, access controls and secure infrastructure practices to protect information. No
        method of transmission is completely secure, but we work to protect your data.
      </p>
      <h2>Changes</h2>
      <p>We may update this policy and will revise the date above when we do.</p>
    </>
  );
}
