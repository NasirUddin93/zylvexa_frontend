import {
  Compass,
  BadgeDollarSign,
  CalendarClock,
  Headphones,
  Handshake,
  Layers,
  Lightbulb,
  Lock,
  Rocket,
  ShieldCheck,
  Target,
  Eye,
} from "lucide-react";
import type { Faq, Feature } from "@/types/content";

export const mission = {
  mission:
    "To build reliable, scalable and easy-to-use software that lets businesses of every size operate with enterprise efficiency.",
  vision:
    "To become a trusted global technology partner, recognized for engineering excellence, rock-solid security and commitment to our clients.",
};

export const values: Feature[] = [
  {
    title: "Customer first",
    description: "We measure success by the outcomes our clients achieve, not by features shipped.",
    icon: Handshake,
  },
  {
    title: "Engineering excellence",
    description: "Clean architecture, automated testing and secure practices are part of every project.",
    icon: Layers,
  },
  {
    title: "Transparency",
    description: "Clear scope, honest timelines and regular communication from day one.",
    icon: Eye,
  },
  {
    title: "Continuous innovation",
    description: "We invest in modern technology so our clients benefit from what's next.",
    icon: Lightbulb,
  },
];

export const whyChooseUs: Feature[] = [
  {
    title: "Product + services under one roof",
    description: "Start with proven products and extend them with custom development — no juggling multiple vendors.",
    icon: Layers,
  },
  {
    title: "Built for scale",
    description: "Modern, cloud-ready architecture that grows from a single location to many.",
    icon: Rocket,
  },
  {
    title: "Security by default",
    description: "Role-based access, encryption, audit trails and secure infrastructure practices.",
    icon: ShieldCheck,
  },
  {
    title: "Transparent pricing",
    description: "Enterprise-quality engineering at competitive prices, with clear costing and no hidden fees.",
    icon: BadgeDollarSign,
  },
  {
    title: "On-time delivery",
    description: "Agreed milestones and regular demos so your system goes live when you planned.",
    icon: CalendarClock,
  },
  {
    title: "Dedicated support",
    description: "Training, maintenance, security patches and responsive support long after launch.",
    icon: Headphones,
  },
];

/**
 * Company track record, carried over from the previous Globix Tech website.
 * TODO(content): confirm these figures are current before launch.
 */
export const companyStats = [
  { value: "5+", label: "Years of experience" },
  { value: "100+", label: "Projects delivered" },
  { value: "80+", label: "Clients served" },
];

/**
 * Leadership message, carried over from the Globix Tech website with the brand
 * name updated to Zylvexa. TODO(content): have the CEO approve the final wording.
 */
export const ceoMessage = {
  name: "Syed Mominul Islam",
  role: "CEO & Founder",
  quote:
    "At Zylvexa, we believe technology should empower businesses, not complicate them. Our mission is to deliver smart, affordable and world-class software solutions that help businesses grow and compete globally.",
  body: "Since our founding in Uttara, Dhaka, we've been committed to understanding the real-world operational challenges of SMEs and enterprises. We don't just build software — we build lasting technology partnerships.",
};

export const processSteps: Feature[] = [
  { title: "Discover", description: "We learn your goals, processes and challenges in depth.", icon: Compass },
  { title: "Plan", description: "We define scope, architecture and a realistic delivery roadmap.", icon: Target },
  { title: "Build", description: "We deliver in iterations with demos, testing and your feedback.", icon: Layers },
  { title: "Launch & grow", description: "We deploy, train your team and keep improving together.", icon: Rocket },
];

export const capabilities = [
  "Cloud-ready architecture",
  "Role-based access control",
  "Real-time dashboards",
  "REST APIs & webhooks",
  "Multi-branch & multi-company",
  "Automated backups",
  "Audit trails",
  "Mobile-friendly interfaces",
];

export const technologies = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Laravel",
  "Vue.js",
  "PostgreSQL",
  "MySQL",
  "Docker",
  "AWS",
  "Cloudflare",
];

export const securityPractices: Feature[] = [
  { title: "Encrypted in transit", description: "HTTPS everywhere with modern TLS.", icon: Lock },
  { title: "Least privilege", description: "Granular roles and permissions by default.", icon: ShieldCheck },
  { title: "Audited changes", description: "Traceable activity for sensitive operations.", icon: Eye },
];

export const generalFaqs: Faq[] = [
  {
    question: "What does Zylvexa do?",
    answer:
      "Zylvexa builds business software products — POS, ERP, e-commerce, hotel management and school management — and provides custom software, web and mobile development, API integration, AI and data, and cloud and infrastructure services.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We work remotely with clients across time zones, with clear communication schedules and documented processes.",
  },
  {
    question: "Do we need to buy our own servers?",
    answer:
      "No. Our products run in the cloud — you only need an internet connection and a computer or phone. On-premise deployment is available when regulation or connectivity requires it.",
  },
  {
    question: "Can your products be customized?",
    answer:
      "Yes. Our products are built on a modular architecture, and our engineering team can extend them with custom features and integrations.",
  },
  {
    question: "How do you price projects?",
    answer:
      "Products are licensed by subscription or one-time license depending on deployment. Custom work is priced per project or as a dedicated team. Request a quote for a tailored proposal.",
  },
  {
    question: "Do you provide training and support?",
    answer:
      "Yes. Every implementation includes onboarding and training, with ongoing support plans available after launch.",
  },
  {
    question: "Where is my data hosted?",
    answer:
      "We host on reputable cloud and VPS providers and can deploy in a region that suits your compliance requirements, or on your own infrastructure.",
  },
];

// TODO(content): replace with genuinely open positions (or an empty list) before launch.
export const openRoles = [
  {
    title: "Full-Stack Engineer (TypeScript / Next.js)",
    type: "Full-time",
    location: "Remote / Hybrid",
    summary: "Build product features and customer projects across our web stack.",
  },
  {
    title: "Backend Engineer (Laravel / PHP)",
    type: "Full-time",
    location: "Remote / Hybrid",
    summary: "Design and scale the APIs and services behind our ERP and POS products.",
  },
  {
    title: "UI/UX Designer",
    type: "Full-time",
    location: "Remote / Hybrid",
    summary: "Shape clear, efficient interfaces for complex business workflows.",
  },
];
