"use client";

import React, { useRef, useState } from "react";
import { RACHEL_INITIAL_NOTES } from "./data";
import type { RachelNoteColor, RachelVisitorNote } from "./types";

const NOTE_BG: Record<RachelNoteColor, string> = {
  lavender: "bg-[#f3f3f4]",
  green: "bg-[#f3f3f4]",
  yellow: "bg-[#f3f3f4]",
  pink: "bg-[#f3f3f4]",
  blue: "bg-[#f3f3f4]",
};

const NOTE_HOVER_ACCENT: Record<RachelNoteColor, string> = {
  lavender: "hover:bg-[#efedf8]",
  green: "hover:bg-[#eaf3ea]",
  yellow: "hover:bg-[#faf6df]",
  pink: "hover:bg-[#faeef2]",
  blue: "hover:bg-[#e9f2f9]",
};

const COLORS: RachelNoteColor[] = ["lavender", "green", "yellow", "pink", "blue"];

export function NotesView({ onShowToast }: { onShowToast: (m: string) => void }) {
  const [notes, setNotes] = useState<RachelVisitorNote[]>(RACHEL_INITIAL_NOTES);
  const [composerOpen, setComposerOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [authorName, setAuthorName] = useState("");
  const seq = useRef(100);

  const handlePost = () => {
    const cleanMsg = message.trim();
    if (!cleanMsg) return;
    seq.current += 1;
    const pickedColor = COLORS[seq.current % COLORS.length];
    setNotes((prev) => [
      {
        id: `visitor-${seq.current}`,
        authorName: authorName.trim() || "anonymous",
        message: cleanMsg,
        color: pickedColor,
        rotation: 0,
      },
      ...prev,
    ]);
    setMessage("");
    setAuthorName("");
    setComposerOpen(false);
    onShowToast("Note pinned to guestbook!");
  };

  return (
    <div className="rc-fade-in pt-10 lg:pt-[234px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-start">
        {/* + New note Interactive Slot */}
        <div className="min-h-[124px]">
          {!composerOpen ? (
            <button
              type="button"
              onClick={() => setComposerOpen(true)}
              className="w-full h-[54px] border border-dashed border-[#32404f]/20 hover:border-[#e65f2e] px-4 flex items-center gap-2 text-[14px] text-[#32404f]/50 hover:text-[#32404f] transition-colors"
            >
              <span>+</span>
              <span>New note</span>
            </button>
          ) : (
            <div className="border border-[#32404f]/20 bg-[#ffffff] p-3.5 space-y-2.5 text-[13.5px]">
              <textarea
                rows={3}
                autoFocus
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Say something"
                className="w-full bg-transparent text-[#32404f] placeholder-[#32404f]/40 resize-none outline-none"
              />
              <div className="pt-2 border-t border-[#32404f]/10 flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Your name"
                  className="flex-1 min-w-0 bg-transparent text-[13px] text-[#32404f] placeholder-[#32404f]/40 outline-none"
                />
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setComposerOpen(false)}
                    className="px-2 py-0.5 text-[12px] text-[#32404f]/45 hover:text-[#32404f]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handlePost}
                    disabled={!message.trim()}
                    className="px-2.5 py-0.5 bg-[#e65f2e] disabled:opacity-40 text-white text-[12px] font-medium"
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Note Cards */}
        {notes.map((note) => (
          <article
            key={note.id}
            className={`min-h-[124px] p-4 flex flex-col justify-between transition-colors duration-200 ${NOTE_BG[note.color]} ${NOTE_HOVER_ACCENT[note.color]}`}
          >
            <p className="text-[14.5px] leading-snug text-[#32404f]">
              {note.message}
            </p>
            <p className="text-[13.5px] text-[#32404f]/45 mt-6">
              {note.authorName}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
