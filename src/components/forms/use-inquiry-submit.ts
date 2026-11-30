"use client";

import { useEffect, useRef, useState } from "react";
import type { FieldValues, Path, UseFormSetError } from "react-hook-form";

export type SubmitStatus = "idle" | "success" | "error";

type ApiResponse = { ok: boolean; reference?: string; error?: string; fieldErrors?: Record<string, string[]> };

/** Posts an inquiry to an API route and maps server validation errors back onto the form. */
export function useInquirySubmit<T extends FieldValues>(endpoint: string, setError: UseFormSetError<T>) {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  // Captured on mount (client only) for the server-side time trap.
  const startedAt = useRef<number | undefined>(undefined);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function submit(values: T, honeypot: string) {
    setStatus("idle");
    setMessage(null);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, hp: honeypot, startedAt: startedAt.current }),
      });
      const data = (await response.json().catch(() => ({ ok: false }))) as ApiResponse;

      if (response.ok && data.ok) {
        setReference(data.reference ?? null);
        setStatus("success");
        return true;
      }

      if (data.fieldErrors) {
        for (const [field, errors] of Object.entries(data.fieldErrors)) {
          setError(field as Path<T>, { type: "server", message: errors[0] });
        }
      }
      setStatus("error");
      setMessage(data.error ?? "Something went wrong. Please try again.");
      return false;
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
      return false;
    }
  }

  return { status, message, reference, submit, reset: () => setStatus("idle") };
}
