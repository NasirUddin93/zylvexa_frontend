import type { BlogPostMeta } from "@/types/content";

/**
 * Blog registry. Each entry must have a matching `<slug>.mdx` file in this folder.
 * Posts are sorted newest first.
 */
const posts: BlogPostMeta[] = [
  {
    slug: "choosing-the-right-pos-system",
    title: "How to choose the right POS system for a growing business",
    description:
      "A practical checklist for evaluating point-of-sale software: inventory, multi-branch support, offline resilience, reporting and integrations.",
    date: "2026-11-20",
    author: "Zylvexa Team",
    category: "Retail",
    readingMinutes: 6,
    image: "/media/posters/pos.jpg",
  },
  {
    slug: "erp-implementation-in-phases",
    title: "Why a phased ERP implementation reduces risk",
    description:
      "Rolling out an ERP module by module helps teams adopt new processes, protects data quality and delivers value sooner.",
    date: "2026-11-10",
    author: "Zylvexa Team",
    category: "Operations",
    readingMinutes: 5,
    image: "/media/posters/erp.jpg",
  },
  {
    slug: "connected-hotel-operations",
    title: "Connected hotel operations: from reservation to check-out",
    description:
      "How a property management system links reservations, housekeeping, restaurant billing and accounts into a single guest journey.",
    date: "2026-10-28",
    author: "Zylvexa Team",
    category: "Hospitality",
    readingMinutes: 5,
  },
  // Posts below were first published on the Globix Tech website (Zylvexa's former name).
  {
    slug: "strategic-it-consulting-roi",
    title: "Maximizing ROI: why your business needs strategic IT consulting",
    description:
      "Professional IT advice isn't just an expense; it's a strategic investment. See how the right technology roadmap drives business growth.",
    date: "2024-05-29",
    author: "Zylvexa Consulting Team",
    category: "Consulting",
    readingMinutes: 4,
    image: "/media/posters/connected-workflow.jpg",
  },
  {
    slug: "custom-ecommerce-vs-saas",
    title: "Custom e-commerce vs. SaaS: which is right for your business?",
    description:
      "Choosing between a custom-built store and a platform like Shopify? We break down the pros and cons to help you scale effectively.",
    date: "2024-05-28",
    author: "Nasir Uddin",
    category: "E-commerce",
    readingMinutes: 5,
    image: "/media/posters/ecommerce.jpg",
  },
  {
    slug: "why-school-needs-management-system",
    title: "Why your school needs a management system",
    description:
      "How automating administrative work saves time, reduces errors and improves communication for educational institutions.",
    date: "2024-05-15",
    author: "Nasir Uddin",
    category: "Education",
    readingMinutes: 4,
    image: "/media/industries/education.jpg",
  },
  {
    slug: "inventory-software-features",
    title: "Top 5 features to look for in inventory management software",
    description:
      "The right inventory system can make or break a retail business. Here are the must-have features you shouldn't ignore.",
    date: "2024-04-20",
    author: "Zylvexa Team",
    category: "Retail",
    readingMinutes: 3,
    image: "/media/industries/distribution.jpg",
  },
];

export const blogPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function getBlogPost(slug: string): BlogPostMeta | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
