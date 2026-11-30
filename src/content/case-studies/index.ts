import type { CaseStudy } from "@/types/content";

/**
 * Selected deployments, carried over from the previous Globix Tech website.
 * Client names are withheld; figures are as published there.
 * TODO(content): confirm figures and get client approval before naming anyone.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "school-management-dhaka",
    image: "/media/industries/education.jpg",
    title: "A complete school management system for 2,000+ students",
    client: "Leading school in Dhaka",
    industry: "Education",
    summary: "Attendance, exams, fee payments and a parent portal for a school managing more than 2,000 students.",
    challenge:
      "Attendance, results and fee records were handled manually across departments, creating heavy administrative workload and slow communication with parents.",
    solution: [
      "Digital admissions and complete student profiles",
      "Class and subject attendance from teachers' phones, with absentee SMS alerts",
      "Mark entry, automatic GPA calculation and digital report cards",
      "Online fee payment with automatic receipts and a parent portal",
    ],
    outcomes: [
      "2,000+ students managed in one system",
      "Parents receive attendance, results and notices in real time",
      "Significantly reduced administrative workload",
    ],
    products: ["school-management"],
    services: ["web-development", "mobile-app-development"],
  },
  {
    slug: "multi-vendor-marketplace",
    image: "/media/posters/ecommerce.jpg",
    title: "A multi-vendor marketplace processing ৳2 crore+ in transactions",
    client: "E-commerce marketplace",
    industry: "Retail",
    summary:
      "A full-featured marketplace for 50+ vendors with mobile wallet payments, real-time inventory and seller analytics.",
    challenge:
      "The business needed to onboard many independent sellers onto one storefront while keeping stock accurate and payments simple for local customers.",
    solution: [
      "Multi-vendor storefront with seller onboarding and dashboards",
      "bKash and Nagad payment integration alongside cards",
      "Real-time inventory synchronized across vendors",
      "Seller analytics for sales, orders and payouts",
    ],
    outcomes: [
      "50+ vendors selling on one platform",
      "৳2 crore+ in transactions processed",
      "Accurate, real-time stock for every seller",
    ],
    products: ["ecommerce"],
    services: ["api-integration"],
  },
  {
    slug: "hospital-pharmacy-erp",
    image: "/media/industries/healthcare.jpg",
    title: "Hospital and pharmacy ERP for a 100-bed hospital",
    client: "100-bed hospital",
    industry: "Healthcare",
    summary:
      "A hospital management system covering electronic health records, appointments, billing and pharmacy synchronization.",
    challenge:
      "Patient records, appointments, billing and pharmacy stock were managed in separate places, slowing down care and making billing error-prone.",
    solution: [
      "Electronic health records for every patient",
      "Appointment scheduling for doctors and departments",
      "Integrated billing across services",
      "Pharmacy stock synchronized with prescriptions and billing",
    ],
    outcomes: [
      "100+ beds managed from one platform",
      "Single patient record shared across departments",
      "Pharmacy and billing kept in sync automatically",
    ],
    products: ["erp"],
    services: ["custom-software"],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
