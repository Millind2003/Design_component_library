"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { LeomeExpertise, LeomeInsight, LeomeSite } from "./types";
import { ArrowIcon, Bolt, Parallax, SplitLines, UnderlineLink } from "./primitives";

/**
 * `.parallax-fullscreen` — a 100svh panel (3:2 minimum) with the photo as a
 * parallaxed background (yPercent -8 → 8), a bottom gradient, bolt markers at
 * the top corners and the copy pinned to the bottom. z-index 2 so it rides
 * over the sticky hero.
 */
export function ParallaxPanel({
  image,
  children,
  fullHeight,
}: {
  image: LeomeSite["intro"]["image"];
  children: React.ReactNode;
  /** `.parallax-bg.is_100` on the first panel; the second is 110% tall. */
  fullHeight?: boolean;
}) {
  return (
    <div className="relative z-[2] flex aspect-[3/2] min-h-svh w-full flex-col items-center justify-between overflow-clip">
      <div className="w-full pt-[4.5em]">
        <div className="lm-container">
          <div className="flex w-full justify-between">
            <Bolt />
            <Bolt />
          </div>
        </div>
      </div>
      <div className="w-full pb-[4.5em]">
        <div className="lm-container">{children}</div>
      </div>
      <Parallax
        start={-8}
        end={8}
        className={cn("absolute z-0 w-full", fullHeight ? "inset-0 h-full" : "top-0 h-[110%]")}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 w-full bg-gradient-to-b from-transparent to-[#000c] opacity-80" />
      </Parallax>
    </div>
  );
}

export function IntroPanel({ data }: { data: LeomeSite["intro"] }) {
  return (
    <ParallaxPanel image={data.image} fullHeight>
      <div className="max-w-[78ch]">
        <SplitLines text={data.text} className="text-[1.75em] leading-[1.4] font-normal max-[767px]:text-[1.25em]" />
      </div>
    </ParallaxPanel>
  );
}

export function TeamPanel({ data }: { data: LeomeSite["team"] }) {
  return (
    <div id="team">
      <ParallaxPanel image={data.image}>
        <div className="flex items-end justify-between gap-[1.25em] max-[767px]:flex-col max-[767px]:items-start max-[767px]:gap-[1.75em]">
          <div className="max-w-[100ch]">
            <SplitLines as="h2" text={data.heading} className="lm-h2" />
          </div>
          <UnderlineLink href={data.cta.href} label={data.cta.label} />
        </div>
      </ParallaxPanel>
    </div>
  );
}

/**
 * `#services` — "Our areas of expertise" over a 3-column grid where the four
 * square tiles are staggered (col 2 / col 1 / col 3 / col 2) and each one
 * parallaxes at its own rate. Hovering a tile grows the mint overlay from the
 * top-right corner, turns the heading dark, spins the arrow and staggers the
 * list in.
 */
export function Expertise({ data }: { data: LeomeSite["expertise"] }) {
  const [a, b, c, d] = data.items;
  return (
    <section id="services" className="lm-section">
      <div className="lm-container">
        <div className="grid w-full grid-cols-3 items-start gap-[var(--lm-gap)] max-[767px]:grid-cols-2 max-[479px]:grid-cols-1">
          <div>
            <div className="max-w-[36ch]">
              <SplitLines as="h2" text={data.heading} className="lm-h2" />
            </div>
          </div>
          <div>
            <Tile item={a} />
          </div>
          <div className="justify-self-end max-[767px]:justify-self-auto">
            <UnderlineLink href={data.cta.href} label={data.cta.label} />
          </div>
          <div>
            <Tile item={b} />
          </div>
          <div className="aspect-square max-[767px]:hidden" />
          <div>
            <Tile item={c} />
          </div>
          <div className="aspect-square self-end justify-self-start max-[767px]:hidden">
            <Bolt />
          </div>
          <div>
            <Tile item={d} />
          </div>
          <div className="aspect-square self-end justify-self-end max-[767px]:hidden">
            <Bolt />
          </div>
        </div>
      </div>
    </section>
  );
}

function Tile({ item }: { item: LeomeExpertise }) {
  return (
    <Parallax start={item.parallax[0]} end={item.parallax[1]} disableBelow={767}>
      <div className="lm-expertise relative flex aspect-square w-full flex-col justify-between border border-[var(--lm-green-light-50)] p-[1.5em] max-[991px]:pb-[1em]">
        <div className="lm-expertise-overlay absolute top-0 right-0 block h-full w-full bg-[var(--lm-green-light)]" />
        <div className="relative z-[1] flex w-full items-start justify-between">
          <div>{item.number}</div>
          <div className="lm-expertise-icon h-[3em] w-[3em] flex-none bg-[var(--lm-green-light)] p-[0.6em] text-[var(--lm-green-main)]">
            <ArrowIcon className="h-full w-full" />
          </div>
        </div>
        <div className="absolute top-0 left-0 z-[1] flex flex-col items-start gap-[0.35em] pt-[1.5em] pr-[1em] pb-[1em] pl-[1.5em] text-[var(--lm-green-main)]">
          {item.items.map((li, i) => (
            <div key={li} className="lm-expertise-li" style={{ ["--i" as string]: i }}>
              <p className="m-0 text-[1.2em] leading-[1.5] font-normal max-[767px]:text-[1em]">{li}</p>
            </div>
          ))}
        </div>
        <h3 className="lm-expertise-heading relative z-[2] text-[2em] leading-[1.15] font-medium tracking-[-0.02em] max-[767px]:text-[1.5em]">
          {item.title}
        </h3>
      </div>
    </Parallax>
  );
}

/**
 * `#insights` — three cards on a 12-column grid (6 / 3 / 3). A mint
 * "Coming soon" bubble follows the pointer over the cards (desktop only),
 * flipping to the left edge when it would leave the viewport.
 */
export function Insights({ data }: { data: LeomeSite["insights"] }) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"" | "active" | "active-edge">("");
  const [text, setText] = useState(data.items[0]?.cursorText ?? "");

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = 0,
      y = 0,
      cx = 0,
      cy = 0,
      raf = 0;
    const tick = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const update = () => {
      const hover = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-cursor-hover]");
      const r = cursor.getBoundingClientRect();
      setState(hover ? (r.right >= window.innerWidth ? "active-edge" : "active") : "");
      if (hover?.dataset.cursorText) setText(hover.dataset.cursorText);
    };
    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
      update();
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <section id="insights" className="lm-section">
      <div className="lm-container">
        <SplitLines as="h2" text={data.heading} className="lm-h2 leading-[1.2]" />
        <div className="h-[1.75em]" />
        <div
          ref={cursorRef}
          data-cursor={state}
          className="pointer-events-none fixed top-0 left-0 z-[25] pt-[1em] pr-[1em] pl-[0.5em] max-[767px]:hidden"
        >
          <div className="lm-cursor-bubble relative flex h-[1.75em] items-center justify-center bg-[var(--lm-green-light)] px-[0.6em] text-[var(--lm-green-dark)]">
            <span className="text-[0.75em] font-medium tracking-[-0.02em] whitespace-nowrap">{text}</span>
          </div>
        </div>
        <div className="grid w-full grid-cols-12 items-start gap-x-[var(--lm-gap)] gap-y-[3em] max-[767px]:grid-cols-6">
          {data.items.map((item) => (
            <div key={item.title} className={cn(item.wide ? "col-span-6" : "col-span-3 max-[991px]:col-span-6")}>
              <InsightCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InsightCard({ item }: { item: LeomeInsight }) {
  return (
    <div className="flex w-full flex-col gap-[1.75em] max-[767px]:mb-[1em]" data-cursor-hover data-cursor-text={item.cursorText}>
      <div className="flex max-h-[18.75em] w-full items-center justify-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="flex max-w-[54ch] flex-col items-start gap-[0.75em]">
        <div className="mb-[0.875em] flex items-center gap-[0.625em]">
          {[item.tag, item.date].map((t) => (
            <div key={t} className="bg-[var(--lm-green-light-15)] px-[0.75em] py-[0.5em] text-[0.75em] uppercase">
              {t}
            </div>
          ))}
        </div>
        <h3 className={cn("text-[1.5em] leading-[1.1] font-medium tracking-[-0.02em] max-[479px]:text-[1.25em]", item.wide && "text-balance")}>
          {item.title}
        </h3>
        <p className="m-0 text-[1em] leading-[1.5] font-normal text-white">{item.excerpt}</p>
      </div>
    </div>
  );
}
