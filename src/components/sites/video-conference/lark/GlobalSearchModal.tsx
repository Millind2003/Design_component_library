"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { LARK_SEARCH_HITS } from "./data";
import type { LarkScreen } from "./types";

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectTarget: (screen: LarkScreen) => void;
}

const CATEGORIES = ["All", "Messages", "Meetings", "Docs", "Contacts"] as const;

export function GlobalSearchModal({
  open,
  onClose,
  onSelectTarget,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]>("All");

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const hits = LARK_SEARCH_HITS.filter((h) => {
    const matchesCat = activeCat === "All" || h.category === activeCat;
    const matchesQuery =
      !query.trim() ||
      h.title.toLowerCase().includes(query.toLowerCase()) ||
      h.subtitle.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center pt-12 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[880px] rounded-[12px] bg-[#222222] border border-[#434343] shadow-2xl overflow-hidden text-[#ebebeb]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-14 px-4 border-b border-white/10 flex items-center gap-3">
          <Search className="w-4 h-4 text-[#a6a6a6]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search messages, contacts, docs, or meetings (Ctrl+K)"
            className="flex-1 bg-transparent text-[14px] text-[#ebebeb] placeholder-[#757575] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-[#373737] text-[#a6a6a6] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Pills */}
        <div className="px-4 py-2.5 border-b border-white/10 flex items-center gap-2 overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`px-3 py-1 rounded-full text-[12px] transition-colors cursor-pointer ${
                activeCat === cat
                  ? "bg-[#3370eb] text-white font-medium"
                  : "bg-[#292929] hover:bg-[#373737] text-[#a6a6a6]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[420px] overflow-y-auto lk-scroll p-3 space-y-1.5">
          {hits.length === 0 ? (
            <p className="py-10 text-center text-[13px] text-[#757575]">
              No results matched &quot;{query}&quot;
            </p>
          ) : (
            hits.map((hit) => (
              <button
                key={hit.id}
                type="button"
                onClick={() => {
                  onSelectTarget(hit.targetScreen);
                  onClose();
                }}
                className="w-full px-3.5 py-2.5 rounded-[8px] hover:bg-[#292929] flex items-center justify-between gap-3 text-left cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-[#373737] text-[10.5px] text-[#a6a6a6]">
                      {hit.category}
                    </span>
                    <p className="text-[13.5px] font-medium truncate">
                      {hit.title}
                    </p>
                  </div>
                  <p className="text-[12px] text-[#a6a6a6] mt-0.5 truncate">
                    {hit.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[11.5px] text-[#757575] shrink-0">
                  <span>{hit.meta}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#4c88ff] transition-opacity" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
