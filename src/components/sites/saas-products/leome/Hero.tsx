"use client";

import { useEffect, useRef } from "react";
import type { LeomeSite } from "./types";
import { Bolt, Signet } from "./primitives";

/**
 * Preloader + `.section.is_hero`. The hero is `position: sticky; top: 0`, so
 * the following full-screen parallax panel slides over it, while the hero
 * image scales from 1 to 1.5 in step with that scroll (IX3 "hero-img").
 * The entrance is the live timeline replayed with CSS keyframes: four bolts
 * converge, the signet rises, the panel lifts away at 2.4s, then the four
 * headline words, the image wipe (width 0→100%) and the category labels.
 */
export function Hero({ site, replayed }: { site: LeomeSite; replayed?: boolean }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    const section = sectionRef.current;
    if (!img || !section) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, section.offsetHeight)));
      img.style.transform = `scale(${1 + 0.5 * p})`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  const { hero } = site;
  return (
    <>
      {!replayed && (
        <div className="lm-preloader fixed inset-x-0 top-0 z-[200] flex h-full w-full items-center justify-center bg-[var(--lm-green-dark)]" aria-hidden="true">
          <div className="relative flex h-[18em] w-[18em] items-center justify-center">
            <Bolt className="lm-preloader-bolt absolute top-0 left-0 [--bx:8.3em] [--by:8.3em]" />
            <Bolt className="lm-preloader-bolt absolute top-0 right-0 [--bx:-8.3em] [--by:8.3em]" />
            <Bolt className="lm-preloader-bolt absolute bottom-0 left-0 [--bx:8.3em] [--by:-8.3em]" />
            <Bolt className="lm-preloader-bolt absolute right-0 bottom-0 [--bx:-8.3em] [--by:-8.3em]" />
            <div className="w-[9em] overflow-hidden">
              <Signet className="lm-preloader-signet w-full" />
            </div>
          </div>
        </div>
      )}

      <section ref={sectionRef} className="lm-section sticky top-0 flex min-h-svh w-full flex-col items-center justify-between pb-[1.5em]">
        <div className="h-0 w-0" />
        <div className="lm-container">
          <div className="relative flex flex-col items-center justify-center gap-[0.5em]">
            <HeadingRow words={[hero.words[0], hero.words[1]]} offset={0} />
            <div className="relative mx-auto flex min-h-[21.33em] w-[32em] max-w-full items-center justify-center overflow-hidden max-[479px]:min-h-[17.5em] max-[479px]:w-full">
              <div className="lm-hero-img-wrap absolute inset-0 mx-auto flex h-full items-center justify-center overflow-hidden">
                <div className="absolute inset-y-0 mx-auto flex aspect-[3/2] w-[32em] items-center justify-center overflow-hidden max-[479px]:w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    ref={imgRef}
                    src={hero.image.src}
                    alt={hero.image.alt}
                    width={hero.image.width}
                    height={hero.image.height}
                    fetchPriority="high"
                    className="h-full w-full object-cover will-change-transform"
                  />
                </div>
              </div>
            </div>
            <HeadingRow words={[hero.words[2], hero.words[3]]} offset={2} second />
          </div>
        </div>
        <div className="lm-container">
          <div className="flex justify-between gap-[1em] overflow-hidden">
            {hero.bottom.map((t, i) => (
              <div key={t} className="lm-hero-bottom-txt text-[0.75em]" style={{ ["--i" as string]: i }}>
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function HeadingRow({ words, offset, second }: { words: [string, string]; offset: number; second?: boolean }) {
  return (
    <div className="flex w-auto items-center justify-between gap-[1.1em]">
      {words.map((w, i) => (
        <h1 key={w} className={`lm-h1 relative leading-[1.2] ${second ? "text-white" : ""}`}>
          <span className="block overflow-hidden">
            <span className="lm-hero-word" style={{ ["--i" as string]: offset + i }}>
              {w}
            </span>
          </span>
        </h1>
      ))}
    </div>
  );
}
