"use client";

import React, { useState } from "react";
import { RACHEL_FUN_ITEMS } from "./data";
import type { RachelFunCategory } from "./types";

const CATEGORIES: RachelFunCategory[] = [
  "All",
  "Hackathon",
  "Code",
  "Design Concept",
];

export function FunView() {
  const [filter, setFilter] = useState<RachelFunCategory>("All");

  const filtered =
    filter === "All"
      ? RACHEL_FUN_ITEMS
      : RACHEL_FUN_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="rc-fade-in pt-10 lg:pt-[234px]">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-3 mb-8 text-[14px]">
        {CATEGORIES.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-2.5 py-0.5 transition-colors ${
                active
                  ? "bg-[#e65f2e] text-white"
                  : "text-[#32404f]/45 hover:text-[#32404f]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 4-Column Responsive Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-4 gap-4 space-y-6">
        {filtered.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            data-cursor="View website"
            className="break-inside-avoid block group mb-6"
          >
            <div
              className={`relative w-full ${item.aspectClass} bg-[#32404f]/[0.04] overflow-hidden`}
            >
              {item.mediaType === "video" ? (
                <video
                  src={item.mediaSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={item.mediaSrc}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-transparent group-hover:bg-white/25 transition-colors duration-300" />
            </div>

            <div className="mt-2">
              <p className="text-[14px] text-[#32404f]">{item.title}</p>
              <p className="text-[13.5px] text-[#32404f]/45">{item.subtitle}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
