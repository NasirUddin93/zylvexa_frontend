import { z } from "zod";
import { products } from "@/config/products";
import { services } from "@/content/services";

/** Rejects carriage returns / line feeds to prevent email header injection. */
const singleLine = (label: string, min: number, max: number) =>
  z
    .string({ error: `${label} is required` })
    .trim()
    .min(min, min <= 1 ? `${label} is required` : `${label} must be at least ${min} characters`)
    .max(max, `${label} must be at most ${max} characters`)
    .refine((value) => !/[\r\n]/.test(value), `${label} must be a single line`);

const optionalSingleLine = (label: string, max: number) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be at most ${max} characters`)
    .refine((value) => !/[\r\n]/.test(value), `${label} must be a single line`)
    .optional()
    .or(z.literal(""));

const email = z
  .string({ error: "Email is required" })
  .trim()
  .min(1, "Email is required")
  .max(254, "Email is too long")
  .pipe(z.email("Enter a valid email address"));

const message = (label: string, min: number) =>
  z
    .string({ error: `${label} is required` })
    .trim()
    .min(min, `${label} must be at least ${min} characters`)
    .max(5000, `${label} must be at most 5000 characters`);

/** Fields every inquiry carries for spam protection (not shown to users). */
export const antiSpamSchema = z.object({
  /** Honeypot: real users never see or fill this field. */
  hp: z.string().optional(),
  /** Timestamp (ms) when the form was rendered, used as a time trap. */
  startedAt: z.number().optional(),
});

export const contactSchema = z.object({
  name: singleLine("Name", 2, 100),
  email,
  company: optionalSingleLine("Company", 120),
  subject: singleLine("Subject", 3, 150),
  message: message("Message", 10),
  consent: z.literal(true, { error: "Please agree to be contacted about your inquiry" }),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const interestOptions = [
  ...products.map((product) => ({ value: `product:${product.slug}`, label: product.shortName })),
  ...services.map((service) => ({ value: `service:${service.slug}`, label: service.name })),
  { value: "other", label: "Something else" },
] as const;

const interestValues = interestOptions.map((option) => option.value) as [string, ...string[]];

export const budgetOptions = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
] as const;

export const timelineOptions = [
  "As soon as possible",
  "1–3 months",
  "3–6 months",
  "6+ months",
  "Just exploring",
] as const;

export const quoteSchema = z.object({
  name: singleLine("Name", 2, 100),
  email,
  company: optionalSingleLine("Company", 120),
  phone: optionalSingleLine("Phone", 40).refine(
    (value) => !value || /^[+()\-.\s\d]{6,40}$/.test(value),
    "Enter a valid phone number",
  ),
  country: optionalSingleLine("Country", 80),
  interest: z.enum(interestValues, { error: "Select what you're interested in" }),
  budget: z.enum(budgetOptions, { error: "Select a budget range" }),
  timeline: z.enum(timelineOptions, { error: "Select a timeline" }),
  details: message("Project details", 20),
  consent: z.literal(true, { error: "Please agree to be contacted about your inquiry" }),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export function interestLabel(value: string): string {
  return interestOptions.find((option) => option.value === value)?.label ?? value;
}
