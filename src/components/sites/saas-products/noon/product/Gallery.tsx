"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { NoonProduct } from "../types";

/**
 * `.gallery` — on mobile a horizontal scroll-snap rail (85% slides, 4:5
 * frames); from 768px the slides stack and crossfade (0.6s), advancing every
 * 4s unless hovered, with the dot strip pinned bottom-right.
 */
export function Gallery({ slides, title }: { slides: NoonProduct["gallery"]; title: string }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (slides.length < 2) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    let timer: number | undefined;
    const start = () => {
      stop();
      if (desktop.matches) {
        timer = window.setInterval(() => {
          if (!hovered) setIndex((i) => (i + 1) % slides.length);
        }, 4000);
      }
    };
    const stop = () => {
      if (timer) window.clearInterval(timer);
      timer = undefined;
    };
    start();
    desktop.addEventListener("change", start);
    return () => {
      stop();
      desktop.removeEventListener("change", start);
    };
  }, [slides.length, hovered]);

  return (
    <div
      className="relative h-full w-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="nw-no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto md:relative md:block md:h-full md:overflow-hidden">
        {slides.map((s, i) => (
          <div
            key={s.image.src}
            className={cn("nw-gallery-slide flex-[0_0_85%] snap-start only:flex-[0_0_100%]", i === index && "is-active")}
          >
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-[20px] md:aspect-auto md:h-full"
              style={{ ["--frame-ar" as string]: s.aspect }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.image.src}
                alt={title}
                width={s.image.width}
                height={s.image.height}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                sizes="(min-width: 768px) 50vw, 85vw"
                className="absolute inset-0 h-full w-full object-cover md:static"
              />
            </div>
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <div className="absolute right-5 bottom-3 z-[3] hidden gap-1 rounded-[12px] bg-[var(--nw-titanium)] px-4 py-3 md:flex">
          {slides.map((s, i) => (
            <button
              key={s.image.src}
              type="button"
              aria-label={`Image ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={cn("h-1 w-1 rounded-full", i === index ? "bg-[var(--nw-rock)]" : "bg-[var(--nw-gray-light)]")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
