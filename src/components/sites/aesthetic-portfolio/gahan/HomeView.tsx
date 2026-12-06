"use client";

import React, { useState } from "react";
import { EFFECT_TABS, PROJECTS } from "./data";
import { EffectCarouselCanvas } from "./EffectCarouselCanvas";
import { LogomarkIcon } from "./icons";
import { LetterRollLink } from "./LetterRollLink";
import { SegmentedControl } from "./SegmentedControl";
import { SoundToggleButton } from "./SoundToggleButton";
import { gahanSound } from "./sound";
import type { CarouselEffectId, GahanPageId, ProjectCard } from "./types";

interface HomeViewProps {
  effect: CarouselEffectId;
  onEffectChange: (next: CarouselEffectId) => void;
  initialCardIndex: number;
  returning: boolean;
  soundOn: boolean;
  onToggleSound: () => void;
  onNavigate: (page: GahanPageId, slug?: string) => void;
}

export function HomeView({
  effect,
  onEffectChange,
  initialCardIndex,
  returning,
  soundOn,
  onToggleSound,
  onNavigate,
}: HomeViewProps) {
  const [carouselReady, setCarouselReady] = useState(returning);

  const handleOpenProject = (proj: ProjectCard) => {
    if (proj.interactiveSlug) {
      onNavigate(proj.interactiveSlug, proj.slug);
    } else {
      // Non-built card projects still route smoothly to Arkade or Polls showcase
      onNavigate("arkade", proj.slug);
    }
  };

  return (
    <div
      className={`gn-root relative h-[100dvh] w-full overflow-hidden select-none ${
        returning ? "gn-returning" : ""
      }`}
    >
      <header className="relative z-20 flex flex-col lg:flex-row justify-between items-start gap-6 sm:gap-8 lg:gap-10 px-[24px] sm:px-[40px] pt-[24px] sm:pt-[40px] pointer-events-none">
        <a
          href="/gahan"
          onClick={(e) => {
            e.preventDefault();
            gahanSound.play("back");
            onNavigate("home");
          }}
          aria-label="Gahan Rao — home"
          className="pointer-events-auto inline-flex items-center gap-3 shrink-0 gn-blur-intro"
          style={{ "--gn-intro-delay": "0.10s" } as React.CSSProperties}
        >
          <LogomarkIcon size={24} className="text-[#282B32]" />
          <span
            className="gn-display font-bold text-[24px] sm:text-[32px] leading-none text-[#282B32] whitespace-nowrap"
            style={{ textBox: "trim-both cap alphabetic" } as React.CSSProperties}
          >
            GAHAN RAO
          </span>
        </a>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 xl:gap-20 items-start w-full max-w-[760px] lg:w-auto lg:max-w-none pointer-events-auto">
          <p
            className="w-full sm:w-[300px] xl:w-[372px] font-medium text-[14px] sm:text-[16px] leading-[1.4] tracking-[-0.02em] text-[#282B32] gn-blur-intro"
            style={{ "--gn-intro-delay": "0.25s", textWrap: "pretty" } as React.CSSProperties}
          >
            I design and build things that feel like an extension of thought, not an
            interruption&nbsp;of&nbsp;it.
          </p>

          <div className="w-full sm:w-[340px] xl:w-[390px] flex flex-col gap-4 font-medium text-[14px] sm:text-[16px] leading-[1.4] tracking-[-0.02em] text-[#282B32]">
            <p
              className="gn-blur-intro"
              style={{ "--gn-intro-delay": "0.38s", textWrap: "pretty" } as React.CSSProperties}
            >
              I occasionally take{" "}
              <span className="whitespace-nowrap">
                <LetterRollLink
                  text="photos"
                  href="/gahan?page=photography"
                  className="text-[#EC4F10]"
                  onClick={(e) => {
                    e.preventDefault();
                    gahanSound.play("select");
                    onNavigate("photography");
                  }}
                />
                ,
              </span>{" "}
              play the{" "}
              <span className="whitespace-nowrap">
                <LetterRollLink
                  text="piano"
                  href="https://yt.openinapp.co/gahan"
                  external
                  className="text-[#EC4F10]"
                />
                ,
              </span>{" "}
              and produce{" "}
              <span className="whitespace-nowrap">
                <LetterRollLink
                  text="music"
                  href="https://spotify.openinapp.co/gahan"
                  external
                  className="text-[#EC4F10]"
                />
                .
              </span>{" "}
              <span className="whitespace-nowrap">
                Alumni of{" "}
                <LetterRollLink
                  text="CIID"
                  href="https://ciid.dk"
                  external
                  className="text-[#EC4F10]"
                />
                .
              </span>{" "}
              <span className="whitespace-nowrap">
                Currently at{" "}
                <LetterRollLink
                  text="Scapia"
                  href="https://scapia.cards/"
                  external
                  className="text-[#EC4F10]"
                />
                .
              </span>
            </p>

            <nav
              aria-label="Elsewhere"
              className="flex items-center gap-3 whitespace-nowrap gn-blur-intro"
              style={{ "--gn-intro-delay": "0.50s" } as React.CSSProperties}
            >
              <LetterRollLink
                text="About"
                href="/gahan?page=about"
                className="text-[#82849A] hover:text-[#282B32] transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  gahanSound.play("select");
                  onNavigate("about");
                }}
              />
              <span className="text-[#D7D8E4]" aria-hidden="true">
                •
              </span>
              <LetterRollLink
                text="LinkedIn"
                href="https://linkedin.com/in/gahannrao"
                external
                className="text-[#82849A] hover:text-[#282B32] transition-colors"
              />
              <span className="text-[#D7D8E4]" aria-hidden="true">
                •
              </span>
              <LetterRollLink
                text="X"
                href="https://x.com/gahannrao"
                external
                className="text-[#82849A] hover:text-[#282B32] transition-colors"
              />
              <span className="text-[#D7D8E4]" aria-hidden="true">
                •
              </span>
              <LetterRollLink
                text="Email"
                copyEmail="ghndesigns@gmail.com"
                className="text-[#82849A] hover:text-[#282B32] transition-colors"
              />
            </nav>
          </div>
        </div>
      </header>

      <main className="absolute inset-0 z-10">
        <div
          className="w-full h-full transition-opacity duration-700"
          style={{ opacity: carouselReady ? 1 : 0 }}
        >
          <EffectCarouselCanvas
            projects={PROJECTS}
            effect={effect}
            initialIndex={initialCardIndex}
            returning={returning}
            onOpenProject={handleOpenProject}
            onReady={() => setCarouselReady(true)}
          />
        </div>

        <div
          className={`absolute left-1/2 bottom-[24px] sm:bottom-[40px] -translate-x-1/2 z-30 rounded-full origin-bottom scale-[0.84] sm:scale-100 ${
            returning ? "" : "gn-blur-intro"
          }`}
          style={{ "--gn-intro-delay": "0.65s" } as React.CSSProperties}
        >
          <SegmentedControl
            options={EFFECT_TABS}
            value={effect}
            onChange={onEffectChange}
          />
        </div>
      </main>

      <SoundToggleButton
        soundOn={soundOn}
        onToggle={onToggleSound}
        variant="home"
        readyDelay="0.65s"
        returning={returning}
      />
    </div>
  );
}
