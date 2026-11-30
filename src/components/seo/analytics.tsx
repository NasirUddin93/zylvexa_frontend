"use client";

import Link from "next/link";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

const rawGaId = process.env.NEXT_PUBLIC_GA_ID ?? "";
// Only accept well-formed GA4 measurement IDs, since the value is inlined into a script.
const GA_ID = /^G-[A-Z0-9]+$/.test(rawGaId) ? rawGaId : null;
const CONSENT_KEY = "zylvexa-analytics-consent";
const CONSENT_EVENT = "zylvexa-consent-change";

type Consent = "granted" | "denied" | null;

function readConsent(): Consent {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function writeConsent(value: Exclude<Consent, null>) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage unavailable (private mode); the choice applies to this page view only.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/**
 * Google Analytics 4, loaded only when NEXT_PUBLIC_GA_ID is set AND the visitor
 * has accepted analytics cookies. Nothing is rendered when GA is not configured.
 */
export function Analytics() {
  // "unknown" on the server so the banner never flashes before hydration.
  const consent = useSyncExternalStore<Consent | "unknown">(subscribe, readConsent, () => "unknown");

  if (!GA_ID) return null;

  return (
    <>
      {consent === "granted" ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}
      {consent === null ? (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-border bg-white p-5 shadow-2xl shadow-navy/20"
        >
          <p className="text-sm leading-relaxed text-navy/80">
            We use optional analytics cookies to understand how visitors use our website and improve it. See our{" "}
            <Link href="/cookie-policy" className="font-medium text-brand underline underline-offset-2">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-4 flex gap-3">
            <Button size="lg" className="h-10 px-4" onClick={() => writeConsent("granted")}>
              Accept analytics
            </Button>
            <Button size="lg" variant="outline" className="h-10 px-4" onClick={() => writeConsent("denied")}>
              Decline
            </Button>
          </div>
        </div>
      ) : null}
    </>
  );
}
