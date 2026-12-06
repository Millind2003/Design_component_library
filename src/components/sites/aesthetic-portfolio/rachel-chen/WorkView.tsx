"use client";

import React from "react";
import {
  RACHEL_PROFILE,
  RACHEL_WORK_LEFT_COLUMN,
  RACHEL_WORK_RIGHT_COLUMN,
} from "./data";
import type { RachelPageId, RachelProjectCard } from "./types";

interface WorkViewProps {
  onOpenProject: (page: RachelPageId) => void;
  onOpenAbout: () => void;
}

export function WorkView({ onOpenProject, onOpenAbout }: WorkViewProps) {
  const renderCard = (card: RachelProjectCard) => {
    const inner = (
      <div className="group block text-left w-full">
        <div
          className={`relative w-full ${card.aspectClass} bg-[#32404f]/[0.04] overflow-hidden`}
        >
          {card.mediaType === "video" ? (
            <video
              src={card.mediaSrc}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={card.mediaSrc}
              alt={card.title}
              className="w-full h-full object-cover"
              draggable={false}
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-transparent group-hover:bg-white/30 transition-colors duration-300 ease-in-out" />
        </div>

        <div className="mt-2.5 flex items-center gap-1.5 text-[14px]">
          <span className="text-[#32404f]">{card.title}</span>
          <span className="text-[#32404f]/25">/</span>
          <span className="text-[#32404f]/45">{card.tag}</span>
        </div>
      </div>
    );

    if (card.caseStudyPage) {
      return (
        <button
          key={card.id}
          type="button"
          data-cursor={card.cursorLabel}
          onClick={() => onOpenProject(card.caseStudyPage!)}
          className="w-full text-left"
        >
          {inner}
        </button>
      );
    }

    if (card.externalHref) {
      return (
        <a
          key={card.id}
          href={card.externalHref}
          target="_blank"
          rel="noreferrer"
          data-cursor={card.cursorLabel}
          className="block w-full"
        >
          {inner}
        </a>
      );
    }

    return (
      <div key={card.id} data-cursor={card.cursorLabel} className="w-full">
        {inner}
      </div>
    );
  };

  return (
    <div className="rc-fade-in pt-12 lg:pt-[228px]">
      {/* Hero Headline (Libre Baskerville 40px -> 64px) */}
      <h1 className="rc-serif text-[40px] xl:text-[64px] leading-[1.25] tracking-[-0.03em] text-[#32404f] max-w-[940px] font-normal">
        {RACHEL_PROFILE.headline}
      </h1>

      {/* Currently / Previously Bio Grid */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[200px_1fr] gap-6 text-[15px] leading-[1.5]">
        <div>
          <p className="text-[#32404f]/45 mb-1">Currently</p>
          <p className="text-[#32404f]">
            {RACHEL_PROFILE.currently.prefix}
            <a
              href={RACHEL_PROFILE.currently.companyHref}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#e65f2e] transition-colors"
            >
              {RACHEL_PROFILE.currently.company}
            </a>
            <br />
            {RACHEL_PROFILE.currently.suffix}
          </p>
        </div>

        <div className="max-w-[360px]">
          <p className="text-[#32404f]/45 mb-1">Previously</p>
          <p className="text-[#32404f]">
            Design engineered @{" "}
            <a
              href="https://notion.so/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#e65f2e] transition-colors"
            >
              Notion
            </a>
            , engineered @{" "}
            <a
              href="https://bloomberg.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#e65f2e] transition-colors"
            >
              Bloomberg
            </a>
            , designed @{" "}
            <a
              href="https://1password.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#e65f2e] transition-colors"
            >
              1Password
            </a>
            ,{" "}
            <button
              type="button"
              onClick={onOpenAbout}
              className="underline decoration-[#32404f]/30 underline-offset-4 hover:text-[#e65f2e] transition-colors"
            >
              and more
            </button>
            .
          </p>
        </div>
      </div>

      {/* Asymmetric 2-Column Project Showcase Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-10 items-start">
        <div className="flex flex-col gap-10">
          {RACHEL_WORK_LEFT_COLUMN.map(renderCard)}
        </div>
        <div className="flex flex-col gap-10">
          {RACHEL_WORK_RIGHT_COLUMN.map(renderCard)}
        </div>
      </div>
    </div>
  );
}
