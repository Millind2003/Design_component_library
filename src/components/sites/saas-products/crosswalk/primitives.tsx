"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import type { CwSectionHeader } from "./types";

export const crosswalkHref = (href: string) => (href.startsWith("#") ? `/crosswalk${href}` : href);

/** The Crosswalk wordmark (viewBox 558.95×98.74), inline so it takes currentColor. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 558.95 98.74" aria-label="Crosswalk" className={className}>
      <path
        fill="currentColor"
        d="M547.99,39.01h1.42c.98,0,1.42-.22,1.42-.98s-.44-.87-1.42-.87h-1.42v1.85ZM547.99,42.61h-1.2v-6.65h3.05c1.53,0,2.4.76,2.4,1.96,0,.98-.76,1.31-1.2,1.42h.33c1.2,0,.55,2.94.87,3.05v.22h-1.42c-.22-.33.44-2.4-.98-2.4h-1.85v2.4ZM542.21,39.34c0-4.04,3.27-7.31,7.31-7.31s7.2,3.27,7.2,7.31-3.27,7.2-7.2,7.2-7.31-3.27-7.31-7.2ZM555.08,39.34c0-3.38-2.29-5.89-5.56-5.89s-5.78,2.51-5.78,5.89,2.51,5.67,5.78,5.67,5.56-2.4,5.56-5.67ZM28.13,33.23l-16.8,61.63H1.51l16.8-61.63h9.82ZM47.76,33.23l-16.8,61.63h-9.82l16.8-61.63h9.82ZM67.4,33.23l-16.8,61.63h-9.82l16.8-61.63h9.82ZM176.04,95.95c-16.69,0-28.25-13.2-28.25-31.85s11.45-32.07,28.36-32.07c14.4,0,23.78,9.27,25.41,20.83h-6.54c-1.31-6.87-6.33-15.27-18.98-15.27-14.84,0-21.71,12.65-21.71,26.51s6.87,26.4,21.71,26.4c13.09,0,18.54-9.05,19.2-17.56h6.54c-1.42,13.52-11.02,23.01-25.74,23.01ZM230.57,49.81c1.53,0,2.73.11,3.71.33v5.45c-.87-.11-1.74-.22-2.62-.22-7.96,0-13.85,6.33-13.85,14.94v24.54h-5.56v-43.96h5.56v8.94h.22c2.18-5.78,6.33-10.03,12.54-10.03ZM259.15,91.15c10.25,0,15.27-8.07,15.27-18.21s-5.02-18.22-15.27-18.22-15.27,8.07-15.27,18.22,5.02,18.21,15.27,18.21ZM259.15,96.06c-13.2,0-21.16-9.49-21.16-23.12s7.96-23.12,21.16-23.12,21.16,9.38,21.16,23.12-7.96,23.12-21.16,23.12ZM307.04,95.95c-12.32,0-19.09-6.65-19.31-15.49h5.78c.44,6,4.36,10.58,13.52,10.58,8.4,0,11.24-3.82,11.24-8.18,0-6.43-6.54-7.2-12.65-8.62-8.07-2.07-16.25-4.04-16.25-12.54,0-7.2,5.67-11.89,15.6-11.89,11.45,0,16.8,6.11,17.56,13.42h-5.89c-.76-3.93-3.05-8.51-11.56-8.51-6.33,0-9.93,2.4-9.93,6.54,0,5.56,6,6.33,12.65,7.96,8.29,1.96,16.47,4.36,16.47,13.42,0,8.07-6.43,13.31-17.23,13.31ZM350.23,95.95c-12.33,0-18.98-6.65-19.31-15.49h5.89c.33,6,4.25,10.58,13.53,10.58,8.4,0,11.23-3.82,11.23-8.18,0-6.43-6.54-7.2-12.65-8.62-8.18-2.07-16.36-4.04-16.36-12.54,0-7.2,5.67-11.89,15.6-11.89,11.45,0,16.8,6.11,17.67,13.42h-5.89c-.76-3.93-3.16-8.51-11.67-8.51-6.33,0-9.82,2.4-9.82,6.54,0,5.56,6,6.33,12.54,7.96,8.29,1.96,16.47,4.36,16.47,13.42,0,8.07-6.33,13.31-17.23,13.31ZM392.33,94.86h-6.22l-13.96-43.96h6.22l10.91,37.63h.22l10.25-37.63h6.33l10.25,37.63h.22l11.02-37.63h6l-14.07,43.96h-6.33l-10.25-37.19h-.22l-10.36,37.19ZM453.96,91.04c8.94,0,14.84-4.69,14.84-12.65v-8.18c-1.31,1.85-5.89,2.84-11.13,3.71-8.62,1.53-12.98,3.71-12.98,9.27,0,5.13,2.84,7.85,9.27,7.85ZM453.2,95.95c-8.73,0-14.4-4.91-14.4-12.22,0-9.49,6.76-12.54,18.11-14.51,7.31-1.31,11.89-1.75,11.89-7.09,0-4.47-2.95-7.42-9.93-7.42-8.62,0-11.56,2.94-12,9.49h-6c.44-7.85,5.35-14.4,18.11-14.4,8.18,0,15.27,3.38,15.27,13.96v21.92c0,3.6.55,5.24,2.51,5.24.33,0,.66,0,1.2-.11v4.04c-.98.22-1.85.33-2.95.33-3.71,0-5.89-1.42-6.22-6.98h-.11c-3.05,5.02-8.29,7.74-15.49,7.74ZM493.67,94.86h-5.67v-61.63h5.67v61.63ZM542.97,94.86h-6.54l-16.69-24.32-7.64,7.09v17.23h-5.56v-61.63h5.56v38.29l21.82-20.62h6.98l-17.34,16.14,19.42,27.81ZM59,2.36h9.82l25.2,92.5h-9.82L59,2.36ZM39.37,2.36h9.82l25.2,92.5h-9.82L39.37,2.36ZM19.73,2.36h9.82l25.2,92.5h-9.82L19.73,2.36ZM0,2.36h9.82l25.2,92.5h-9.82L0,2.36Z"
      />
    </svg>
  );
}

/**
 * `.main-grid` — the 13 faint vertical rules that run through every section
 * (absolute, pointer-events none; `.whiteback` is at 50% opacity).
 */
