import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** "white" uses the light wordmark for dark backgrounds (footer). */
  variant?: "default" | "white";
  withLink?: boolean;
  /** Load eagerly (the header logo is above the fold). */
  priority?: boolean;
};

/**
 * Official Zylvexa logo: the "Z" mark plus the wordmark, cropped from the brand
 * artwork in /public/images/brand (the full lockup with slogan is logo.png).
 */
export function Logo({ className, variant = "default", withLink = true, priority = false }: LogoProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image
        src="/images/brand/logo-mark.png"
        alt=""
        width={256}
        height={256}
        priority={priority}
        className="size-9 shrink-0"
      />
      <Image
        src={variant === "white" ? "/images/brand/wordmark-white.png" : "/images/brand/wordmark.png"}
        alt="Zylvexa"
        width={440}
        height={96}
        priority={priority}
        className="h-[26px] w-auto"
      />
    </span>
  );

  if (!withLink) return content;

  return (
    <Link href="/" aria-label="Zylvexa home" className="rounded-md">
      {content}
    </Link>
  );
}
