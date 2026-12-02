"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { CwMember, CwService, CwSite, CwStory, CwValue } from "./types";
import { GridLines, ScrollProgress, SectionHeader, Tag, Words } from "./primitives";

const A = "/sites/crosswalk";

/* ------------------------------------------------------------------ values */

/**
 * `#Values` — header, then three bordered columns: a textured title tag with
 * its number, a line-drawing graphic whose rings rotate with scroll
 * (t-c462e6be), and the summary (lines scrubbed in).
 */
export function Values({ data }: { data: CwSite["values"] }) {
  return (
    <section className="relative z-[2] flex flex-col items-center">
      <div className="cw-container">
        <SectionHeader data={data.header} />
        <ScrollProgress as="div" className="relative z-[2] mb-[var(--cw-large)] border-b border-[var(--cw-green-50)]">
          <div className="cw-grid cw-grid-tight max-[479px]:grid-cols-1">
            {data.items.map((v, i) => (
              <div
                key={v.number}
                className={cn(
                  "col-span-4 flex flex-col justify-between overflow-hidden border-r border-[var(--cw-green-50)] max-[479px]:col-span-1 max-[479px]:border-r-0 max-[479px]:pb-[var(--cw-medium)]",
                  i === 2 && "border-r-0",
                )}
              >
                <div className="flex w-full items-center justify-between overflow-hidden">
                  <div className="cw-texture w-[75%] bg-[var(--cw-green)] py-[var(--cw-xxxs)] pl-[var(--cw-xxs)] text-[var(--cw-bright)]">
                    <h3 className="cw-h-medium">{v.title}</h3>
                  </div>
                  <div className="pr-[1em]">
                    <div className="cw-small">{v.number}</div>
                  </div>
                </div>
                <div className="relative flex w-full flex-col items-center pt-[var(--cw-medium)] pb-[var(--cw-small)]">
                  <div className="relative w-1/2">
                    <ValueGraphic kind={v.graphic} />
                  </div>
                </div>
                <ScrollProgress as="div" className="px-[var(--cw-xs)] pb-[var(--cw-xxs)]" endAt={0.6}>
                  <p className="cw-small">
                    <Words text={v.summary} amount={0.05} />
                  </p>
                </ScrollProgress>
              </div>
            ))}
          </div>
        </ScrollProgress>
      </div>
    </section>
  );
}

function ValueGraphic({ kind }: { kind: CwValue["graphic"] }) {
  // rotation driven by the section's --p (0..1 → 360deg), ease none
  const spin = (deg: number, from = 0) => ({ transform: `rotate(calc(${from}deg + var(--p, 0) * ${deg}deg))` });
  if (kind === "responsibility") {
    return (
      <>
        <div className="absolute top-0 left-0 grid h-full w-full grid-cols-3 grid-rows-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={cn("flex items-center justify-center", i === 1 && "col-[2] row-[2] justify-self-start", i === 2 && "col-[3] row-[2] place-self-center")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${A}/values/inner-circle-m3.svg`} alt="" className="h-full w-full object-cover" style={spin(i % 2 ? -360 : 360)} />
            </div>
          ))}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${A}/values/maquina-scroll-3.svg`} alt="" width={240} height={160} className="h-auto w-full" />
      </>
    );
  }
  if (kind === "industry") {
    return (
      <div className="flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${A}/values/circle-machine.svg`} alt="" width={263} height={263} className="w-[115%] max-w-[120%]" style={spin(330, -60)} />
      </div>
    );
  }
  return (
    <>
      <div className="absolute top-[35.4%] left-[24.2%] w-[45%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${A}/values/maquina-s-2-inner-c.svg`} alt="" className="h-full w-full object-cover" style={spin(-360, 90)} />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${A}/values/maquina-scroll-2.svg`} alt="" width={240} height={160} className="h-auto w-full" />
    </>
  );
}

/* --------------------------------------------------------------- big quote */

/**
 * `.big-image-section` — a 300vh track with a sticky 100vh stage: the photo
 * eases up (y 30% → 0), the quote's characters pour in, and the twelve
 * column stripes first retract upward to uncover the image and then come
 * back up from the bottom to cover it (t-37a90c12 / t-cef74ec5), all
 * scrubbed by scroll.
 */
