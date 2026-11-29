"use client";

import type { CwSite } from "./types";
import { CookieBanner } from "./Nav";
import { Chars, GridLines, ScrollProgress } from "./primitives";

const A = "/sites/crosswalk/hero";

/**
 * The 22 pieces of the hero machine drawing. Circle rings sit at fixed em
 * offsets from the drawing's origin; the ten "p" layers are full 951×428
 * canvases stacked at the origin. Each fades/slides in on load with the IX3
 * timing (t-bcd9da18).
 */
const circles: { k: string; c: 1 | 2 | 3 | 4; top: string; left: string; y: string; t: number }[] = [
  { k: "i1", c: 1, top: "1.5em", left: "11.4em", y: "25em", t: 1.16 },
  { k: "i5", c: 1, top: "1.5em", left: "24.8em", y: "25em", t: 1.36 },
  { k: "i9", c: 1, top: "1.5em", left: "38.5em", y: "25em", t: 1.47 },
  { k: "i2", c: 2, top: "-4.5em", left: "16em", y: "-15em", t: 1.41 },
  { k: "i6", c: 2, top: "-4.5em", left: "29.5em", y: "-15em", t: 1.61 },
  { k: "i10", c: 2, top: "-4.5em", left: "43em", y: "-15em", t: 1.72 },
  { k: "i3", c: 3, top: "-11.5em", left: "16em", y: "15em", t: 1.16 },
  { k: "i7", c: 3, top: "-11.5em", left: "29.5em", y: "15em", t: 1.36 },
  { k: "i11", c: 3, top: "-11.5em", left: "43em", y: "15em", t: 1.47 },
  { k: "i4", c: 4, top: "-14em", left: "20.7em", y: "-25em", t: 1.37 },
  { k: "i8", c: 4, top: "-14em", left: "34em", y: "-25em", t: 1.57 },
  { k: "i12", c: 4, top: "-14em", left: "48em", y: "-25em", t: 1.68 },
];
const parts: { n: number; x?: string; y?: string; t: number }[] = [
  { n: 13, x: "20em", t: 1.72 },
  { n: 14, x: "20em", t: 1.96 },
  { n: 15, y: "5em", t: 2.12 },
  { n: 16, y: "-5em", t: 2.24 },
  { n: 17, y: "5em", t: 2.36 },
  { n: 18, y: "-5em", t: 2.48 },
  { n: 19, y: "5em", t: 2.6 },
  { n: 20, y: "-5em", t: 2.72 },
  { n: 21, x: "-20em", t: 2.06 },
  { n: 22, x: "-20em", t: 2.16 },
];
const circleWidth = { 1: "7.8em", 2: "12em", 3: "12em", 4: "7.8em" } as const;

/**
 * `.hero-home-container` — sticky 100vh green-paper panel: the machine
 * drawing assembles itself, then the two headline lines rise, the subtitle
 * fades in and the nav / scroll arrow / cookie banner follow. The page's
 * `.hero-mask` (12 full-height stripes + two thin side rails) retracts first.
 */
export function Hero({ data, cookie }: { data: CwSite["hero"]; cookie: CwSite["cookie"] }) {
  return (
    <>
      {/* .hero-mask */}
      <div className="pointer-events-none fixed top-0 z-30 flex h-screen w-screen flex-col items-center" aria-hidden="true">
        <div className="cw-container">
          <div className="cw-grid cw-grid-tight">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="cw-stripe w-full" style={{ ["--i" as string]: i }} />
            ))}
          </div>
        </div>
        <div className="cw-stripe cw-stripe-side absolute left-0 w-[3vw] max-[479px]:w-[5vw]" />
        <div className="cw-stripe cw-stripe-side cw-stripe-side-right absolute right-0 w-[3vw] max-[479px]:w-[5vw]" />
      </div>

      <header id="top" className="cw-texture sticky top-0 z-0 flex h-screen w-screen items-end justify-center bg-[var(--cw-green)] max-[479px]:h-svh">
        <CookieBanner data={cookie} />

        {/* .hero-text-container */}
        <div className="relative z-[2] flex flex-col items-center justify-end pb-[var(--cw-xs)]">
          <div className="cw-container">
            <div className="cw-grid">
              <div className="col-[1/11] text-[var(--cw-bright)] max-[479px]:col-[1/13]">
                <h1 className="cw-h-ultra">
                  {data.title.map((line, i) => (
                    <span key={line} className="block overflow-hidden">
                      <span className="cw-hero-line" style={{ ["--i" as string]: i }}>
                        {line}
                      </span>
                    </span>
                  ))}
                </h1>
              </div>
              <div className="cw-hero-sub relative z-[2] col-[3/11] h-full pt-[1.3em] pl-[8em] text-[var(--cw-bright)] max-[991px]:col-[2/12] max-[767px]:col-[1/13] max-[767px]:pl-0">
                <div className="flex h-full flex-col items-center justify-end pb-[var(--cw-xxxs)]">
                  <p className="cw-normal text-[1.35em] max-[479px]:text-[1.7em]">{data.subtitle}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* .hero-machine-container */}
        <div className="absolute z-[1] flex h-screen w-full items-center justify-center max-[767px]:h-svh">
          <div className="cw-container">
            <div className="flex justify-center">
              <div className="relative bottom-[6em] flex h-[26.75em] w-[59.44em] max-w-full flex-col items-center justify-center max-[767px]:scale-90 max-[479px]:scale-[.85]">
                {parts.map((p) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={p.n}
                    src={`${A}/p${p.n}.svg`}
                    alt=""
                    width={951}
                    height={428}
                    className="cw-machine-piece absolute top-0 left-0 h-full w-full"
                    style={{ ["--t" as string]: `${p.t}s`, ["--x" as string]: p.x ?? "0", ["--y" as string]: p.y ?? "0" }}
                  />
                ))}
                {circles.map((c) => (
                  <div
                    key={c.k}
                    className="cw-machine-piece absolute"
                    style={{ top: `calc(13.375em + ${c.top})`, left: c.left, width: circleWidth[c.c], ["--t" as string]: `${c.t}s`, ["--y" as string]: c.y }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${A}/circle${c.c}.svg`} alt="" width={128} height={128} className="h-auto w-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <GridLines strong className="opacity-100" />

        {/* .scroll-arrow */}
        <div className="cw-arrow-in absolute right-[0.5em] bottom-[var(--cw-xxs)] flex h-[5.5em] w-[var(--cw-xxs)] items-center justify-center rounded-[1em] bg-[var(--cw-dark)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sites/crosswalk/arrow.svg" alt="" className="h-[70%] w-auto" />
        </div>
      </header>
    </>
  );
}

/** `.hero-statement` — the large paragraph, characters scrubbed in by scroll. */
export function Statement({ text }: { text: string }) {
  return (
    <div className="relative z-[1] flex flex-col items-center py-[var(--cw-large)]">
      <div className="cw-container">
        <ScrollProgress as="div" className="w-full leading-[1.2]" endAt={0.75}>
          <p className="cw-large">
            <Chars text={text} amount={0.6} fade />
          </p>
        </ScrollProgress>
      </div>
    </div>
  );
}
