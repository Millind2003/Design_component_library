"use client";

import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AudioStoryPlayer } from "./AudioStoryPlayer";
import { CustomCursor } from "./CustomCursor";
import { SplitImageCompare } from "./SplitImageCompare";
import type { CaseStudyData } from "./types";

interface CaseStudyViewProps {
  study: CaseStudyData;
  onBack: () => void;
}

export function CaseStudyView({ study, onBack }: CaseStudyViewProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="sd-root-dark min-h-screen w-full text-[#FAFAFA] pb-24">
      <CustomCursor />

      <div className="w-[min(1140px,calc(100%-32px))] sm:w-[min(1140px,calc(100%-80px))] mx-auto pt-10 sm:pt-14">
        {/* Back button */}
        <a
          href="/shreeya#sd-projects"
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#FAFAFA]/70 hover:text-[#FAFAFA] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </a>

        {/* Header */}
        <header className="mt-8 sm:mt-10 flex flex-col md:flex-row justify-between items-start gap-6">
          <div className="max-w-[640px]">
            <img
              src="/sites/shreeya/ui/smiley-badge.svg"
              alt=""
              width={64}
              height={65}
              className="w-14 h-14 sm:w-16 sm:h-16 mb-5"
            />
            <h1 className="text-[34px] sm:text-[44px] font-medium leading-[1.3] tracking-[-0.02em] text-[#FAFAFA]">
              {study.title}
            </h1>
            <p className="mt-4 text-[14px] sm:text-[15px] font-medium leading-[1.6] text-[#FAFAFA]/55">
              {study.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-6 text-[13px] text-[#FAFAFA]/65">
              <span>
                <strong className="font-medium text-[#FAFAFA]">Role:</strong> {study.role}
              </span>
              <span>
                <strong className="font-medium text-[#FAFAFA]">Duration:</strong> {study.duration}
              </span>
            </div>

            {study.fullCaseStudyUrl && (
              <a
                href={study.fullCaseStudyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2.5 h-[36px] px-4 rounded-[8px] bg-white text-[#161616] text-[13px] font-semibold hover:bg-white/90 transition-colors"
              >
                <span>View Full Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <AudioStoryPlayer src={study.audioSrc} />
        </header>

        {/* Rounded Hero Banner Visual */}
        <div className="mt-10 sm:mt-12 rounded-[20px] sm:rounded-[28px] overflow-hidden bg-[#C3EAE1]/15 border border-white/10">
          <img
            src={study.heroImage}
            alt={study.title}
            className="w-full h-auto block"
          />
        </div>

        {/* Sticky TOC + Narrative Sections */}
        <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 lg:gap-16 items-start">
          <aside className="hidden lg:block sticky top-12 space-y-2.5 text-[14px]">
            <button
              type="button"
              onClick={() => scrollTo("cs-challenge")}
              className="block bg-transparent border-0 p-0 text-left text-[#FAFAFA]/75 hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              The Challenge
            </button>
            <div>
              <button
                type="button"
                onClick={() => scrollTo("cs-solutions")}
                className="block bg-transparent border-0 p-0 text-left text-[#FAFAFA]/75 hover:text-[#FAFAFA] transition-colors cursor-pointer"
              >
                Solutions
              </button>
              {study.solutions.length > 1 && (
                <ul className="mt-2 ml-3 space-y-1.5 text-[13px] text-[#FAFAFA]/45">
                  {study.solutions.map((s) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => scrollTo(`sol-${s.id}`)}
                        className="bg-transparent border-0 p-0 text-left hover:text-[#FAFAFA]/85 transition-colors cursor-pointer"
                      >
                        - {s.title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button
              type="button"
              onClick={() => scrollTo("cs-impact")}
              className="block bg-transparent border-0 p-0 text-left text-[#FAFAFA]/75 hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              Impact
            </button>
            <button
              type="button"
              onClick={() => scrollTo("cs-reflection")}
              className="block bg-transparent border-0 p-0 text-left text-[#FAFAFA]/75 hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              Reflection
            </button>
          </aside>

          <div className="space-y-16 sm:space-y-20 max-w-[780px]">
            {/* 01 The Challenge */}
            <section id="cs-challenge" className="scroll-mt-10 space-y-4">
              <div className="flex items-center gap-3 text-[13px] uppercase tracking-wider text-[#FAFAFA]/45">
                <span>The Challenge</span>
                <span>01</span>
              </div>
              <h2 className="text-[26px] sm:text-[32px] font-medium leading-[1.3] text-[#FAFAFA]">
                {study.challengeTitle}
              </h2>
              {study.challengeParagraphs.map((p, idx) => (
                <p key={idx} className="text-[15px] leading-[1.65] text-[#FAFAFA]/60">
                  {p}
                </p>
              ))}
              {study.challengeBullets && (
                <ul className="space-y-2 pl-5 list-disc text-[15px] leading-[1.6] text-[#FAFAFA]/60">
                  {study.challengeBullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}
              {study.challengeClosing && (
                <p className="text-[15px] font-medium text-[#FAFAFA]/85 pt-1">
                  {study.challengeClosing}
                </p>
              )}
            </section>

            {/* 02 Solutions */}
            <section id="cs-solutions" className="scroll-mt-10 space-y-12">
              <div className="flex items-center gap-3 text-[13px] uppercase tracking-wider text-[#FAFAFA]/45">
                <span>Solutions</span>
                <span>02</span>
              </div>

              {study.solutions.map((sol) => (
                <article
                  key={sol.id}
                  id={`sol-${sol.id}`}
                  className="scroll-mt-10 space-y-4 pb-6 border-b border-white/10 last:border-b-0"
                >
                  <h3 className="text-[22px] sm:text-[26px] font-medium text-[#FAFAFA]">
                    {sol.title}
                  </h3>
                  {sol.lead && (
                    <p className="text-[16px] font-medium text-[#FAFAFA]/85">{sol.lead}</p>
                  )}
                  {sol.body.map((p, idx) => (
                    <p key={idx} className="text-[15px] leading-[1.65] text-[#FAFAFA]/60">
                      {p}
                    </p>
                  ))}

                  {sol.mediaType === "video" && sol.mediaSrc && (
                    <div className="pt-2 rounded-[16px] overflow-hidden bg-[#1F1F1F] border border-white/10">
                      <video
                        src={sol.mediaSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-auto block"
                      />
                    </div>
                  )}

                  {sol.mediaType === "split" && sol.splitBefore && sol.splitAfter && (
                    <div className="pt-2 space-y-4">
                      <SplitImageCompare
                        beforeSrc={sol.splitBefore}
                        afterSrc={sol.splitAfter}
                        beforeLabel={sol.splitBeforeLabel}
                        afterLabel={sol.splitAfterLabel}
                      />
                      {sol.extraImage && (
                        <div className="rounded-[16px] overflow-hidden bg-[#1F1F1F] border border-white/10">
                          <img
                            src={sol.extraImage}
                            alt={`${sol.title} preview`}
                            className="w-full h-auto block"
                            loading="lazy"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {sol.mediaType !== "split" && sol.extraImage && (
                    <div className="pt-2 rounded-[16px] overflow-hidden bg-[#1F1F1F] border border-white/10">
                      <img
                        src={sol.extraImage}
                        alt={`${sol.title} preview`}
                        className="w-full h-auto block"
                        loading="lazy"
                      />
                    </div>
                  )}
                </article>
              ))}

              {study.howItCameTogether && (
                <div className="p-6 rounded-[18px] bg-[#1F1F1F] border border-white/10 space-y-2">
                  <h3 className="text-[20px] font-medium text-[#FAFAFA]">
                    How It Came Together
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#FAFAFA]/60">
                    {study.howItCameTogether}
                  </p>
                </div>
              )}
            </section>

            {/* 03 Impact */}
            <section id="cs-impact" className="scroll-mt-10 space-y-6">
              <div className="flex items-center gap-3 text-[13px] uppercase tracking-wider text-[#FAFAFA]/45">
                <span>Impact</span>
                <span>03</span>
              </div>
              <h2 className="text-[26px] sm:text-[32px] font-medium leading-[1.3] text-[#FAFAFA]">
                {study.impactHeading}
              </h2>

              {study.impactCards && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {study.impactCards.map((card, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-[16px] bg-[#1F1F1F] border border-white/10 space-y-1.5"
                    >
                      <h3 className="text-[16px] font-medium text-[#FAFAFA]">
                        {card.title}
                      </h3>
                      <p className="text-[14px] leading-[1.5] text-[#FAFAFA]/55">
                        {card.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {study.impactTable && (
                <div className="rounded-[16px] overflow-hidden bg-[#1F1F1F] border border-white/10 divide-y divide-white/10">
                  {study.impactTable.map((row, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between px-5 py-3.5 text-[14px]"
                    >
                      <span className="text-[#FAFAFA]/65">{row.metric}</span>
                      <span className="font-semibold text-[#FAFAFA]">{row.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* 04 Reflection */}
            <section id="cs-reflection" className="scroll-mt-10 space-y-4">
              <div className="flex items-center gap-3 text-[13px] uppercase tracking-wider text-[#FAFAFA]/45">
                <span>Reflection</span>
                <span>04</span>
              </div>
              <h2 className="text-[26px] sm:text-[32px] font-medium leading-[1.3] text-[#FAFAFA]">
                {study.reflectionTitle}
              </h2>
              {study.reflectionParagraphs.map((p, idx) => (
                <p key={idx} className="text-[15px] leading-[1.65] text-[#FAFAFA]/60">
                  {p}
                </p>
              ))}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
