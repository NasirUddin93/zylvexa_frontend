import { handleInquiry } from "@/features/contact/handle-inquiry";
import { interestLabel, quoteSchema } from "@/lib/schemas/inquiry";

export async function POST(request: Request) {
  return handleInquiry(
    request,
    quoteSchema,
    (data) => ({
      type: "quote",
      name: data.name,
      email: data.email,
      company: data.company || undefined,
      phone: data.phone || undefined,
      country: data.country || undefined,
      interest: interestLabel(data.interest),
      budget: data.budget,
      timeline: data.timeline,
      message: data.details,
    }),
    { message: "details" },
  );
}
