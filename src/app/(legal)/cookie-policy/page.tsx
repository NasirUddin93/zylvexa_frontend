import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { LegalDraftNotice } from "../legal-notice";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description: "How Zylvexa uses cookies and similar technologies.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <h1>Cookie Policy</h1>
      <p className="lead">Last updated: November 30, 2026</p>
      <LegalDraftNotice />
      <p>This policy explains how {siteConfig.name} uses cookies and similar technologies on this website.</p>
      <h2>Essential technologies</h2>
      <p>
        Our content delivery and security provider (Cloudflare) may set strictly necessary cookies to protect the
        website from abuse. We store your analytics choice in your browser&apos;s local storage so we don&apos;t ask
        again. These do not require consent.
      </p>
      <h2>Analytics cookies (optional)</h2>
      <p>
        With your consent, we use Google Analytics 4 to understand how visitors use the website. Analytics scripts are
        not loaded until you select &quot;Accept analytics&quot;, and IP anonymization is enabled.
      </p>
      <h2>Managing your choice</h2>
      <p>
        You can change your choice at any time by clearing this site&apos;s data in your browser; the consent banner
        will appear again on your next visit. You can also block cookies through your browser settings.
      </p>
      <h2>Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
      </p>
    </>
  );
}
