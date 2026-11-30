import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
  tone?: "white" | "light" | "navy";
};

export function Section({ id, className, children, tone = "white" }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 sm:py-24",
        tone === "light" && "bg-light",
        tone === "navy" && "bg-navy text-white",
        className,
      )}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
  invert?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  as: Heading = "h2",
  invert = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className={cn("text-sm font-semibold tracking-wide uppercase", invert ? "text-cyan" : "text-brand")}>
          {eyebrow}
        </p>
      ) : null}
      <Heading className={cn("mt-3 text-3xl font-bold sm:text-4xl", invert && "text-white")}>{title}</Heading>
      {description ? (
        <p className={cn("mt-4 text-lg leading-relaxed", invert ? "text-white/75" : "text-muted-foreground")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
