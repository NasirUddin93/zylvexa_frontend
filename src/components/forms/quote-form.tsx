"use client";

import Link from "next/link";
import { type BaseSyntheticEvent, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { budgetOptions, interestOptions, quoteSchema, timelineOptions, type QuoteInput } from "@/lib/schemas/inquiry";
import { FormField, inputClass, selectClass } from "./form-field";
import { HoneypotField, readHoneypot } from "./honeypot-field";
import { useInquirySubmit } from "./use-inquiry-submit";

export function QuoteForm() {
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      country: "",
      details: "",
    },
  });
  const {
    status,
    message,
    reference,
    submit,
    reset: resetStatus,
  } = useInquirySubmit<QuoteInput>("/api/quote", setError);

  // Preselect the interest from ?product= or ?service= links on product/service pages.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const product = params.get("product");
    const service = params.get("service");
    const candidate = product ? `product:${product}` : service ? `service:${service}` : null;
    if (candidate && interestOptions.some((option) => option.value === candidate)) {
      setValue("interest", candidate);
    }
  }, [setValue]);

  async function onSubmit(values: QuoteInput, event?: BaseSyntheticEvent) {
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
        <h2 className="mt-4 text-2xl font-bold">Thanks — your request is in</h2>
        <p className="mt-2 max-w-md text-muted-foreground">
          A solutions specialist will review your requirements and contact you to schedule a discovery call.
        </p>
        {reference ? (
          <p className="mt-4 rounded-lg bg-white px-4 py-2 text-sm text-navy">
            Your reference: <span className="font-mono font-semibold">{reference}</span>
          </p>
        ) : null}
        <Button variant="outline" size="lg" className="mt-6 h-11 px-5" onClick={resetStatus}>
          Submit another request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5" aria-label="Quote request form">
      <HoneypotField />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="quote-name" label="Full name" required error={errors.name?.message}>
          <Input
            id="quote-name"
            autoComplete="name"
            className={inputClass}
            aria-invalid={!!errors.name}
            {...register("name")}
          />
        </FormField>
        <FormField id="quote-email" label="Work email" required error={errors.email?.message}>
          <Input
            id="quote-email"
            type="email"
            autoComplete="email"
            className={inputClass}
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </FormField>
        <FormField id="quote-company" label="Company" error={errors.company?.message}>
          <Input id="quote-company" autoComplete="organization" className={inputClass} {...register("company")} />
        </FormField>
        <FormField id="quote-phone" label="Phone" error={errors.phone?.message}>
          <Input
            id="quote-phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
        </FormField>
        <FormField id="quote-country" label="Country" error={errors.country?.message}>
          <Input id="quote-country" autoComplete="country-name" className={inputClass} {...register("country")} />
        </FormField>
        <FormField id="quote-interest" label="Interested in" required error={errors.interest?.message}>
          <select
            id="quote-interest"
            className={selectClass}
            aria-invalid={!!errors.interest}
            defaultValue=""
            {...register("interest")}
          >
            <option value="" disabled>
              Select an option
            </option>
            <optgroup label="Products">
              {interestOptions
                .filter((option) => option.value.startsWith("product:"))
                .map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
            </optgroup>
            <optgroup label="Services">
              {interestOptions
                .filter((option) => option.value.startsWith("service:"))
                .map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
            </optgroup>
            <option value="other">Something else</option>
          </select>
        </FormField>
        <FormField id="quote-budget" label="Estimated budget" required error={errors.budget?.message}>
          <select
            id="quote-budget"
            className={selectClass}
            aria-invalid={!!errors.budget}
            defaultValue=""
            {...register("budget")}
          >
            <option value="" disabled>
              Select a range
            </option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id="quote-timeline" label="Timeline" required error={errors.timeline?.message}>
          <select
            id="quote-timeline"
            className={selectClass}
            aria-invalid={!!errors.timeline}
            defaultValue=""
            {...register("timeline")}
          >
            <option value="" disabled>
              Select a timeline
            </option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>
      </div>
      <FormField
        id="quote-details"
        label="Project details"
        required
        error={errors.details?.message}
        hint="Describe your business, current tools and what you want to achieve."
      >
        <Textarea
          id="quote-details"
          rows={6}
          className="min-h-36 bg-white px-3.5 py-3 text-base md:text-sm"
          aria-invalid={!!errors.details}
          {...register("details")}
        />
      </FormField>
      <div className="flex flex-col gap-2">
        <label className="flex items-start gap-3 text-sm text-navy/80">
          <input
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 accent-brand"
            aria-invalid={!!errors.consent}
            {...register("consent")}
          />
          <span>
            I agree that Zylvexa may use these details to prepare a proposal and contact me, as described in the{" "}
            <Link href="/privacy-policy" className="font-medium text-brand underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent ? (
          <p role="alert" className="text-sm text-destructive">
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
        {isSubmitting ? "Sending…" : "Request a quote"}
      </Button>
    </form>
  );
}
