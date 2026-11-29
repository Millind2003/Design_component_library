"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Props<T extends keyof React.JSX.IntrinsicElements> = {
  as?: T;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

/**
 * `[data-reveal]` — fades/slides a block in the first time 12% of it enters
 * the viewport (IntersectionObserver, unobserve after). Without IO support
 * everything is shown immediately, as the theme does.
 */
export function Reveal<T extends keyof React.JSX.IntrinsicElements = "div">({
  as,
  className,
  style,
  children,
}: Props<T>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Tag = (as ?? "div") as "div";
  return (
    <Tag ref={ref as React.Ref<HTMLDivElement>} className={cn("nw-reveal", className)} style={style}>
      {children}
    </Tag>
  );
}
