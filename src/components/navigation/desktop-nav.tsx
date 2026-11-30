"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

/**
 * Desktop mega-menu. Opens on hover or click, closes on Escape, outside click
 * and route change, and stays keyboard accessible.
 */
export function DesktopNav() {
  const [open, setOpen] = useState<string | null>(null);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // When a menu was just opened by hover, the following click should not close it again.
  const hoverOpenedAt = useRef(0);

  // Close the menu whenever navigation completes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
  }

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(null);
    }
    function onClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpen(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  function scheduleClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  }

  function cancelClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }

  return (
    <nav ref={navRef} aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {mainNav.map((group) => {
          const isOpen = open === group.title;
          const isActive = pathname.startsWith(group.href);
          const panelId = `nav-panel-${group.title.toLowerCase()}`;
          return (
            <li
              key={group.title}
              className="relative"
              onMouseEnter={() => {
                cancelClose();
                if (open !== group.title) hoverOpenedAt.current = Date.now();
                setOpen(group.title);
              }}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => {
                  const justHovered = Date.now() - hoverOpenedAt.current < 500;
                  setOpen(isOpen && !justHovered ? null : group.title);
                }}
                className={cn(
                  "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-navy/80 transition-colors hover:bg-light hover:text-navy",
                  (isOpen || isActive) && "text-navy",
                )}
              >
                {group.title}
                <ChevronDown className={cn("size-4 transition-transform", isOpen && "rotate-180")} aria-hidden="true" />
              </button>
              <div
                id={panelId}
                hidden={!isOpen}
                className="absolute top-full left-1/2 z-50 w-[34rem] -translate-x-1/2 pt-3"
              >
                <div className="rounded-2xl border border-border bg-white p-3 shadow-xl shadow-navy/10">
                  <ul className="grid grid-cols-2 gap-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.href}>
                          <Link href={item.href} className="flex gap-3 rounded-xl p-3 transition-colors hover:bg-light">
                            {Icon ? (
                              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-brand">
                                <Icon className="size-4.5" aria-hidden="true" />
                              </span>
                            ) : null}
                            <span>
                              <span className="block text-sm font-semibold text-navy">{item.title}</span>
                              {item.description ? (
                                <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-muted-foreground">
                                  {item.description}
                                </span>
                              ) : null}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-2 border-t border-border px-3 pt-3 pb-1">
                    <Link href={group.href} className="text-sm font-medium text-brand hover:underline">
                      View all {group.title.toLowerCase()} →
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
