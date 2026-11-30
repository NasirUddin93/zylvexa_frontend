import { BrainCircuit, Cloud, CodeXml, Globe, Plug, Smartphone } from "lucide-react";
import { clip } from "./media";
import type { Service } from "@/types/content";

export const services: Service[] = [
  {
    slug: "custom-software",
    name: "Custom Software Development",
    tagline: "Software engineered around how your business actually works.",
    summary:
      "Tailor-made business applications, internal tools and SaaS platforms built for reliability and long-term maintainability.",
    description:
      "When off-the-shelf software forces you to change the way you work, we build software that fits. From discovery to launch and beyond, our team designs, engineers and supports applications that solve real operational problems.",
    icon: CodeXml,
    media: clip("custom-software", "Developers writing and testing code on multiple screens."),
    deliverables: [
      "Business process analysis and solution design",
      "Web and mobile application development",
      "SaaS platform architecture",
      "Legacy system modernization",
      "Quality assurance and automated testing",
      "Ongoing maintenance and support",
    ],
    process: [
      { title: "Discover", description: "Understand goals, users, workflows and constraints." },
      { title: "Design", description: "Define architecture, user experience and delivery plan." },
      { title: "Build", description: "Iterative development with regular demos and feedback." },
      { title: "Launch & support", description: "Deploy, monitor, train your team and keep improving." },
    ],
    technologies: ["TypeScript", "React & Next.js", "Node.js", "Laravel & PHP", "PostgreSQL & MySQL", "Docker"],
    faqs: [
      {
        question: "How long does a custom software project take?",
        answer:
          "Smaller tools can launch in a few weeks; larger platforms are delivered in phases over several months. We agree on milestones up front.",
      },
      {
        question: "Who owns the source code?",
        answer:
          "Ownership terms are agreed in the contract. For custom projects, clients typically own the delivered code.",
      },
    ],
  },
  {
    slug: "web-development",
    name: "Web Development",
    tagline: "Fast, secure websites and web applications that convert.",
    summary:
      "Corporate websites, marketing sites, portals and web applications built for performance, accessibility and search visibility.",
    description:
      "Your website is often the first conversation with a customer. We build fast, accessible and search-friendly websites and web applications that represent your brand professionally and generate real business results.",
    icon: Globe,
    media: clip("web-development", "A content management dashboard for an enterprise web application."),
    deliverables: [
      "Corporate and marketing websites",
      "Customer and partner portals",
      "Progressive web applications",
      "Technical SEO and Core Web Vitals optimization",
      "Accessibility improvements",
      "Content management integration",
    ],
    process: [
      { title: "Strategy", description: "Clarify audience, goals, content and success metrics." },
      { title: "UX & design", description: "Wireframes and visual design aligned with your brand." },
      { title: "Development", description: "Performance-first engineering with modern frameworks." },
      { title: "Launch & grow", description: "SEO, analytics and continuous optimization." },
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Headless CMS", "Node.js", "Cloudflare"],
    faqs: [
      {
        question: "Will my website be mobile friendly?",
        answer: "Yes. Every site we build is responsive and tested on phones, tablets and desktops.",
      },
      {
        question: "Can we update content ourselves?",
        answer: "Yes. We can integrate a content management system so your team can update pages without a developer.",
      },
    ],
  },
  {
    slug: "api-integration",
    name: "API Integration",
    tagline: "Connect your systems so data flows where it is needed.",
    summary:
      "Integrations between ERPs, POS, e-commerce, payment gateways, logistics providers and third-party platforms.",
    description:
      "Disconnected systems create manual work and errors. We design and build robust integrations and APIs that keep your applications in sync — securely, reliably and with proper monitoring.",
    icon: Plug,
    media: clip("api-integration", "An animated network of connected data nodes."),
    deliverables: [
      "REST and webhook API design",
      "Payment gateway integration",
      "Courier and logistics integration",
      "ERP, POS and e-commerce synchronization",
      "Data migration and transformation",
      "Integration monitoring and alerting",
    ],
    process: [
      { title: "Map", description: "Identify systems, data ownership and synchronization rules." },
      { title: "Design", description: "Define contracts, authentication, error handling and retries." },
      { title: "Implement", description: "Build and test integrations against sandbox environments." },
      { title: "Monitor", description: "Observe, alert and handle failures before they become problems." },
    ],
    technologies: ["REST", "Webhooks", "OAuth 2.0", "Message queues", "Node.js", "PHP"],
    faqs: [
      {
        question: "Can you integrate with a system that has no public API?",
        answer:
          "Often yes — through file exchange, database connectors or vendor partnerships. We assess the safest option during discovery.",
      },
      {
        question: "How do you keep integrations secure?",
        answer:
          "We use least-privilege credentials, encrypted transport, secret management and audit logging for every integration.",
      },
    ],
  },
  {
    slug: "cloud-solutions",
    name: "Cloud & Infrastructure",
    tagline: "Reliable, secure infrastructure that scales with your business.",
    summary:
      "Cloud migration, server management, networking, security and monitoring for business-critical applications.",
    description:
      "We help you run software reliably — on AWS, Azure, a VPS or your own servers. From cloud migration and Linux/Windows server administration to network design, security audits and 24/7 uptime monitoring, we build and operate infrastructure you can trust.",
    icon: Cloud,
    media: clip("cloud-solutions", "Engineers working in a server room with network racks and monitoring screens."),
    deliverables: [
      "Cloud migration (AWS, Azure, VPS)",
      "Linux and Windows server administration",
      "Enterprise network design and implementation",
      "Firewall management and penetration testing",
      "Docker containerization and CI/CD pipelines",
      "24/7 uptime monitoring, backup and disaster recovery",
    ],
    process: [
      { title: "Assess", description: "Review current infrastructure, costs and risks." },
      { title: "Architect", description: "Design a secure, scalable and cost-effective target setup." },
      { title: "Migrate", description: "Move workloads with minimal downtime and clear rollback plans." },
      { title: "Operate", description: "Monitor, patch, back up and optimize continuously." },
    ],
    technologies: ["AWS", "Azure", "Docker", "Nginx", "Linux", "Windows Server", "GitHub Actions", "Cloudflare"],
    faqs: [
      {
        question: "Do you work with our existing hosting provider?",
        answer: "Yes. We work with major cloud providers as well as VPS and dedicated server hosts.",
      },
      {
        question: "Can you reduce our hosting costs?",
        answer:
          "Often. Right-sizing resources, containerization and caching typically reduce cost while improving performance.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    tagline: "iOS and Android apps that put your business in your customers' hands.",
    summary:
      "Cross-platform and native mobile apps for customers, staff and field teams, connected to your existing systems.",
    description:
      "We design and build mobile apps that are fast, intuitive and connected to your back office — from customer-facing shopping and booking apps to staff, teacher and field-team tools that work on the go.",
    icon: Smartphone,
    media: clip("mobile-app-development", "Administrators, teachers and guardians using a mobile app on their phones."),
    deliverables: [
      "iOS and Android apps from one codebase",
      "Customer, staff and guardian portals",
      "Offline support and push notifications",
      "Payment and SMS integration",
      "API and back-end development",
      "App Store and Google Play publishing",
    ],
    process: [
      { title: "Discover", description: "Define users, journeys and the features that matter most." },
      { title: "Design", description: "Prototype screens and validate them with real users." },
      { title: "Build", description: "Iterative development with test builds on real devices." },
      { title: "Launch & maintain", description: "Store submission, monitoring and regular updates." },
    ],
    technologies: ["React Native", "TypeScript", "Node.js", "Laravel", "REST & GraphQL", "Firebase"],
    faqs: [
      {
        question: "Do you build for both iOS and Android?",
        answer:
          "Yes. We usually build cross-platform so one codebase serves both, and use native code where a feature needs it.",
      },
      {
        question: "Can the app connect to our existing software?",
        answer:
          "Yes. Apps connect to your POS, ERP or other systems through secure APIs, so data stays consistent everywhere.",
      },
    ],
  },
  {
    slug: "ai-data-solutions",
    name: "AI & Data Solutions",
    tagline: "Turn business data into forecasts, insights and automation.",
    summary: "Predictive analytics, dashboards and AI assistants built into your ERP, CRM and operational systems.",
    description:
      "Most businesses already hold valuable data in their sales, inventory and finance systems. We turn it into action — with demand forecasting, predictive reordering, interactive dashboards and AI assistants that analyze trends and suggest next steps.",
    icon: BrainCircuit,
    media: clip("ai-data-solutions", "Analytics dashboards and data-driven decisions in logistics and healthcare."),
    deliverables: [
      "Demand forecasting and predictive inventory",
      "Business intelligence dashboards",
      "AI business assistants for ERP and CRM",
      "Machine learning models for your data",
      "Data pipelines and warehousing",
      "Process automation",
    ],
    process: [
      { title: "Assess", description: "Review your data sources, quality and business questions." },
      { title: "Prototype", description: "Build a focused model or dashboard and measure its value." },
      { title: "Integrate", description: "Embed insights and automation into the tools your team uses." },
      { title: "Improve", description: "Monitor accuracy and retrain as your business changes." },
    ],
    technologies: ["Python", "scikit-learn", "PostgreSQL", "Data pipelines", "LLM APIs", "BI dashboards"],
    faqs: [
      {
        question: "Do we need a lot of data to start?",
        answer:
          "Not necessarily. Many forecasting and reporting use cases work well with the sales and inventory history you already have.",
      },
      {
        question: "Is our data kept private?",
        answer:
          "Yes. Data stays in infrastructure you control or approve, access is restricted by role, and nothing is shared without your consent.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
