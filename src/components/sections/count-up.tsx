"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type CountUpProps = {
  /** Display value such as "80+" or "100%". The numeric part is animated. */
  value: string;
  className?: string;
};

/**
 * Counts up to a stat when it scrolls into view (as on the previous site).
 * The final value is server-rendered, so it is correct without JavaScript,
 * for screen readers and for visitors who prefer reduced motion.
 */
export function CountUp({ value, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    const match = value.match(/^(\D*)(\d+)(.*)$/);
    if (!node || !match || !inView || reduceMotion) return;
    const [, prefix, digits, suffix] = match;
    const target = Number(digits);
    const controls = animate(0, target, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => {
        node.textContent = `${prefix}${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
