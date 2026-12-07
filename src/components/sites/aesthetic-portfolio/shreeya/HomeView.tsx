"use client";

import React from "react";
import { ArcCarousel } from "./ArcCarousel";
import { CustomCursor } from "./CustomCursor";
import {
  ABOUT_STATEMENT,
  ARC_CAROUSEL_IMAGES,
  HERO_CYCLER_SLOTS,
  LINKEDIN_URL,
  SHREEYA_PROJECTS,
} from "./data";
import { FloatingPillNav } from "./FloatingPillNav";
import { GooglyResumeButton } from "./GooglyResumeButton";
import { LimeSmileySvg, YellowTulipSvg } from "./icons";
import { ImageCycler } from "./ImageCycler";
import type { ShreeyaProjectSlug } from "./types";

interface HomeViewProps {
  onOpenProject: (slug: ShreeyaProjectSlug) => void;
}

function AnimatedChars({
  text,
  italic = false,
  baseDelay = 0.08,
  step = 0.028,
}: {
  text: string;
  italic?: boolean;
  baseDelay?: number;
  step?: number;
}) {
  const words = text.split(" ");
  let charIndex = 0;

  return (
    <span className={italic ? "italic" : ""}>
      {words.map((word, wIdx) => (
        <React.Fragment key={`${word}-${wIdx}`}>
          {wIdx > 0 && " "}
          <span className="inline-flex whitespace-nowrap">
            {Array.from(word).map((ch, cIdx) => {
              const idx = charIndex++;
              return (
                <span
                  key={`${word}-${cIdx}`}
                  className="sd-char"
                  style={
                    {
                      "--sd-delay": `${(baseDelay + idx * step).toFixed(3)}s`,
                    } as React.CSSProperties
                  }
                >
                  {ch}
                </span>
              );
            })}
          </span>
        </React.Fragment>
      ))}
    </span>
  );
}

