"use client";

import Link from "next/link";
import type { BaseSyntheticEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/schemas/inquiry";
import { FormField, inputClass } from "./form-field";
import { HoneypotField, readHoneypot } from "./honeypot-field";
import { useInquirySubmit } from "./use-inquiry-submit";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", company: "", subject: "", message: "" },
  });
  const {
    status,
    message,
    reference,
    submit,
    reset: resetStatus,
  } = useInquirySubmit<ContactInput>("/api/contact", setError);

  async function onSubmit(values: ContactInput, event?: BaseSyntheticEvent) {
    const ok = await submit(values, readHoneypot(event));
    if (ok) reset();
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-2xl border border-border bg-light p-10 text-center"
      >
        <CircleCheck className="size-12 text-brand" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-bold">Thank you — message received</h2>
        <p className="mt-2 max-w-md text-muted-foreground">
          Our team will review your inquiry and get back to you, usually within one business day.
        </p>
        {reference ? (
          <p className="mt-4 rounded-lg bg-white px-4 py-2 text-sm text-navy">
            Your reference: <span className="font-mono font-semibold">{reference}</span>
          </p>
        ) : null}
        <Button variant="outline" size="lg" className="mt-6 h-11 px-5" onClick={resetStatus}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5" aria-label="Contact form">
      <HoneypotField />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="contact-name" label="Full name" required error={errors.name?.message}>
          <Input
            id="contact-name"
            autoComplete="name"
            className={inputClass}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            {...register("name")}
          />
        </FormField>
        <FormField id="contact-email" label="Work email" required error={errors.email?.message}>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            className={inputClass}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            {...register("email")}
          />
        </FormField>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="contact-company" label="Company" error={errors.company?.message}>
          <Input
            id="contact-company"
            autoComplete="organization"
            className={inputClass}
            aria-invalid={!!errors.company}
            {...register("company")}
          />
        </FormField>
        <FormField id="contact-subject" label="Subject" required error={errors.subject?.message}>
          <Input
            id="contact-subject"
            className={inputClass}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            {...register("subject")}
          />
        </FormField>
      </div>
      <FormField id="contact-message" label="How can we help?" required error={errors.message?.message}>
        <Textarea
          id="contact-message"
          rows={6}
          className="min-h-36 bg-white px-3.5 py-3 text-base md:text-sm"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          {...register("message")}
        />
      </FormField>
      <div className="flex flex-col gap-2">
        <label className="flex items-start gap-3 text-sm text-navy/80">
          <input
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 accent-brand"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "contact-consent-error" : undefined}
            {...register("consent")}
          />
          <span>
            I agree that Zylvexa may use these details to respond to my inquiry, as described in the{" "}
            <Link href="/privacy-policy" className="font-medium text-brand underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent ? (
          <p id="contact-consent-error" role="alert" className="text-sm text-destructive">
            {errors.consent.message}
          </p>
        ) : null}
      </div>
      {status === "error" && message ? (
        <p role="alert" className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {message}
        </p>
      ) : null}
      <Button type="submit" size="lg" className="h-12 px-6 text-base sm:self-start" disabled={isSubmitting}>
        {isSubmitting ? <LoaderCircle className="animate-spin" data-icon="inline-start" aria-hidden="true" /> : null}
        {isSubmitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
