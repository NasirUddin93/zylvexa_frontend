import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/layout/logo";
import { DesktopNav } from "@/components/navigation/desktop-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { ShopHeaderSlot } from "@/components/shop/ShopHeaderSlot";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-white/85 backdrop-blur-md supports-backdrop-filter:bg-white/75">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:shadow"
      >
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo priority />
        <Suspense fallback={<div className="hidden h-9 lg:block" />}>
          <DesktopNav />
        </Suspense>
        <div className="flex items-center gap-2">
          <Suspense fallback={null}>
            <ShopHeaderSlot />
          </Suspense>
          <Button asChild variant="ghost" size="lg" className="hidden h-10 px-4 text-navy lg:inline-flex">
            <Link href="/contact">Contact</Link>
          </Button>
          <Button asChild size="lg" className="hidden h-10 px-4 sm:inline-flex">
            <Link href="/get-a-quote">Get a Quote</Link>
          </Button>
          <Suspense fallback={<div className="size-10 lg:hidden" />}>
            <MobileNav />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
