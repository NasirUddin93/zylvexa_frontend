"use client"; // Error boundaries must be Client Components

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Log only the error type/digest — never user-submitted data.
    const name = error instanceof Error ? error.name : "unknown";
    const digest = error instanceof Error && "digest" in error ? String(error.digest) : undefined;
    console.error("[app] Unhandled error", { name, digest });
  }, [error]);

  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-sm font-semibold tracking-wide text-brand uppercase">Error</p>
      <h1 className="mt-3 text-4xl font-bold">Something went wrong</h1>
      <p className="mt-4 max-w-md text-lg text-muted-foreground">
        An unexpected error occurred. Please try again, or contact us if the problem continues.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button size="lg" className="h-11 px-5" onClick={() => retry()}>
          Try again
        </Button>
        <Button asChild size="lg" variant="outline" className="h-11 px-5 text-navy">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    </section>
  );
}