export function GridLines({ tone = "dark", strong, className }: { tone?: "dark" | "light"; strong?: boolean; className?: string }) {
  const color = tone === "dark" ? (strong ? "bg-[var(--cw-dark-15)]" : "bg-[var(--cw-dark-10)]") : strong ? "bg-[var(--cw-bright-20)]" : "bg-[var(--cw-bright-10)]";
  return (
    <div className={cn("pointer-events-none absolute inset-0 z-0 flex w-full flex-col items-center", !strong && tone === "dark" && "opacity-50", className)} aria-hidden="true">
      <div className="cw-container h-full">
        <div className="flex h-full w-full items-stretch justify-between">
          {Array.from({ length: 13 }).map((_, i) => (
            <div key={i} className={cn("h-full w-px", color)} />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Sets `--p` on its element: 0 when the element's top enters the viewport
 * bottom, 1 when its bottom leaves the top (ScrollTrigger "top bottom" →
 * "bottom top"). `endAt` lets the range end earlier, as a fraction.
 */
export function ScrollProgress({
  as: Tag = "div",
  className,
  style,
  endAt = 1,
  children,
}: {
  as?: "div" | "section" | "p" | "h2";
  className?: string;
  style?: React.CSSProperties;
  endAt?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = (vh + r.height) * endAt;
      const p = Math.min(1, Math.max(0, (vh - r.top) / Math.max(1, total)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [endAt]);
  const T = Tag as "div";
  return (
    <T ref={ref as React.Ref<HTMLDivElement>} className={className} style={style}>
      {children}
    </T>
  );
}

/** SplitText "chars" reveal scrubbed by the parent's --p (stagger amount across the text). */
export function Chars({ text, amount = 0.3, fade }: { text: string; amount?: number; fade?: boolean }) {
  const words = text.split(" ");
  const total = Math.max(1, [...text].length - 1);
  const starts = words.map((_, i) => words.slice(0, i).reduce((a, w) => a + w.length + 1, 0));
  return (
    <>
      {words.map((w, wi) => {
        const start = starts[wi];
        return (
          <span key={wi}>
            {wi > 0 ? " " : ""}
            <span className="inline-block whitespace-nowrap">
            {[...w].map((ch, i) => (
              <span key={i} className="cw-mask">
                <span className={cn("cw-piece", fade && "cw-piece-fade")} style={{ ["--d" as string]: (((start + i) / total) * amount).toFixed(3), ["--w" as string]: 0.25 }}>
                  {ch}
                </span>
              </span>
            ))}
            </span>
          </span>
        );
      })}
    </>
  );
}

/** SplitText "words" / "lines" reveal scrubbed by the parent's --p. */
export function Words({ text, amount = 0.1 }: { text: string; amount?: number }) {
  const words = text.split(" ");
  const n = Math.max(1, words.length - 1);
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className="cw-mask">
          <span className="cw-piece" style={{ ["--d" as string]: ((i / n) * amount).toFixed(3), ["--w" as string]: 0.2 }}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </>
  );
}

/**
 * `.section-header` — the two-line display title (chars scrubbed in) on the
 * left, a label + summary column on the right, ruled above and below.
 */
export function SectionHeader({ data, dark, doubleLine, children }: { data: CwSectionHeader; dark?: boolean; doubleLine?: boolean; children?: React.ReactNode }) {
  const line = dark ? "border-[var(--cw-bright-50)]" : "border-[var(--cw-green-50)]";
  return (
    <div className={cn("border-t", line, (doubleLine || !dark) && "border-b", dark && "text-[var(--cw-bright)]")}>
      <div className="cw-grid cw-grid-tight">
        <ScrollProgress as="div" className="col-[1/8] max-[767px]:col-[1/13] max-[479px]:py-[var(--cw-small)]" endAt={0.6}>
          <h2 className="cw-h-big">
            <Chars text={data.title[0]} amount={0.3} />
            <br />
            <Chars text={data.title[1]} amount={0.3} />
          </h2>
        </ScrollProgress>
        <ScrollProgress
          as="div"
          className={cn("col-[8/13] flex flex-col items-start gap-[var(--cw-small)] self-start border-l pb-[var(--cw-medium)] max-[767px]:col-[1/13] max-[767px]:row-[2] max-[479px]:border-t max-[479px]:border-l-0", line)}
          endAt={0.6}
        >
          <div className="pt-[var(--cw-xxxs)] pl-[var(--cw-xs)] max-[479px]:pl-0">
            <div className="cw-small font-medium">{data.label}</div>
          </div>
          <div className="flex items-center pl-[var(--cw-xs)] max-[479px]:pl-0">
            <p className="cw-normal">
              <Words text={data.summary} amount={0.3} />
            </p>
          </div>
          {children}
        </ScrollProgress>
      </div>
    </div>
  );
}

/** The green textured tag with a number pinned top-right (service / story / team tags). */
export function Tag({ title, number, className, reverse }: { title: string; number?: string; className?: string; reverse?: boolean }) {
  return (
    <div className={cn("cw-texture relative bg-[var(--cw-green)]", className)}>
      <div className={cn("w-full pt-[var(--cw-small)] pr-0 pb-[var(--cw-xs)] pl-[var(--cw-xxxs)] text-[var(--cw-bright)]", reverse && "pr-[var(--cw-xxxs)] text-right max-[479px]:text-left")}>
        <h3 className="cw-h-medium">{title}</h3>
      </div>
      {number && (
        <div className="absolute top-0 right-0 pt-[0.7em] pr-[0.7em] text-[var(--cw-bright)]">
          <div className="cw-small">{number}</div>
        </div>
      )}
    </div>
  );
}
