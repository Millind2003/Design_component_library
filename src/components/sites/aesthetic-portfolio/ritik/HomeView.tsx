"use client";

import React, { useState } from "react";
import {
  AI_TOOLS,
  HOW_I_WORK_PRINCIPLES,
  PHOTON_STRIP,
  SANA_STRIP,
  SCREENS_GALLERY,
} from "./data";
import {
  DragStrip,
  GalleryStrips,
  HeroPortraitStage,
  HowIWorkStage,
  HowIWorkStageMobile,
  SkimParagraph,
  TldrFloating,
  TldrToggle,
  TypewriterWords,
  WorkHeading,
} from "./effects";
import { ArrowRightIcon, ChevronDownIcon } from "./icons";
import type { RitikPageId } from "./types";

interface HomeViewProps {
  onNavigate: (page: RitikPageId, hash?: string) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const [openPrinciple, setOpenPrinciple] = useState(0);

  return (
    <>
      {/* --------------------------------------------------------------------
       * HERO + HALFTONE PORTRAIT
       * ------------------------------------------------------------------ */}
      <section className="relative mx-auto w-full max-w-6xl px-5 pt-2 pb-12 sm:px-8 md:pt-16 md:pb-24 lg:pt-20">
        <HeroPortraitStage />

        <div className="relative z-10 lg:max-w-[78%]">
          <h1
            data-rg-hero-heading="true"
            className="max-w-[24ch] font-rg-display text-[2.125rem] leading-[1.14] font-medium sm:text-5xl md:max-w-none md:text-[3.75rem] md:leading-[1.08]"
          >
            <span className="md:hidden">
              I design AI-native products for B2B SaaS companies
              <br />
              and ship them <TypewriterWords words={["fast", "right"]} />
            </span>
            <span className="hidden md:inline">
              <span className="block">I design AI-native products</span>
              <span className="block">for B2B SaaS companies</span>
              <span className="block">
                and ship them <TypewriterWords words={["fast", "right"]} />
              </span>
            </span>
          </h1>

          <div className="mt-8 max-w-[56ch] space-y-3 text-[1.0625rem] leading-relaxed text-pretty text-[var(--rg-muted)] md:mt-10 md:text-[1.25rem]">
            <p>
              I&apos;m a product designer with over three years of experience, mostly
              working with early and growth-stage startups that want to move
              fast and get it right. I take on complex business problems and
              understand them to the core.
            </p>
            <p>Then, with AI, I design the solution way faster.</p>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------
       * WORK SECTION (Photon Pulse strip, Sana strip, 2-col Website grid)
       * ------------------------------------------------------------------ */}
      <section id="work" className="pt-14 pb-12 md:pt-24 md:pb-20">
        <div className="mx-auto mb-8 w-full max-w-6xl px-5 sm:px-8">
          <WorkHeading />
        </div>

