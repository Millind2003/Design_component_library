"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { NoonHerb, NoonHerbalIndex } from "./types";
import { noonAssets } from "./primitives";
import { Reveal } from "./Reveal";

/**
 * `.herbal-page` — a centred 60px title, the mushroom cover at 2.8:1, then the
 * 26 ingredient cards in a wrapping, centred grid. Each card is a button that
 * crossfades (0.5s) between its front (drawing, latin name, description,
 * "Best For") and back (origins, why we use it, key studies, used in).
 */
export function HerbalIndex({ data }: { data: NoonHerbalIndex }) {
  return (
    <section className="px-4 pb-[300px] md:px-[30px]">
      <Reveal className="flex flex-col md:items-center">
        <h1 className="nw-head order-2 mt-7 text-[32px] leading-[34px] font-bold md:order-none md:mt-[74px] md:max-w-[1050px] md:text-center md:text-[60px] md:leading-none md:tracking-[-0.05em]">
          {data.title}
        </h1>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={data.cover.src}
          alt=""
          width={data.cover.width}
          height={data.cover.height}
          className="mt-16 aspect-[0.8/1] w-full rounded-[30px] object-cover md:mt-20 md:aspect-[2.8/1]"
        />
      </Reveal>
      <div className="mt-11 flex flex-wrap justify-center gap-6">
        {data.herbs.map((herb) => (
          <Reveal key={herb.number}>
            <HerbCard herb={herb} bestForLabel={data.bestForLabel} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function HerbCard({ herb, bestForLabel }: { herb: NoonHerb; bestForLabel: string }) {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) return;
        toggle();
      }}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
      className={cn(
        "nw-herb relative block h-[500px] w-[358px] max-w-[calc(100vw-32px)] cursor-pointer text-left text-[var(--nw-charcoal-dark)] focus-visible:rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--nw-ink)] md:w-[409px]",
        flipped && "is-flipped",
      )}
      style={{ ["--herb-color" as string]: herb.color }}
    >
      {/* front */}
      <span className="nw-herb__face nw-herb__face--front">
        <span className="flex justify-between">
          <span className={labelClass}>{herb.number}</span>
          <Dot />
        </span>
        <span className="mt-10 flex flex-1 flex-col justify-between md:mt-16">
          <span>
            {herb.icon && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={herb.icon.src} alt="" width={90} height={90} loading="lazy" />
            )}
            <span className="nw-ui mt-2 block text-[18px] font-bold tracking-[-0.05em]">{herb.title}</span>
            <span className={cn(labelClass, "mt-2 block")}>{herb.latin}</span>
            <span className="mt-1 block text-[14px]">{herb.description}</span>
          </span>
          <span>
            <span className={cn(labelClass, "mb-1 block")}>{bestForLabel}</span>
            <span className="flex items-center justify-between text-[14px]">
              {herb.bestFor}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={noonAssets.arrowRightUp} alt="" width={24} height={24} className="nw-herb__arrow" />
            </span>
          </span>
        </span>
      </span>
      {/* back */}
      <span className="nw-herb__face nw-herb__face--back">
        <span className="flex justify-between">
          <span className={labelClass}>
            {herb.number} &nbsp; {herb.title}
          </span>
          <Dot />
        </span>
        <span className="mt-5 flex flex-1 flex-col justify-between">
          <span>
            {herb.back.map((section) => (
              <span key={section.label} className="block">
                <span className={cn(labelClass, "mt-4 mb-1 block first:mt-0")}>{section.label}</span>
                {"studies" in section ? (
                  section.studies.map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      target="_blank"
                      rel="noopener"
                      className="mt-1 block text-[14px] underline"
                    >
                      {s.label}
                    </a>
                  ))
                ) : (
                  <span className="mt-1 block text-[14px]">{section.text}</span>
                )}
              </span>
            ))}
          </span>
        </span>
      </span>
    </div>
  );
}

const labelClass = "nw-ui text-[12px] font-bold tracking-[-0.02em]";

function Dot() {
  return <span className="h-[22px] w-[22px] rounded-full bg-[var(--herb-color)]" />;
}
