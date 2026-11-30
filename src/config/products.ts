import {
  BarChart3,
  BedDouble,
  Boxes,
  Building2,
  CalendarCheck,
  ConciergeBell,
  CreditCard,
  Factory,
  LayoutDashboard,
  Package,
  Receipt,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Store,
  Tags,
  Truck,
  Users,
  Wallet,
  Hotel,
  BookOpenCheck,
  ClipboardCheck,
  GraduationCap,
  IdCard,
  MessageSquareText,
  TrendingUp,
  WifiOff,
} from "lucide-react";
import { clip } from "@/content/media";
import type { Product } from "@/types/content";

export const products: Product[] = [
  {
    slug: "pos",
    name: "Zylvexa POS",
    shortName: "POS Software",
    category: "Retail & hospitality",
    tagline: "Fast, reliable point of sale for every counter and every branch.",
    summary:
      "A modern point-of-sale platform for retail stores, restaurants and multi-branch businesses, with real-time inventory and reporting.",
    description:
      "Zylvexa POS helps businesses sell faster and stay in control. Process sales, manage inventory across branches, track staff performance and understand your numbers in real time — from a single counter to a nationwide chain.",
    icon: ShoppingCart,
    media: clip(
      "pos",
      "Cashiers in a café, pharmacy and shops checking out customers with a POS terminal and card payments.",
    ),
    highlights: [
      "Quick checkout with barcode and touch support",
      "Real-time stock across all branches",
      "Offline mode keeps you selling when the internet drops",
      "Multi-register support with instant thermal receipt printing",
    ],
    features: [
      {
        title: "Lightning-fast checkout",
        description: "Barcode scanning, quick keys, split payments, discounts and receipts designed for busy counters.",
        icon: Receipt,
      },
      {
        title: "Multi-branch inventory",
        description: "Track stock levels, transfers and reorder points across every store and warehouse in real time.",
        icon: Boxes,
      },
      {
        title: "Offline mode",
        description:
          "Keep checking out customers during connectivity drops; sales sync safely once you are back online.",
        icon: WifiOff,
      },
      {
        title: "Predictive reordering",
        description:
          "Forecasts from historical sales warn you before stock-outs and draft purchase orders for your suppliers.",
        icon: TrendingUp,
      },
      {
        title: "Customer & loyalty",
        description:
          "Customer profiles, loyalty programs and instant SMS or email invoices that keep shoppers coming back.",
        icon: Users,
      },
      {
        title: "Payments",
        description:
          "Cash, cards and mobile wallets such as bKash and Nagad, with split tenders and accurate end-of-day reconciliation.",
        icon: CreditCard,
      },
      {
        title: "Reports & analytics",
        description: "Sales, margin, product and staff performance dashboards that turn transactions into decisions.",
        icon: BarChart3,
      },
      {
        title: "Secure by design",
        description:
          "Granular permissions, audit trails and encrypted data to protect your business and your customers.",
        icon: ShieldCheck,
      },
    ],
    modules: [
      "Sales & checkout",
      "Inventory, barcodes & batch tracking",
      "Stock transfers & reorder alerts",
      "Purchasing & suppliers",
      "Customers & loyalty",
      "Promotions & pricing",
      "Shift & cash management",
      "Reporting & analytics",
      "User roles & permissions",
    ],
    idealFor: ["Retail stores", "Supermarkets", "Restaurants & cafés", "Pharmacies", "Multi-branch chains"],
    integrations: [
      "Accounting software",
      "Card & mobile wallet payments",
      "Barcode scanners & thermal printers",
      "SMS gateways",
      "E-commerce storefronts",
    ],
    faqs: [
      {
        question: "Can Zylvexa POS run across multiple branches?",
        answer:
          "Yes. Each branch has its own counters and stock while head office sees consolidated sales, inventory and reports in real time.",
      },
      {
        question: "What happens if the internet goes down?",
        answer:
          "Zylvexa POS keeps working in offline mode. Sales are stored locally and synchronized automatically when the connection returns.",
      },
      {
        question: "What hardware does it support?",
        answer:
          "Standard barcode scanners, thermal receipt printers, cash drawers and touch screens. We help you choose hardware that fits your budget.",
      },
      {
        question: "Can it be customized for our workflow?",
        answer:
          "Yes. Our engineering team can tailor fields, reports, approval flows and integrations to match how your business operates.",
      },
    ],
  },
  {
    slug: "erp",
    name: "Zylvexa ERP",
    shortName: "ERP Software",
    category: "Operations & finance",
    tagline: "One connected platform for finance, inventory, sales and people.",
    summary:
      "A modular ERP that connects accounting, procurement, inventory, sales and HR so your teams work from a single source of truth.",
    description:
      "Zylvexa ERP replaces disconnected spreadsheets and tools with one integrated system. Start with the modules you need today and add more as you grow — every module shares the same data, permissions and reporting.",
    icon: Building2,
    media: clip("erp", "Teams reviewing live ERP dashboards across office and warehouse."),
    highlights: [
      "Modular — adopt only what you need",
      "Single source of truth for every department",
      "Approval workflows and audit trails",
      "Role-based dashboards for leadership",
    ],
    features: [
      {
        title: "Finance & accounting",
        description:
          "General ledger, payables, receivables, banking, VAT and financial statements with full traceability.",
        icon: Wallet,
      },
      {
        title: "Procurement",
        description:
          "Requisitions, purchase orders, supplier management and approvals that keep spending under control.",
        icon: Truck,
      },
      {
        title: "Inventory & warehousing",
        description: "Multi-location stock, batch and serial tracking, valuation and transfers in one place.",
        icon: Package,
      },
      {
        title: "Manufacturing",
        description: "Bills of materials, production orders and costing for businesses that make what they sell.",
        icon: Factory,
      },
      {
        title: "HR & payroll",
        description: "Employee records, attendance, leave and payroll connected to your finance module.",
        icon: Users,
      },
      {
        title: "Executive dashboards",
        description: "Live KPIs across departments so leadership can act on facts instead of month-end reports.",
        icon: LayoutDashboard,
      },
    ],
    modules: [
      "Accounting & finance",
      "Sales & CRM",
      "Supply chain & procurement",
      "Inventory & warehouse",
      "Manufacturing",
      "HR & payroll",
      "Projects",
      "Business intelligence",
    ],
    idealFor: ["Distributors & wholesalers", "Manufacturers", "Growing SMEs", "Multi-company groups"],
    integrations: ["Banks & payment providers", "POS systems", "E-commerce platforms", "Third-party APIs"],
    faqs: [
      {
        question: "Do we have to implement every module at once?",
        answer:
          "No. Most clients start with two or three core modules and add others in phases, which reduces risk and speeds up adoption.",
      },
      {
        question: "Can you migrate data from our current system?",
        answer:
          "Yes. We plan and validate data migration from spreadsheets or legacy systems as part of implementation.",
      },
      {
        question: "Is the ERP cloud-based or on-premise?",
        answer:
          "Both options are available. We recommend cloud hosting for most clients, with on-premise deployment where regulation or connectivity requires it.",
      },
    ],
  },
  {
    slug: "ecommerce",
    name: "Zylvexa Commerce",
    shortName: "E-Commerce",
    category: "Digital commerce",
    tagline: "High-performance online stores connected to your operations.",
    summary:
      "Fast, SEO-friendly online storefronts with catalog, order and inventory management connected to your POS and ERP.",
    description:
      "Zylvexa Commerce gives you a fast, conversion-focused online store that stays in sync with your physical operations. Products, prices, stock and orders flow automatically between your website, POS and back office.",
    icon: Store,
    media: clip(
      "ecommerce",
      "A shop owner photographing products, a successful online payment and an online storefront.",
    ),
    highlights: [
      "Fast, mobile-first storefronts",
      "Unified stock with your physical stores",
      "Built-in SEO and analytics",
      "Multi-vendor marketplace support",
    ],
    features: [
      {
        title: "Conversion-focused storefront",
        description: "Responsive, accessible store designs optimized for speed, search engines and conversion.",
        icon: Smartphone,
      },
      {
        title: "Catalog management",
        description: "Variants, collections, rich media and bulk updates for catalogs of any size.",
        icon: Tags,
      },
      {
        title: "Order management",
        description: "Track orders from checkout through fulfilment, returns and refunds in one dashboard.",
        icon: Package,
      },
      {
        title: "Omnichannel sync",
        description: "Keep stock, prices and customers in sync with Zylvexa POS and ERP automatically.",
        icon: RefreshCw,
      },
      {
        title: "Payments & delivery",
        description:
          "Local and international payment gateways — including bKash and Nagad — plus courier and delivery integrations.",
        icon: Truck,
      },
      {
        title: "Growth analytics",
        description: "Understand traffic, funnels and customer lifetime value to grow revenue with confidence.",
        icon: BarChart3,
      },
    ],
    modules: [
      "Storefront & CMS",
      "Product catalog",
      "Cart & checkout",
      "Orders & fulfilment",
      "Customers & accounts",
      "Promotions & coupons",
      "Multi-vendor & seller analytics",
      "Shipping & delivery",
      "Analytics",
    ],
    idealFor: [
      "Retail brands",
      "D2C businesses",
      "Multi-vendor marketplaces",
      "Wholesale B2B ordering",
      "Omnichannel retailers",
    ],
    integrations: ["Payment gateways", "Courier & logistics APIs", "Zylvexa POS & ERP", "Marketing & analytics tools"],
    faqs: [
      {
        question: "Can the online store share stock with our physical shops?",
        answer:
          "Yes. When connected to Zylvexa POS or ERP, stock and prices are synchronized so you never sell what you don't have.",
      },
      {
        question: "Will the store be optimized for search engines?",
        answer: "Yes. Stores are server-rendered with clean URLs, structured data, sitemaps and fast page loads.",
      },
      {
        question: "Can you build a custom design?",
        answer: "Absolutely. We design storefronts around your brand rather than forcing you into a generic template.",
      },
    ],
  },
  {
    slug: "hotel-management",
    name: "Zylvexa Hotel",
    shortName: "Hotel Management",
    category: "Hospitality",
    tagline: "Run reservations, front desk, housekeeping and billing from one system.",
    summary:
      "A complete property management system for hotels and resorts — reservations, front desk, housekeeping, restaurant and accounts.",
    description:
      "Zylvexa Hotel brings every part of your property into one system. Manage bookings and room availability, speed up check-in and check-out, coordinate housekeeping and consolidate guest billing across rooms, restaurant and services.",
    icon: Hotel,
    highlights: [
      "Visual room availability and booking calendar",
      "Fast check-in and check-out",
      "Housekeeping and maintenance coordination",
      "Consolidated guest folios and accounts",
    ],
    features: [
      {
        title: "Reservations",
        description: "Manage direct and walk-in bookings with a clear availability calendar, rates and deposits.",
        icon: CalendarCheck,
      },
      {
        title: "Front desk",
        description: "Check guests in and out quickly, assign rooms and manage guest requests from one screen.",
        icon: ConciergeBell,
      },
      {
        title: "Rooms & housekeeping",
        description: "Real-time room status, cleaning schedules and maintenance tickets for your housekeeping team.",
        icon: BedDouble,
      },
      {
        title: "Restaurant & services",
        description: "Post restaurant, laundry and other service charges directly to the guest folio.",
        icon: Receipt,
      },
      {
        title: "Billing & accounts",
        description: "Itemized invoices, multiple payment methods, transactions and financial reports.",
        icon: Wallet,
      },
      {
        title: "Inventory & purchasing",
        description: "Track room amenities, consumables, suppliers and purchases to control operating costs.",
        icon: Boxes,
      },
    ],
    modules: [
      "Reservations & booking engine",
      "Front desk",
      "Room & housekeeping management",
      "Restaurant & room service",
      "Billing & accounts",
      "Inventory & purchasing",
      "Guest management",
      "Reports & analytics",
    ],
    idealFor: ["Hotels", "Resorts", "Serviced apartments", "Guest houses"],
    integrations: ["Online booking channels", "Payment gateways", "Accounting software", "Door lock systems"],
    faqs: [
      {
        question: "Is it suitable for small properties?",
        answer: "Yes. Zylvexa Hotel scales from guest houses with a handful of rooms to resorts with multiple outlets.",
      },
      {
        question: "Can it handle restaurant billing as well?",
        answer:
          "Yes. Restaurant and service charges can be posted to a guest folio or billed separately to walk-in customers.",
      },
      {
        question: "Can guests book online?",
        answer:
          "A booking engine for your website can be included so direct reservations flow straight into the system.",
      },
    ],
  },
  {
    slug: "school-management",
    name: "Zylvexa Education",
    shortName: "School Management",
    category: "Education",
    tagline: "Admissions, attendance, exams, fees and communication in one platform.",
    summary:
      "A cloud school management system for schools, colleges, madrasahs and training centers, with portals for admins, teachers and guardians.",
    description:
      "Zylvexa Education brings admissions, attendance, exams, fee collection, communication and reporting into one dashboard. Administrators, teachers and guardians each get their own portal and mobile app, so everyone stays informed in real time.",
    icon: GraduationCap,
    media: clip(
      "school-management",
      "School staff using dashboards, sending SMS notices and a teacher using a tablet in class.",
    ),
    highlights: [
      "Web portal plus iOS and Android apps for admins, teachers and guardians",
      "Online fee collection with automatic digital receipts",
      "Automatic GPA calculation and digital report cards",
      "Instant SMS alerts for attendance, fees and notices",
    ],
    features: [
      {
        title: "Admissions & student records",
        description:
          "Online admission forms, merit lists, class placement, ID cards, promotion, transfer certificates and alumni records.",
        icon: IdCard,
      },
      {
        title: "Smart attendance",
        description:
          "Mark attendance by class or subject from a phone, or integrate biometric and RFID devices. Absentee alerts go out automatically.",
        icon: ClipboardCheck,
      },
      {
        title: "Exams & report cards",
        description:
          "Exam schedules and seating plans, mark entry, automatic GPA calculation and digital report cards for students and guardians.",
        icon: BookOpenCheck,
      },
      {
        title: "Online fee collection",
        description:
          "Accept card, mobile wallet or cash payments, generate receipts automatically and track outstanding dues in real time.",
        icon: Wallet,
      },
      {
        title: "Communication",
        description:
          "SMS and in-app notifications for attendance, fees, results and announcements, with a dedicated guardian app.",
        icon: MessageSquareText,
      },
      {
        title: "Academic setup & HR",
        description:
          "Classes, subjects, routines, syllabus and academic calendar, plus staff records, leave and payroll.",
        icon: CalendarCheck,
      },
    ],
    modules: [
      "Admissions",
      "Student management",
      "Academic setup & routines",
      "Attendance",
      "Exams & results",
      "Fees & accounts",
      "Communication & SMS",
      "HR & payroll",
    ],
    idealFor: ["Schools", "Colleges", "Madrasahs", "Kindergartens", "Training centers"],
    integrations: ["Card & mobile wallet payments", "SMS gateways", "Biometric & RFID devices", "Accounting software"],
    faqs: [
      {
        question: "Does it support different curricula?",
        answer:
          "Yes. It can be configured for English-medium, Bangla-medium and madrasah curricula, with different grading systems and academic calendars.",
      },
      {
        question: "Do we need to buy a server?",
        answer:
          "No. It is a cloud solution — you only need an internet connection and a computer or phone. On-premise deployment is available for larger institutions.",
      },
      {
        question: "Can you migrate our existing student data?",
        answer:
          "Yes. Our team helps migrate existing student and staff records during setup, and trains your staff before go-live.",
      },
      {
        question: "Can guardians pay fees online?",
        answer:
          "Yes. Guardians can pay from the mobile app or website through integrated payment gateways, with receipts issued automatically.",
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
