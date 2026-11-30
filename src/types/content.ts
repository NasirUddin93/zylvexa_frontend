import type { LucideIcon } from "lucide-react";

export type Feature = {
  title: string;
  description: string;
  icon?: LucideIcon;
};

/** A short, muted, looping clip with its poster frame (paths under /public). */
export type VideoMedia = {
  video: string;
  poster: string;
  /** Describes what the clip shows, for screen readers. */
  alt: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  summary: string;
  description: string;
  icon: LucideIcon;
  highlights: string[];
  features: Feature[];
  modules: string[];
  idealFor: string[];
  integrations: string[];
  faqs: Faq[];
  media?: VideoMedia;
};

export type Service = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
  process: Feature[];
  technologies: string[];
  faqs: Faq[];
  media?: VideoMedia;
};

export type Industry = {
  slug: string;
  name: string;
  summary: string;
  icon: LucideIcon;
  challenges: string[];
  solutions: string[];
  products: string[];
  image?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  summary: string;
  challenge: string;
  solution: string[];
  outcomes: string[];
  products: string[];
  services: string[];
  image?: string;
};

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  category: string;
  readingMinutes: number;
  /** Optional cover image path under /public. */
  image?: string;
};

export type NavItem = {
  title: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
};

export type NavGroup = {
  title: string;
  href: string;
  items: NavItem[];
};
