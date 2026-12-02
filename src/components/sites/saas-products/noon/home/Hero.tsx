"use client";

import { useEffect, useRef } from "react";
import type { NoonHero, NoonTrustItem } from "../types";
import { Btn } from "../primitives";
import { Reveal } from "../Reveal";

/**
 * `.hero`: a full-bleed background image (separate mobile / desktop crops) with
 * the copy pinned bottom-left, then the 46px trust marquee underneath. On
 * mobile the block pulls up under the header (margin -50px) and the header
 * icons take the hero tint while it is in view (IntersectionObserver with a
 * -100px top margin); on desktop the grid is exactly 100svh minus the chrome.
 */
export function Hero({ hero, trust }: { hero: NoonHero; trust: NoonTrustItem[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) root.style.setProperty("--nw-header-icon-color-home-mobile", hero.tint);
        else root.style.removeProperty("--nw-header-icon-color-home-mobile");
      },
      { rootMargin: "-100px 0px 0px 0px", threshold: 0 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      root.style.removeProperty("--nw-header-icon-color-home-mobile");
    };
  }, [hero.tint]);

  return (
    <div className="nw-wrap">
      <div ref={ref} className="-mx-[18px] -mt-[50px] w-[calc(100%+36px)] md:mx-0 md:mt-0 md:w-full">
        <Reveal className="nw-head grid grid-rows-[auto_auto] font-semibold md:h-[calc(100svh-144px)] md:grid-rows-[1fr_46px]">
          <div
            className="nw-fade-in relative flex aspect-[354/620] w-full bg-[image:var(--hero-mobile)] bg-cover bg-center md:aspect-auto md:h-full md:rounded-[30px] md:bg-[image:var(--hero-desktop)]"
            style={
              {
                "--hero-mobile": `url(${hero.mobileImage})`,
                "--hero-desktop": `url(${hero.desktopImage})`,
                color: hero.color,
              } as React.CSSProperties
            }
          >
            <div className="absolute right-5 bottom-5 left-5 text-center md:right-auto md:bottom-10 md:left-10 md:text-left">
              <h1 className="mx-auto max-w-[600px] px-8 text-[30px] leading-[1.05] font-semibold tracking-[-0.05em] md:m-0 md:p-0 md:text-[46px]">
                {hero.title}
              </h1>
              <p className="mx-auto mt-3 max-w-[600px] text-[12px] leading-4 tracking-[-0.02em] md:mx-0 md:text-[20px] md:leading-6">
                {hero.description}
              </p>
              <div className="mt-5 flex flex-col items-center gap-3 md:flex-row md:items-start">
                <Btn
                  href={hero.primary.href}
                  className="mb-6 h-10 w-[95%] p-0 md:hidden"
                  style={{ borderColor: hero.color, color: hero.color }}
                >
                  {hero.primary.label}
                </Btn>
                <Btn
                  href={hero.primary.href}
                  className="hidden md:inline-flex"
                  style={{ backgroundColor: hero.color, borderColor: hero.color, color: "#161616" }}
                >
                  {hero.primary.label}
                </Btn>
                <Btn
                  href={hero.secondary.href}
                  className="hidden md:inline-flex"
                  style={{ borderColor: hero.color, color: hero.color }}
                >
                  {hero.secondary.label}
                </Btn>
              </div>
            </div>
          </div>
          <TrustMarquee items={trust} />
        </Reveal>
      </div>
    </div>
  );
}

/** `.trust`: three copies of the claims scrolling left, the review stars pinned on desktop. */
function TrustMarquee({ items }: { items: NoonTrustItem[] }) {
  const starred = items.find((i) => i.stars);
  return (
    <div className="relative h-[46px] overflow-hidden">
      <div className="flex h-full items-center">
        {[0, 1, 2].map((copy) => (
          <div key={copy} className="nw-marquee" aria-hidden={copy > 0}>
            {items.map((item) => (
              <span
                key={item.label}
                className={`ml-8 flex items-center whitespace-nowrap md:ml-12 ${item.stars ? "md:hidden" : ""}`}
              >
                {item.stars ? (
                  <span className="relative top-[-0.5px] mr-2 text-[13px] leading-none tracking-[0.1em] text-[var(--nw-ink)]">
                    ★★★★★
                  </span>
                ) : (
                  <span className="mr-2 h-[9px] w-[9px] flex-shrink-0 rounded-full bg-[var(--nw-cloud)]" />
                )}
                <span className="nw-mono text-[12.5px] leading-[14px] font-normal text-[var(--nw-ink)] uppercase">
                  {item.label}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
      {starred && (
        <div className="absolute inset-y-0 left-0 z-[2] hidden items-center bg-[var(--nw-bg)] pr-5 md:flex">
          <span className="relative top-[-0.5px] mr-2 text-[13px] leading-none tracking-[0.1em] text-[var(--nw-ink)]">
            ★★★★★
          </span>
          <span className="nw-mono text-[12.5px] leading-[14px] font-normal text-[var(--nw-ink)] uppercase">
            {starred.label}
          </span>
        </div>
      )}
    </div>
  );
}
