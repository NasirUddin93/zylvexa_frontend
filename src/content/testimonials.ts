/**
 * Client testimonials, quoted verbatim from the previous Globix Tech website
 * (Zylvexa's former name). TODO(content): confirm each client is happy to
 * remain quoted under the new brand.
 */
export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Md. Kamal Hossain",
    role: "Principal, Dhaka International School",
    quote:
      "GlobixTech's School Management System reduced our administrative workload by 60%. The team understood our needs perfectly and delivered a solution that works seamlessly for our 2,000+ students.",
  },
  {
    name: "Fatima Rahman",
    role: "CEO, ShopBD E-commerce",
    quote:
      "Our online sales increased by 45% within 3 months of launching the e-commerce platform built by GlobixTech. Their support team is always responsive and helpful.",
  },
  {
    name: "Ahmed Iqbal",
    role: "Director, TechFlow Solutions Ltd.",
    quote:
      "Professional team with excellent technical expertise. They delivered our custom ERP system on time and within budget. Highly recommended for any enterprise looking for reliable software solutions in Bangladesh.",
  },
];