        <div className="space-y-16 md:space-y-24">
          {/* Slide 1: Photon Pulse */}
          <div>
            <div
              data-cursor-label="View case study"
              onClick={() => onNavigate("photon-pulse")}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onNavigate("photon-pulse");
              }}
              className="group cursor-pointer space-y-5"
            >
              <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                <div className="md:grid md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
                  <div className="md:col-start-2">
                    <p className="font-rg-label text-[0.8125rem] font-semibold tracking-[0.05em] text-[var(--rg-accent)] uppercase">
                      Product design{" "}
                      <span className="text-[var(--rg-accent)]/40">/</span> Photon Pulse{" "}
                      <span className="text-[var(--rg-accent)]/40">/</span> 2025
                    </p>
                    <p className="mt-2 max-w-[44ch] text-[1.0625rem] leading-[1.55] text-[var(--rg-muted)] md:text-[1.1875rem]">
                      Designed a product that turned a traditional law firm into an
                      AI-Native IP Tech company.
                    </p>
                  </div>
                </div>
              </div>
              <DragStrip tiles={PHOTON_STRIP} />
            </div>
          </div>

          {/* Slide 2: Sana */}
          <div>
            <div
              data-cursor-label="View case study"
              onClick={() => onNavigate("sana")}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onNavigate("sana");
              }}
              className="group cursor-pointer space-y-5"
            >
              <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                <div className="md:grid md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
                  <div className="md:col-start-2">
                    <p className="font-rg-label text-[0.8125rem] font-semibold tracking-[0.05em] text-[var(--rg-accent)] uppercase">
                      Product design{" "}
                      <span className="text-[var(--rg-accent)]/40">/</span> Sana{" "}
                      <span className="text-[var(--rg-accent)]/40">/</span> 2026
                    </p>
                    <p className="mt-2 max-w-[44ch] text-[1.0625rem] leading-[1.55] text-[var(--rg-muted)] md:text-[1.1875rem]">
                      Designed the product, a venture studio, and its portfolio
                      companies run on.
                    </p>
                  </div>
                </div>
              </div>
              <DragStrip tiles={SANA_STRIP} />
            </div>
          </div>

          {/* Slide 3: Websites (2-column) + View more */}
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div className="md:grid md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
              <div className="md:col-start-2">
                <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
                  <button
                    type="button"
                    data-cursor-label="View project"
                    onClick={() => onNavigate("shifu-ventures-site")}
                    className="group block cursor-pointer text-left"
                  >
                    <p className="font-rg-label text-[0.8125rem] font-semibold tracking-[0.05em] text-[var(--rg-accent)] uppercase">
                      Website design{" "}
                      <span className="text-[var(--rg-accent)]/40">/</span> Shifu Ventures{" "}
                      <span className="text-[var(--rg-accent)]/40">/</span> 2025-26
                    </p>
                    <div className="mt-3 aspect-[16/10] overflow-hidden border border-[var(--rg-hairline)] shadow-[0_1px_12px_rgba(28,27,23,0.07)]">
                      <img
                        src="/sites/ritik/images/sv-site-01.jpg"
                        alt="Shifu Ventures website"
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-3 text-[1rem] leading-[1.55] text-[var(--rg-muted)]">
                      Took the venture studio&apos;s website in-house. Redesigned it
                      entirely with AI.
                    </p>
                  </button>

                  <button
                    type="button"
                    data-cursor-label="View project"
                    onClick={() => onNavigate("shifu-foundation-site")}
                    className="group block cursor-pointer text-left"
                  >
                    <p className="font-rg-label text-[0.8125rem] font-semibold tracking-[0.05em] text-[var(--rg-accent)] uppercase">
                      Website design{" "}
                      <span className="text-[var(--rg-accent)]/40">/</span> Shifu
                      Foundation <span className="text-[var(--rg-accent)]/40">/</span> 2025-26
                    </p>
                    <div className="mt-3 aspect-[16/10] overflow-hidden border border-[var(--rg-hairline)] shadow-[0_1px_12px_rgba(28,27,23,0.07)]">
                      <img
                        src="/sites/ritik/images/sf-site-01.jpg"
                        alt="Shifu Foundation website"
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-3 text-[1rem] leading-[1.55] text-[var(--rg-muted)]">
                      Vibe-coded a website for a nonprofit that works for India&apos;s
                      next generation of entrepreneurs.
                    </p>
                  </button>
                </div>

                <div className="mt-10 flex justify-center md:justify-start">
                  <button
                    type="button"
                    onClick={() => onNavigate("work")}
                    className="group inline-flex cursor-pointer items-center gap-2 border border-[var(--rg-hairline)] bg-[var(--rg-paper)] px-5 py-3 font-rg-label text-[0.8125rem] font-semibold tracking-[0.05em] text-[var(--rg-ink)] uppercase transition-colors duration-200 hover:border-[var(--rg-ink)]"
                  >
                    View more
                    <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------
       * HOW I WORK (Sticky Dithered Night Desk Canvas + TL;DR Principles)
       * ------------------------------------------------------------------ */}
      <section
        id="how-i-work"
        className="relative isolate mt-16 md:mt-28 lg:min-h-[340svh]"
      >
        <HowIWorkStage />
        <HowIWorkStageMobile />

        <div
          data-rg-hiw-content="true"
          className="relative z-20 mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24 lg:mt-[150svh]"
        >
          <div className="md:grid md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
            <div className="mb-6 md:sticky md:top-8 md:mb-0 md:self-start">
              <div className="flex items-center justify-between gap-4 md:block">
                <h2
                  data-rg-hiw-heading="true"
                  className="w-fit font-rg-display text-[1.5rem] leading-snug font-medium"
                >
                  How I Work
                </h2>
                <div className="mt-4 hidden md:block">
                  <TldrToggle />
                </div>
                <div className="md:hidden">
                  <TldrToggle className="px-4 py-2 text-[0.8125rem]" />
                </div>
              </div>
            </div>

            <div className="mt-8 max-w-[65ch] space-y-6 md:col-start-2 md:row-start-1 md:mt-0 lg:space-y-10">
              {HOW_I_WORK_PRINCIPLES.map((item, idx) => {
                const isOpen = openPrinciple === idx;
                return (
                  <div key={item.title}>
                    <h3 className="font-rg-display text-[1.1875rem] leading-snug font-medium md:text-[1.375rem]">
                      <button
                        type="button"
                        onClick={() => setOpenPrinciple(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="-my-2 flex w-full cursor-pointer items-baseline p-0 py-2 text-left lg:pointer-events-none lg:my-0 lg:block lg:cursor-default lg:py-0"
                      >
                        <span className="mr-2 tabular-nums">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        <span className="flex-1">{item.title}</span>
                        <ChevronDownIcon
                          className={`ml-2 shrink-0 self-center text-[0.9em] text-[var(--rg-muted)] transition-transform duration-300 lg:hidden ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </h3>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out lg:!grid-rows-[1fr] ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="mt-2.5 text-[1.0625rem] leading-[1.65] text-[var(--rg-casebody)]">
                          <SkimParagraph
                            runs={item.body}
                            onNavigate={onNavigate}
                          />
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <TldrFloating />
      </section>

      {/* --------------------------------------------------------------------
       * HOW I USE AI SECTION
       * ------------------------------------------------------------------ */}
      <section id="how-i-use-ai" className="py-10 md:py-16">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-y-3 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
            <h2 className="font-rg-display text-[1.5rem] leading-snug font-medium">
              How I use AI to be the fastest version of myself
            </h2>
            <div className="max-w-[52ch] space-y-2 self-start text-[17px] leading-[1.55]">
              <p className="text-[var(--rg-muted)]">
                <span className="font-normal text-[var(--rg-ink)]">
                  What AI does for me:
                </span>{" "}
                sets things up, finds the options, handles the ad-hoc work, catches
                the ideas I missed.
              </p>
              <p className="text-[var(--rg-muted)]">
                <span className="font-normal text-[var(--rg-ink)]">
                  What it doesn&apos;t:
                </span>{" "}
                decide what to build, know what a user meant, have my taste, know
                what good looks like.
              </p>
            </div>
          </div>

          <div className="mt-7 md:grid md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
            <div className="md:col-start-2 md:row-start-1">
              <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-5">
                {AI_TOOLS.slice(0, 2).map((tool) => (
                  <button
                    key={tool.id}
                    type="button"
                    data-cursor-label="Know more"
                    onClick={() => onNavigate(tool.id)}
                    className="group block cursor-pointer text-left"
                  >
                    <p className="font-rg-label text-[0.8125rem] font-semibold tracking-[0.05em] text-[var(--rg-accent)] uppercase">
                      {tool.tag}{" "}
                      <span className="text-[var(--rg-accent)]/40">/</span>{" "}
                      {tool.title}
                    </p>
                    <div className="mt-3 aspect-[4/3] overflow-hidden border border-[var(--rg-hairline)] shadow-[0_1px_12px_rgba(28,27,23,0.07)]">
                      <img
                        src={tool.image}
                        alt={tool.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-3 text-[1rem] leading-[1.55] text-[var(--rg-muted)]">
                      {tool.description}
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-10 flex justify-center md:justify-start">
                <button
                  type="button"
                  onClick={() => onNavigate("ai")}
                  className="group inline-flex cursor-pointer items-center gap-2 border border-[var(--rg-hairline)] bg-[var(--rg-paper)] px-5 py-3 font-rg-label text-[0.8125rem] font-semibold tracking-[0.05em] text-[var(--rg-ink)] uppercase transition-colors duration-200 hover:border-[var(--rg-ink)]"
                >
                  View more
                  <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------
       * SCREENS MARQUEE SECTION
       * ------------------------------------------------------------------ */}
      <section className="py-14 md:py-20">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
            <h2 className="font-rg-display text-[1.5rem] leading-snug font-medium">
              Screens
            </h2>
          </div>
        </div>
        <GalleryStrips tiles={SCREENS_GALLERY} />
      </section>

      {/* --------------------------------------------------------------------
       * WHAT I'M LOOKING FOR SECTION
       * ------------------------------------------------------------------ */}
      <section className="mx-auto mt-10 w-full max-w-6xl px-5 py-16 !pb-6 sm:px-8 md:mt-20 md:py-24 md:!pb-8 lg:mt-28">
        <div className="md:grid md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <div className="mb-6 md:sticky md:top-8 md:mb-0 md:self-start">
            <h2 className="font-rg-display text-[1.5rem] leading-snug font-medium">
              What I&apos;m looking for
            </h2>
          </div>
          <div>
            <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
              <div className="max-w-[65ch] space-y-6 text-[1.0625rem] leading-[1.65] lg:flex-1">
                <p>
                  One thing, specifically: a Product Design role at an AI-native
                  B2B startup, where I get real ownership over the work.
                </p>
                <p>
                  I&apos;d love a team of designers around me, though I&apos;m happy
                  to set the bar if I&apos;m early. I work best where
                  experimenting is encouraged, and founders believe in moving
                  fast and trust their team.
                </p>
                <p>Bengaluru preferred, remote also works :)</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
