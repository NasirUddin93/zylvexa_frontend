import { BookOpen, Briefcase, CircleHelp, FileText, Info, Mail, Newspaper } from "lucide-react";
import { products } from "@/config/products";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import type { NavGroup, NavItem } from "@/types/content";

export const mainNav: NavGroup[] = [
  {
    title: "Products",
    href: "/products",
    items: products.map((product) => ({
      title: product.shortName,
      href: `/products/${product.slug}`,
      description: product.tagline,
      icon: product.icon,
    })),
  },
  {
    title: "Solutions",
    href: "/industries",
    items: industries.map((industry) => ({
      title: industry.name,
      href: `/industries#${industry.slug}`,
      description: industry.summary,
      icon: industry.icon,
    })),
  },
  {
    title: "Services",
    href: "/services",
    items: services.map((service) => ({
      title: service.name,
      href: `/services/${service.slug}`,
      description: service.tagline,
      icon: service.icon,
    })),
  },
  {
    title: "Resources",
    href: "/blog",
    items: [
      { title: "Blog", href: "/blog", description: "Insights on software and digital operations.", icon: Newspaper },
      {
        title: "Case Studies",
        href: "/case-studies",
        description: "How we solve real business problems.",
        icon: FileText,
      },
      { title: "FAQs", href: "/faq", description: "Answers to common questions.", icon: CircleHelp },
      { title: "Documentation", href: "/docs", description: "Product guides and technical resources.", icon: BookOpen },
    ],
  },
  {
    title: "Company",
    href: "/about",
    items: [
      { title: "About Us", href: "/about", description: "Who we are and what drives us.", icon: Info },
      {
        title: "Careers",
        href: "/careers",
        description: "Build the future of business software with us.",
        icon: Briefcase,
      },
      { title: "Contact", href: "/contact", description: "Talk to our team.", icon: Mail },
    ],
  },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Products",
    items: products.map((product) => ({ title: product.shortName, href: `/products/${product.slug}` })),
  },
  {
    title: "Services",
    items: services.map((service) => ({ title: service.name, href: `/services/${service.slug}` })),
  },
  {
    title: "Company",
    items: [
      { title: "About Us", href: "/about" },
      { title: "Our Mission", href: "/about#mission" },
      { title: "Careers", href: "/careers" },
      { title: "Contact", href: "/contact" },
      { title: "Get a Quote", href: "/get-a-quote" },
    ],
  },
  {
    title: "Resources",
    items: [
      { title: "Blog", href: "/blog" },
      { title: "Case Studies", href: "/case-studies" },
      { title: "Industries", href: "/industries" },
      { title: "FAQs", href: "/faq" },
      { title: "Documentation", href: "/docs" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { title: "Privacy Policy", href: "/privacy-policy" },
  { title: "Terms of Service", href: "/terms-of-service" },
  { title: "Cookie Policy", href: "/cookie-policy" },
];
