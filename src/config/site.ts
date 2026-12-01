/**
 * Central company configuration. Update values here rather than in components.
 */
export const siteConfig = {
  name: "Zylvexa",
  legalName: "Zylvexa",
  /** Previous brand name, kept for search engines and returning customers. */
  formerName: "Globix Tech",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zylvexa.com",
  tagline: "Intelligent Software. Smarter Businesses. Unlimited Possibilities.",
  /** Brand slogan from the official logo lockup. */
  slogan: "Engineering Intelligent Business Solutions.",
  description:
    "Zylvexa builds intelligent, scalable software solutions that simplify business operations, connect workflows and accelerate digital transformation.",
  keywords: [
    "business management software",
    "POS software",
    "ERP software development",
    "hotel management software",
    "school management software",
    "custom software development",
    "e-commerce development",
    "business automation",
  ],
  contact: {
    // TODO: confirm the real mailboxes before launch.
    email: "hello@zylvexa.com",
    salesEmail: "sales@zylvexa.com",
    careersEmail: "careers@zylvexa.com",
    // From the previous Globix Tech website. Leave a field empty to hide it.
    phone: "+880 1707-568468",
    /** WhatsApp number in international format, digits only (wa.me links). Leave empty to hide the chat button. */
    whatsapp: "8801707568468",
    address: "Uttara, Dhaka, Bangladesh",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  /** Social profiles. Only filled entries are rendered. */
  social: {
    facebook: "https://www.facebook.com/zylvexa",
    linkedin: "https://www.linkedin.com/company/zylvexa/",
    github: "",
    x: "",
  },
  locale: "en_US",
} as const;

export type SiteConfig = typeof siteConfig;
