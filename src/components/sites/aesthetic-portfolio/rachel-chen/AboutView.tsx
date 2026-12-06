"use client";

import React from "react";
import { RACHEL_ABOUT_PHOTOS, RACHEL_EXPERIENCE } from "./data";

export function AboutView() {
  return (
    <div className="rc-fade-in pt-10 lg:pt-[234px]">
      {/* Bio Paragraphs */}
      <div className="max-w-[520px] space-y-5 text-[15px] leading-[1.55] text-[#32404f]/80">
        <p>
          I&apos;m a product designer with an engineering lens, most interested in
          productivity tools with AI.
        </p>
        <p>
          I&apos;ve called myself a designer, an engineer, a design engineer—but
          &quot;product designer&quot; is still the one that feels right. I
          especially enjoy early stages of exploration and systems thinking.
        </p>
        <p>Outside of designing, I dance, climb, and hunt for yummy food.</p>
        <p>
          Open to contract work starting December 2026. Reach out if you wanna
          be friends or colleagues!
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="mt-14 max-w-[560px] space-y-4 text-[15px]">
        {RACHEL_EXPERIENCE.map((item) => (
          <div
            key={`${item.period}-${item.company}`}
            className="grid grid-cols-[90px_1fr] gap-4 items-baseline"
          >
            <span
              className={
                item.isCurrent ? "text-[#e65f2e]" : "text-[#32404f]/45"
              }
            >
              {item.period}
            </span>
            <div>
              <p className="text-[#32404f]">{item.company}</p>
              <p className="text-[#32404f]/50 text-[14.5px]">{item.role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 01-06 Numbered Photo Grid */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 items-start">
        {RACHEL_ABOUT_PHOTOS.map((group) => (
          <React.Fragment key={group.number}>
            {group.photos.map((photo, idx) => (
              <div key={photo.src} className="space-y-2">
                {idx === 0 ? (
                  <p className="text-[13.5px] flex items-center gap-1.5">
                    <span className="text-[#32404f]/40">{group.number}</span>
                    <span className="text-[#32404f]/25">/</span>
                    <span className="text-[#32404f]/70">{group.label}</span>
                  </p>
                ) : (
                  <p className="hidden lg:block text-[13.5px] opacity-0 select-none">
                    spacer
                  </p>
                )}

                <div className="w-full overflow-hidden bg-[#32404f]/[0.04]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-auto object-cover block"
                    draggable={false}
                  />
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
