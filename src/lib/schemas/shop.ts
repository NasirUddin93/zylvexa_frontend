import { z } from "zod";

export const loginSchema = z.object({
  login: z.string().trim().min(3, "Enter your email or phone number."),
  password: z.string().min(1, "Password is required."),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Full name is required.").max(120),
    email: z.string().trim().email("Enter a valid email address.").max(254),
    phone: z.string().trim().min(7, "Enter a valid phone number.").max(30),
    password: z.string().min(8, "Password must be at least 8 characters."),
    password_confirmation: z.string().min(8, "Confirm your password."),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Passwords do not match.",
    path: ["password_confirmation"],
  });

export const checkoutSchema = z.object({
  customer_name: z.string().trim().min(2, "Full name is required.").max(120),
  customer_email: z.string().trim().email("Enter a valid email address.").max(254),
  customer_phone: z.string().trim().min(7, "Enter a valid phone number.").max(30),
  delivery_address: z.string().trim().min(5, "Delivery address is required.").max(500),
  city: z.string().trim().min(2, "City is required.").max(100),
  district: z.string().trim().min(2, "District is required.").max(100),
  shipping_zone_id: z.number().int().positive("Select a delivery zone."),
  payment_method_id: z.number().int().positive("Select a payment method."),
  order_notes: z.string().trim().max(1000).optional(),
  transaction_reference: z.string().trim().max(120).optional(),
  idempotency_key: z.string().min(8).max(64),
});

export const addressSchema = z.object({
  label: z.string().trim().min(2, "Label is required.").max(50),
  recipient_name: z.string().trim().min(2, "Recipient name is required.").max(120),
  phone: z.string().trim().min(7, "Phone number is required.").max(30),
  address_line: z.string().trim().min(5, "Address is required.").max(500),
  city: z.string().trim().min(2, "City is required.").max(100),
  district: z.string().trim().min(2, "District is required.").max(100),
  postal_code: z.string().trim().max(20).optional(),
  is_default: z.boolean().optional(),
});

export function formatMoney(amount: string | number, symbol = "৳"): string {
  const num = typeof amount === "number" ? amount : Number.parseFloat(amount);
  if (!Number.isFinite(num)) return `${symbol}0.00`;
  return `${symbol}${num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function shopImageUrl(imagePath: string | null | undefined): string | null {
  if (!imagePath) return null;
  const clean = imagePath.replace(/^\/+/, "");
  return `/api/shop/media/${clean}`;
}
