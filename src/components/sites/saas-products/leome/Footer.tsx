"use client";

import { useEffect, useRef } from "react";
import type { LeomeSite } from "./types";
import { Bolt, Chars, Signet, leomeHref } from "./primitives";

/**
 * `.footer` — the dark panel sits 1.75em inside the footer so the photo
 * behind it shows as a frame. Signet + two link columns, then the firm name
 * fitted to the full container width (data-fit-width: chars rise in a 60ms
 * cascade on first view), then the credit / legal row.
 */
export function Footer({ data }: { data: LeomeSite["footer"] }) {
  const fitRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);

  // initTextFitToWidth(): scale the font until the line fills its parent.
  useEffect(() => {
    const el = fitRef.current;
    const parent = midRef.current;
    if (!el || !parent) return;
    const fit = () => {
      const available = parent.clientWidth;
      if (available <= 0) return;
      let size = parseFloat(getComputedStyle(el).fontSize) || 16;
      for (let i = 0; i < 5; i++) {
        const width = el.getBoundingClientRect().width;
        if (width <= 0) break;
        const ratio = available / width;
        if (Math.abs(ratio - 1) < 0.002) break;
        size *= ratio;
        el.style.fontSize = `${size}px`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    document.fonts?.ready.then(fit);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const year = new Date().getFullYear();
  return (
    <footer className="relative z-[2] p-[1.75em] max-[479px]:px-[1em] max-[479px]:pt-[1em]">
      <div className="relative z-[1] h-full bg-[var(--lm-green-main)] pt-[6em] pb-[1.75em]">
        <div className="lm-container">
          <div className="grid w-full grid-cols-12 items-start gap-x-[var(--lm-gap)] gap-y-[3em] max-[767px]:grid-cols-6">
            <a href={leomeHref("/")} aria-label="Leome & Partners" className="col-span-6 flex w-full max-w-[12.25em] items-center justify-center no-underline">
              <Signet className="w-full" />
            </a>
            <div className="col-span-3">
              <ul className="m-0 flex list-none flex-col items-start gap-[0.5em] p-0">
                {data.links.map((l) => (
                  <li key={l.label} className="relative m-0 flex items-center justify-center overflow-hidden p-0">
                    <a href={leomeHref(l.href)} className="lm-chars-hover inline-block overflow-hidden pl-[0.075em] text-[1.5em] leading-[1.1] font-normal no-underline">
                      <Chars text={l.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-3 flex justify-between">
              <div>
                <p className="m-0 text-[1em] leading-[1.5] font-normal">
                  {data.hoursLabel}
                  <br />
                  <br />
                  {data.hours.map((h, i) => (
                    <span key={h}>
                      {h}
                      {i < data.hours.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
              <Bolt />
            </div>
          </div>

          <div ref={midRef} className="mt-[12.5em] mb-[3em] w-full [container-type:inline-size]">
            <div ref={fitRef} className="relative left-[-0.05em] inline-block overflow-hidden text-[10vw] leading-none tracking-[-0.02em] whitespace-nowrap">
              {[...data.display].map((ch, i) => (
                <span key={i} className="lm-split-line inline-block" style={{ ["--lm-split-delay" as string]: `${i * 0.06}s`, transitionDuration: "1.7s", whiteSpace: ch === " " ? "pre" : undefined }}>
                  {ch}
                </span>
              ))}
            </div>
          </div>

          <div className="grid w-full grid-cols-12 items-start gap-x-[var(--lm-gap)] gap-y-[3em] text-[0.75em] uppercase max-[767px]:grid-cols-6">
            <div className="col-span-6">
              <a href={data.credit.href} className="no-underline">
                {data.credit.label}
              </a>
            </div>
            <div className="col-span-3">
              <a href={leomeHref(data.legal[0].href)} className="no-underline">
                {data.legal[0].label}
              </a>
            </div>
            <div className="col-span-3 flex justify-between">
              <a href={leomeHref(data.legal[1].href)} className="no-underline">
                {data.legal[1].label}
              </a>
              <div>{year}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0">
        <div className="h-full w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={data.background.src} alt="" width={data.background.width} height={data.background.height} loading="lazy" className="h-full w-full object-cover" />
        </div>
      </div>
    </footer>
  );
}