export function HomeView({ onOpenProject }: HomeViewProps) {
  const selectedProjects = SHREEYA_PROJECTS.filter((p) => p.group === "selected");
  const otherProjects = SHREEYA_PROJECTS.filter((p) => p.group === "other");

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (sectionId === "sd-hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="sd-root relative min-h-screen w-full">
      <CustomCursor />
      <FloatingPillNav onScrollTo={scrollToSection} />

      {/* Main cream canvas sitting at z-10 above the fixed lime footer reveal */}
      <main
        className="relative z-10 bg-[#FDFDF5] shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
        style={{ marginBottom: "430px" }}
      >
        {/* 1. HERO */}
        <section
          id="sd-hero"
          className="min-h-[82vh] sm:min-h-[88vh] flex items-center justify-center px-5 sm:px-10 pt-28 pb-16"
        >
          <h1 className="sd-serif text-center text-[#3D568F] font-normal text-[39px] sm:text-[62px] lg:text-[85px] leading-[1.2] max-w-[1260px]">
            <span className="block">
              <AnimatedChars text="Product" baseDelay={0.05} />
              <ImageCycler
                images={HERO_CYCLER_SLOTS[0]}
                delaySec={0.25}
                className="w-[74px] h-[44px] sm:w-[116px] sm:h-[68px] lg:w-[144px] lg:h-[84px]"
              />
              <AnimatedChars text="Designer" baseDelay={0.22} />
            </span>

            <span className="inline sm:block mt-1 sm:mt-2">
              <AnimatedChars text="crafting" italic baseDelay={0.38} />
              <span
                className="sd-media-enter inline-flex items-center align-middle mx-1.5 sm:mx-3"
                style={{ "--sd-delay": "0.42s" } as React.CSSProperties}
              >
                <YellowTulipSvg className="w-[26px] h-[34px] sm:w-[38px] sm:h-[48px] lg:w-[46px] lg:h-[58px]" />
              </span>{" "}
              <AnimatedChars text="design solutions" baseDelay={0.52} />
              <ImageCycler
                images={HERO_CYCLER_SLOTS[1]}
                delaySec={0.58}
                className="w-[74px] h-[44px] sm:w-[116px] sm:h-[68px] lg:w-[144px] lg:h-[84px]"
              />
            </span>{" "}

            <span className="inline sm:block mt-1 sm:mt-2">
              <AnimatedChars text="and" baseDelay={0.78} />
              <ImageCycler
                images={HERO_CYCLER_SLOTS[2]}
                delaySec={0.72}
                className="w-[74px] h-[44px] sm:w-[116px] sm:h-[68px] lg:w-[144px] lg:h-[84px]"
              />
              <AnimatedChars text="visual stories" italic baseDelay={0.86} />
              <span
                className="sd-media-enter inline-flex items-center align-middle ml-2 sm:ml-3"
                style={{ "--sd-delay": "0.84s" } as React.CSSProperties}
              >
                <LimeSmileySvg className="w-[28px] h-[28px] sm:w-[40px] sm:h-[40px] lg:w-[52px] lg:h-[52px]" />
              </span>
            </span>
          </h1>
        </section>

        {/* 2. SELECTED WORKS */}
        <section
          id="sd-projects"
          className="w-[min(1360px,calc(100%-32px))] sm:w-[min(1360px,calc(100%-64px))] mx-auto pt-8 pb-16"
        >
          <h2 className="sd-serif text-center text-[#3B5791] font-normal text-[44px] sm:text-[64px] lg:text-[84px] leading-[1.1] mb-10 sm:mb-14">
            Selected <span className="italic">Works</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-[1.52fr_1fr] gap-8 sm:gap-10 items-start">
            {selectedProjects.map((project, idx) => (
              <a
                key={project.slug}
                href={`/shreeya?project=${project.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProject(project.slug);
                }}
                className={`group block text-left ${
                  idx % 2 === 1 ? "md:mt-16" : ""
                }`}
              >
                <div
                  className={`relative w-full ${project.aspectClass} rounded-[18px] sm:rounded-[22px] overflow-hidden bg-[#f2f2e8]`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading={idx < 2 ? "eager" : "lazy"}
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                  />
                  {/* Hover circular ↗ badge */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center shadow-md opacity-0 scale-90 translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0"
                  >
                    <img
                      src="/sites/shreeya/ui/hover-arrow.png"
                      alt=""
                      width={18}
                      height={19}
                      className="w-[18px] h-[19px] object-contain"
                    />
                  </span>
                </div>
                <h3 className="mt-3 sm:mt-4 text-[22px] sm:text-[26px] font-medium leading-[1.4] tracking-[-0.04em] capitalize text-[#3D568F]">
                  {project.title}
                </h3>
              </a>
            ))}
          </div>
        </section>

        {/* 3. OTHER WORKS */}
        <section className="w-[min(1360px,calc(100%-32px))] sm:w-[min(1360px,calc(100%-64px))] mx-auto pt-12 pb-20">
          <h2 className="sd-serif text-[#3B5791] font-normal text-[40px] sm:text-[64px] lg:text-[84px] leading-[1.1] mb-8 sm:mb-12">
            Other <span className="italic">Works</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {otherProjects.map((project) => (
              <a
                key={project.slug}
                href={`/shreeya?project=${project.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProject(project.slug);
                }}
                className="group block text-left"
              >
                <div
                  className={`relative w-full ${project.aspectClass} rounded-[16px] sm:rounded-[20px] overflow-hidden bg-[#f2f2e8]`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center shadow-md opacity-0 scale-90 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-100"
                  >
                    <img
                      src="/sites/shreeya/ui/hover-arrow.png"
                      alt=""
                      width={16}
                      height={17}
                      className="w-4 h-[17px] object-contain"
                    />
                  </span>
                </div>
                <h3 className="mt-3 text-[21px] sm:text-[26px] font-medium leading-[1.4] tracking-[-0.04em] capitalize text-[#3D568F]">
                  {project.title}
                </h3>
              </a>
            ))}
          </div>
        </section>

        {/* 4. ABOUT STATEMENT */}
        <section
          id="sd-about-section"
          className="w-[min(1360px,calc(100%-32px))] sm:w-[min(1360px,calc(100%-64px))] mx-auto pt-12 sm:pt-20 pb-8"
        >
          <p className="sd-serif text-[#3D568F] font-normal text-[28px] sm:text-[44px] lg:text-[60px] leading-[1.1]">
            <span className="float-left mr-4 sm:mr-6 mb-2 w-[88px] h-[98px] sm:w-[132px] sm:h-[146px] rounded-[12px] sm:rounded-[16px] overflow-hidden bg-[#9FBAF1] inline-flex items-end justify-center shadow-xs">
              <img
                src="/sites/shreeya/about/portrait.png"
                alt="Shreeya Desai portrait"
                className="w-full h-full object-cover object-top"
              />
            </span>
            {ABOUT_STATEMENT}
          </p>
          <div className="clear-both" />
        </section>

        {/* 5. INTERACTIVE PHOTO ARC CAROUSEL */}
        <section className="pt-8 pb-12 overflow-hidden">
          <ArcCarousel images={ARC_CAROUSEL_IMAGES} />
        </section>
      </main>

      {/* 6. FIXED CHARTREUSE LIME REVEAL FOOTER (z-0 behind Main) */}
      <footer
        id="sd-contact"
        className="fixed left-0 right-0 bottom-0 z-0 h-[430px] bg-[#EAF3B2] flex flex-col justify-between px-6 sm:px-14 pt-12 sm:pt-14 pb-0 overflow-hidden"
      >
        <div className="w-[min(1360px,100%)] mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
          <GooglyResumeButton />

          <div className="flex items-start gap-16 sm:gap-28">
            <ul className="space-y-3 text-[18px] sm:text-[20px] font-medium leading-none">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("sd-hero")}
                  className="bg-transparent border-0 p-0 text-[#1A1A1A] hover:text-[#383838] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("sd-projects")}
                  className="bg-transparent border-0 p-0 text-[#1A1A1A] hover:text-[#383838] transition-colors cursor-pointer"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("sd-about-section")}
                  className="bg-transparent border-0 p-0 text-[#1A1A1A] hover:text-[#383838] transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
            </ul>

            <ul className="space-y-3 text-[18px] sm:text-[20px] font-medium leading-none">
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1A1A1A] hover:text-[#383838] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="w-[min(1360px,100%)] mx-auto select-none pointer-events-none pb-4 sm:pb-6">
          <p className="sd-sans font-normal text-[#3D568F] text-[88px] sm:text-[136px] lg:text-[163.9px] leading-none tracking-[-0.02em]">
            Shreeya
          </p>
        </div>
      </footer>
    </div>
  );
}
