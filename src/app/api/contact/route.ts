import { handleInquiry } from "@/features/contact/handle-inquiry";
import { contactSchema } from "@/lib/schemas/inquiry";

export async function POST(request: Request) {
  return handleInquiry(request, contactSchema, (data) => ({
    type: "contact",
    name: data.name,
    email: data.email,
    company: data.company || undefined,
    subject: data.subject,
    message: data.message,
  }));
}