export function BigQuote({ data, dark, pullUp }: { data: CwSite["quote1"]; dark?: boolean; pullUp?: boolean }) {
  return (
    <ScrollProgress as="section" className={cn("relative z-0 h-[300vh] overflow-clip", pullUp && "mb-[-25em]")}>
      <div className="sticky top-0 z-0 flex h-screen w-full flex-col overflow-clip">
        <GridLines className="z-[5] opacity-50" />
        <div className="absolute flex h-full w-full flex-col items-center justify-end overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.image.src}
            alt={data.image.alt}
            width={data.image.width}
            height={data.image.height}
            loading="lazy"
            className="h-[140%] min-h-[140%] w-full object-cover"
            style={{ transform: "translateY(calc(30% * clamp(0, 1 - var(--p, 0) / 0.45, 1)))" }}
          />
        </div>
        <div className="absolute top-0 z-[3] flex h-screen w-full items-center justify-center text-[var(--cw-bright)]">
          <div className="cw-container">
            <div className="cw-grid cw-grid-tight">
              <div className="col-[2/12] flex flex-col items-start gap-[var(--cw-xxxs)] max-[767px]:col-[1/13]">
                <p className="cw-large">
                  <QuoteChars text={data.text} />
                </p>
                <div className="cw-normal">{data.author}</div>
              </div>
            </div>
          </div>
        </div>
        {/* .big-image-mask — stripes */}
        <div className="pointer-events-none absolute z-[4] flex h-screen w-screen flex-col items-center">
          <div className="cw-container">
            <div className="cw-grid cw-grid-tight">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className={cn("relative w-full", dark ? "cw-texture-dark" : "bg-[var(--cw-bright)]")} style={stripeStyle(i)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </ScrollProgress>
  );
}

/** First phase (p 0→0.3): height 100vh → 0, staggered. Second (p 0.55→0.9): slides back up from 100%. */
function stripeStyle(i: number): React.CSSProperties {
  const d1 = ((i / 11) * 0.12).toFixed(3);
  const d2 = (0.55 + (i / 11) * 0.12).toFixed(3);
  const gate = `clamp(0, (var(--p, 0) - ${d2}) / 0.001, 1)`;
  return {
    height: `calc(100vh * max(clamp(0, 1 - (var(--p, 0) - ${d1}) / 0.18, 1), ${gate}))`,
    transform: `translateY(calc(100% * ${gate} * clamp(0, 1 - (var(--p, 0) - ${d2}) / 0.25, 1)))`,
  };
}

function QuoteChars({ text }: { text: string }) {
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
                <span className="cw-piece cw-piece-fade" style={{ ["--d" as string]: (0.08 + ((start + i) / total) * 0.3).toFixed(3), ["--w" as string]: 0.05 }}>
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

/* ---------------------------------------------------------------- services */

/**
 * `#Services` — seven items on the 12-column grid: a 3:4 photo on one side
 * (cols 2–6 or 7–13) and, on the other, the textured title tag with its
 * number plus the paragraph. A single green rule runs down the centre.
 */
export function Services({ data }: { data: CwSite["services"] }) {
  return (
    <section id="Services" className="relative z-[2] flex flex-col items-center">
      <div className="cw-container">
        <SectionHeader data={data.header} />
        <div className="relative pb-[var(--cw-large)]">
          <div className="absolute top-0 z-0 block h-full w-full max-[479px]:hidden">
            <div className="flex h-full flex-col items-center justify-between">
              <div className="h-full w-px bg-[var(--cw-green-50)]" />
            </div>
          </div>
          {data.items.map((s) => (
            <ServiceItem key={s.number} item={s} />
          ))}
          <GridLines />
        </div>
      </div>
    </section>
  );
}

function ServiceItem({ item }: { item: CwService }) {
  const image = (
    <div className={cn("relative flex aspect-[3/4] items-end justify-center overflow-hidden", item.reverse ? "col-[7/13] max-[479px]:col-[1/13]" : "col-[2/6] max-[479px]:col-[2/12] max-[479px]:row-[2]")}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" className="h-[120%] w-full object-cover" />
    </div>
  );
  const text = (
    <div
      className={cn(
        "flex flex-col justify-between overflow-hidden max-[479px]:col-[1/13] max-[479px]:pb-[var(--cw-medium)]",
        item.reverse ? "col-[1/7] items-end max-[479px]:row-[1]" : "col-[8/12] max-[479px]:row-[1]",
      )}
    >
      <Tag title={item.title} number={item.number} reverse={item.reverse} className="w-1/2 max-[991px]:w-[66.6667%] max-[479px]:w-full" />
      <ScrollProgress as="div" className="w-[66.6%] pr-[1em] pb-[var(--cw-medium)] pl-[var(--cw-xxxs)] max-[479px]:w-full max-[479px]:pt-[var(--cw-xs)] max-[479px]:pb-[var(--cw-xxxs)]" endAt={0.6}>
        {item.paragraphs.map((p, i) => (
          <p key={i} className="cw-small">
            {i > 0 && (
              <>
                <br />
              </>
            )}
            <Words text={p} amount={0.1} />
          </p>
        ))}
      </ScrollProgress>
    </div>
  );
  return (
    <div className="relative z-[1] pt-[var(--cw-xl)]">
      <div className="cw-grid cw-grid-tight">
        {item.reverse ? (
          <>
            {text}
            {image}
          </>
        ) : (
          <>
            {image}
            {text}
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------- team */

/**
 * `#Team` — 3:4 portraits with a textured name tag bottom-left; clicking one
 * slides a full-screen card in from the right (`.team-modal`, left 100vw → 0)
 * with the portrait, a close button, the focus line and the bio.
 */
export function Team({ data }: { data: CwSite["team"] }) {
  const [open, setOpen] = useState<CwMember | null>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("overflow-hidden");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("overflow-hidden");
    };
  }, [open]);

  return (
    <section id="Team" className="relative z-[2] flex flex-col items-center overflow-clip pb-[var(--cw-xl)]">
      <div className="cw-container static">
        <SectionHeader data={data.header} />
        <div className="pt-[var(--cw-large)]">
          <div className="cw-grid cw-grid-tight gap-y-[var(--cw-medium)]">
            {data.members.map((m) => (
              <div key={m.name} className="col-span-3 max-[767px]:col-span-6 max-[479px]:col-span-12">
                <button type="button" onClick={() => setOpen(m)} className="relative block w-full cursor-pointer overflow-hidden px-[0.4em] text-left">
                  <div className="relative flex aspect-[3/4] items-end justify-center overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.image.src} alt={m.image.alt} width={m.image.width} height={m.image.height} loading="lazy" className="h-[120%] w-full object-cover" />
                  </div>
                  <div className="cw-texture absolute bottom-0 left-[0.4em] w-[66.6%] bg-[var(--cw-green)] py-[0.7em] pl-[0.7em]">
                    <div className="pr-[var(--cw-xs)] text-[var(--cw-bright)]">
                      <div className="cw-small font-medium">{m.name}</div>
                      <div className="cw-small">{m.role}</div>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* .team-modal */}
      <div
        className={cn(
          "fixed top-0 z-[50] flex h-screen w-screen flex-col items-center justify-center bg-[var(--cw-dark-85)] transition-[left] duration-700 ease-[cubic-bezier(.77,0,.175,1)]",
          open ? "left-0" : "pointer-events-none left-[100vw]",
        )}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
      >
        <button type="button" aria-label="Close" className="absolute inset-0 cursor-default" onClick={() => setOpen(null)} />
        {open && (
          <div className="cw-container">
            <div className="relative flex w-full flex-col items-start justify-center">
              <div className="cw-grid cw-grid-tight">
                <div className="relative col-[1/13] grid w-full grid-cols-9 bg-[var(--cw-bright)] max-[479px]:grid-cols-12">
                  <div className="relative z-[2] col-span-3 flex aspect-[3/4] items-end justify-center overflow-hidden max-[479px]:col-span-12">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={open.image.src} alt={open.image.alt} width={open.image.width} height={open.image.height} className="h-full w-full object-cover" />
                  </div>
                  <button
                    type="button"
                    aria-label="Close"
                    onClick={() => setOpen(null)}
                    className="cw-texture z-[4] -ml-[3em] flex h-[7em] w-[3em] items-center justify-start self-start bg-[var(--cw-green)] text-[var(--cw-bright)] max-[479px]:col-span-12 max-[479px]:ml-0"
                  >
                    <div className="relative ml-[0.7em] flex aspect-square h-[1.5em] w-[1.5em] items-center justify-center">
                      <div className="absolute h-px w-full rotate-45 bg-[var(--cw-bright)]" />
                      <div className="absolute h-px w-full -rotate-45 bg-[var(--cw-bright)]" />
                    </div>
                  </button>
                  <div className="cw-texture absolute top-0 left-[33.3%] min-h-[7em] bg-[var(--cw-green)] pt-[var(--cw-xs)] pr-0 pb-[1em] pl-[var(--cw-xs)] text-[var(--cw-bright)] max-[479px]:static max-[479px]:col-span-12 max-[479px]:mb-[var(--cw-xs)]">
                    <div className="pr-[var(--cw-xs)]">
                      <h3 className="cw-h-medium">{open.name}</h3>
                      <div className="cw-small">{open.role}</div>
                    </div>
                  </div>
                  <div className="col-[4/10] flex flex-col gap-[1em] self-end pb-[var(--cw-xs)] pl-[var(--cw-xxs)] text-[var(--cw-green)] max-[479px]:col-span-12 max-[479px]:pt-[var(--cw-xs)] max-[479px]:pb-[var(--cw-small)] max-[479px]:pl-0">
                    <p className="cw-normal">{open.focus}</p>
                    <p className="cw-small">
                      {open.bio.map((b, i) => (
                        <span key={i}>
                          {i > 0 && (
                            <>
                              <br />
                              <br />
                            </>
                          )}
                          {b}
                        </span>
                      ))}
                    </p>
                  </div>
                  <GridLines className="top-0" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- stories */

/**
 * `.turing-slider` — a 600vw-tall track whose sticky stage carries a
 * 305.5vw-wide 39-column grid: four stories (tag, paragraph, landscape photo)
 * with a numbered index rail along the top, translated horizontally by
 * scroll progress.
 */
export function Stories({ items }: { items: CwStory[] }) {
  return (
    <ScrollProgress as="section" className="relative z-[2] -mt-[20em] h-[600vw] w-screen overflow-clip pl-[3vw]">
      <div className="sticky top-0 flex min-h-screen items-center">
        <div
          className="grid w-[305.5vw] shrink-0 grid-cols-[minmax(auto,1fr)_repeat(38,1fr)] grid-rows-[min-content] place-items-[start_stretch] will-change-transform"
          style={{ transform: "translateX(calc(var(--p, 0) * (-305.5vw + 94vw)))" }}
        >
          {/* index rail */}
          <div className="col-[1/40] row-[1] -mt-[1em] grid h-px max-h-px grid-cols-[repeat(39,1fr)] border-t border-[var(--cw-bright-50)]">
            {items.map((s, i) => (
              <div key={s.number} className="-mt-[1.7em] flex flex-col items-center justify-start text-[var(--cw-paper)] max-[479px]:-mt-[3em]" style={{ gridColumn: `${1 + i * 10} / ${2 + i * 10}`, justifySelf: "start" }}>
                <div className="cw-small">{s.number}</div>
                <div className="h-[0.5em] w-[0.5em] rounded-full bg-[var(--cw-paper)]" />
              </div>
            ))}
          </div>
          {items.map((s, i) => {
            const c = 1 + i * 10;
            return (
              <StoryBlock key={s.number} story={s} col={c} />
            );
          })}
        </div>
      </div>
    </ScrollProgress>
  );
}

function StoryBlock({ story, col }: { story: CwStory; col: number }) {
  return (
    <>
      <div className="relative" style={{ gridColumn: `${col} / ${col + 3}`, gridRow: 1 }}>
        <Tag title={story.title} />
      </div>
      <div className="w-full self-end pr-[1em] pb-[6.5em] pl-[var(--cw-xxxs)] text-[var(--cw-bright)] max-[479px]:pt-[var(--cw-small)]" style={{ gridColumn: `${col} / ${col + 3}`, gridRow: 2 }}>
        {story.paragraphs.map((p, i) => (
          <p key={i} className="cw-small">
            {i > 0 && (
              <>
                <br />
              </>
            )}
            {p}
          </p>
        ))}
      </div>
      <div className="relative flex aspect-[3/4] items-end justify-start overflow-hidden" style={{ gridColumn: `${col + 5} / ${col + 9}`, gridRow: "1 / 3" }} data-story-image>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={story.image.src} alt="" width={story.image.width} height={story.image.height} loading="lazy" className="h-[120%] w-[120%] max-w-[120%] object-cover" />
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- machine 2 */

const scans: { n: number; dur: number; delay: number; from: string; to: string; ifrom: string; ito: string }[] = [
  { n: 1, dur: 2, delay: 0, from: "0vw", to: "32vw", ifrom: "0vw", ito: "-33vw" },
  { n: 2, dur: 2, delay: 0.38, from: "0vw", to: "32vw", ifrom: "0vw", ito: "-33vw" },
  { n: 3, dur: 1.76, delay: 0.72, from: "60vw", to: "33vw", ifrom: "-60em", ito: "-33em" },
  { n: 4, dur: 1.92, delay: 0.2, from: "60em", to: "33em", ifrom: "-60em", ito: "-33em" },
  { n: 5, dur: 2.14, delay: 0, from: "60em", to: "33em", ifrom: "-60em", ito: "-33em" },
  { n: 6, dur: 2.19, delay: 0.22, from: "0vw", to: "32vw", ifrom: "0vw", ito: "-33vw" },
  { n: 7, dur: 1.76, delay: 0.73, from: "0vw", to: "32em", ifrom: "0vw", ito: "-33vw" },
  { n: 8, dur: 2.14, delay: 0, from: "33vw", to: "60vw", ifrom: "-33vw", ito: "-60vw" },
];
const layerFile: Record<number, string> = { 1: "line1", 2: "p8", 3: "p5", 4: "p2", 5: "p4", 6: "p3", 7: "p7", 8: "p6" };

/**
 * `.machine-2` — a 180vh track with the second machine drawing pinned: eight
 * line layers each lit by a narrow scanning window that loops (t-8b80377c
 * family), the base drawing beneath, and four packs of three rotated rings
 * that scale 0.9 → 1 as the section scrolls (t-594992f3).
 */
export function Machine2() {
  return (
    <ScrollProgress as="div" className="relative z-[1] flex h-[180vh] flex-col items-center pt-[var(--cw-medium)] pb-[var(--cw-xl)] max-[479px]:top-[var(--cw-medium)] max-[479px]:h-screen max-[479px]:justify-center max-[479px]:overflow-clip">
      <div className="sticky top-0 flex h-screen items-center justify-start max-[479px]:static max-[479px]:h-auto max-[479px]:scale-150">
        <div className="cw-container">
          <div className="cw-grid cw-grid-tight">
            <div className="relative col-[3/11] max-[767px]:col-[1/13]" style={{ opacity: "calc(0.4 + 0.6 * clamp(0, var(--p, 0) / 0.5, 1))", transform: "scale(calc(0.9 + 0.1 * clamp(0, var(--p, 0) / 0.5, 1)))" }}>
              {scans.map((s) => (
                <div key={s.n} className="absolute top-0 left-0 h-full w-full">
                  <div className="cw-scan-mask" style={{ ["--dur" as string]: `${s.dur}s`, ["--delay" as string]: `${s.delay}s`, ["--from" as string]: s.from, ["--to" as string]: s.to }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${A}/machine2/${layerFile[s.n]}.svg`} alt="" width={921} height={619} className="cw-scan-img" style={{ ["--dur" as string]: `${s.dur}s`, ["--delay" as string]: `${s.delay}s`, ["--ifrom" as string]: s.ifrom, ["--ito" as string]: s.ito }} />
                  </div>
                </div>
              ))}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${A}/machine2/machine-2b.svg`} alt="" width={921} height={619} className="w-[62.66vw] max-w-[62.66vw]" />
            </div>
            <div className="col-[6/8] ml-[1.9vw] flex flex-col items-center justify-start gap-[1.7vw] max-[479px]:ml-[5vw]">
              {[0, 1, 2, 3].map((p) => (
                <div key={p} className="flex flex-col items-center">
                  {[0, 60, 120].map((deg) => (
                    <div key={deg} className="mb-[0.1vw] w-[3vw]" style={{ transform: `rotate(${deg}deg) scale(calc(0.9 + 0.2 * clamp(0, var(--p, 0) / 0.5, 1)))` }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${A}/machine2/circle.svg`} alt="" width={44} height={44} className="w-full" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ScrollProgress>
  );
}

/* ------------------------------------------------------------------ footer */

/** `#Footer` — a 100vh green-paper panel: "Let's Talk" header, the contact form and the email. */
export function Footer({ data }: { data: CwSite["footer"] }) {
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  return (
    <footer id="Footer" className="cw-texture relative z-[2] flex h-screen w-screen items-end justify-center bg-[var(--cw-green)]">
      <div className="flex h-screen flex-col items-start justify-between pt-[var(--cw-medium)] text-[var(--cw-bright)]">
        <div className="flex flex-col justify-between">
          <div className="cw-container">
            <div className="border-t border-b border-[var(--cw-bright-50)]">
              <div className="cw-grid cw-grid-tight">
                <div className="col-[1/8] max-[767px]:col-[1/13]">
                  <h2 className="cw-h-big">{data.title}</h2>
                </div>
                <div className="col-[8/13] flex flex-col items-start gap-[var(--cw-small)] border-l border-[var(--cw-bright-50)] pb-[var(--cw-medium)] max-[767px]:col-[1/13] max-[479px]:border-t max-[479px]:border-l-0">
                  <div className="pt-[var(--cw-xxxs)] pl-[var(--cw-xs)] max-[479px]:pl-0" />
                  <div className="flex items-center pl-[var(--cw-xs)] max-[479px]:pl-0">
                    <p className="cw-normal">{data.summary}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex h-full flex-col justify-between">
          <div className="cw-container h-full">
            <div className="cw-grid cw-grid-tight h-full grid-flow-col grid-rows-[min-content_auto] content-between">
              <form
                ref={formRef}
                className="col-[1/7] row-[1/3] flex h-full flex-col justify-end self-end pt-[0.7em] pb-[var(--cw-small)] max-[767px]:col-[1/13] max-[479px]:pb-[var(--cw-medium)]"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                  formRef.current?.reset();
                }}
              >
                <input className="cw-field cw-small" name="name" placeholder={data.placeholders.name} required />
                <input className="cw-field cw-small" name="email" type="email" placeholder={data.placeholders.email} required />
                <textarea className="cw-field cw-small h-[var(--cw-large)]" name="message" placeholder={data.placeholders.message} />
                <button type="submit" className="cw-btn cw-small mt-[1em] self-start font-medium">
                  {sent ? "Thank you!" : data.submit}
                </button>
              </form>
              <div className="col-[8/13] row-[1/3] flex h-full min-h-full flex-col justify-between self-end max-[767px]:col-[1/13] max-[767px]:row-auto">
                <div className="flex flex-1 flex-col justify-end gap-[0.3em] border-l border-[var(--cw-bright-50)] pt-[var(--cw-xxxs)] pb-[var(--cw-small)] pl-[var(--cw-xs)] max-[479px]:border-l-0 max-[479px]:pl-0">
                  <div className="cw-small">
                    {data.contactLabel}{" "}
                    <a href={`mailto:${data.email}`} className="font-medium text-[var(--cw-paper)] underline">
                      {data.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <GridLines strong className="opacity-100" />
    </footer>
  );
}
