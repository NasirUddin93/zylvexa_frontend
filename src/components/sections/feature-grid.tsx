import { cn } from "@/lib/utils";
import type { Feature } from "@/types/content";

type FeatureGridProps = {
  features: Feature[];
  columns?: 2 | 3 | 4;
  className?: string;
};

export function FeatureGrid({ features, columns = 3, className }: FeatureGridProps) {
  return (
    <ul
      className={cn(
        "grid gap-6 sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
        className,
      )}
    >
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <li
            key={feature.title}
            className="rounded-2xl border border-border bg-white p-6 shadow-sm shadow-navy/5 transition-shadow hover:shadow-md"
          >
            {Icon ? (
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-brand">
                <Icon className="size-5" aria-hidden="true" />
              </span>
            ) : null}
            <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
          </li>
        );
      })}
    </ul>
  );
}
