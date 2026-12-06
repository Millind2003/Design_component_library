"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, RotateCcw, Sparkles, X } from "lucide-react";
import { RACHELLM_PROMPTS, RACHEL_PROFILE } from "./data";
import type { RachelPageId } from "./types";

interface RachelShellProps {
  activePage: RachelPageId;
  onNavigatePage: (page: RachelPageId) => void;
  onShowToast: (msg: string) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: RachelPageId; label: string }[] = [
  { id: "work", label: "Work" },
  { id: "fun", label: "Fun" },
  { id: "notes", label: "Notes" },
  { id: "about", label: "About" },
];

export function RachelShell({
  activePage,
  onNavigatePage,
  onShowToast,
  children,
}: RachelShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -100,
    y: -100,
    visible: false,
  });
  const [cursorText, setCursorText] = useState<string | null>(null);

  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<{ id: string; role: "user" | "ai"; text: string }[]>([]);
  const msgSeq = useRef(1);

  const isCaseStudy =
    activePage === "openai" || activePage === "notion" || activePage === "figma";

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY, visible: true });
      const target = e.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>("[data-cursor]");
      setCursorText(tagged ? tagged.getAttribute("data-cursor") : null);
    };

    const handleLeave = () => {
      setCursorPos((prev) => ({ ...prev, visible: false }));
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(RACHEL_PROFILE.email).catch(() => {});
    }
    onShowToast(`Copied ${RACHEL_PROFILE.email}`);
  };

  const askRachelLLM = (question?: string) => {
    const clean = (question ?? chatInput).trim();
    if (!clean) return;
    msgSeq.current += 1;
    const id = `q-${msgSeq.current}`;

    let reply =
      "Rachel is a product designer and design engineer currently designing @ Ramp in NYC, previously at Notion, Bloomberg, and 1Password. Explore Work for case studies on OpenAI x Hardware, Notion Custom Agents, and Figma Live Comments!";
    const lower = clean.toLowerCase();
    if (lower.includes("favorite")) {
      reply =
        "Notion Custom Agents (2026) and OpenAI x Hardware (2025) are favorites—both bridged zero-to-one product strategy with high-craft interactive engineering and prototyping.";
    } else if (lower.includes("email") || lower.includes("contact") || lower.includes("reach")) {
      reply = `You can reach Rachel anytime at ${RACHEL_PROFILE.email}, on LinkedIn, or X (@racheljychen)!`;
    }

    setMessages((prev) => [
      ...prev,
      { id: `${id}-u`, role: "user", text: clean },
      { id: `${id}-a`, role: "ai", text: reply },
    ]);
    if (!question) setChatInput("");
  };

  return (
    <div
      ref={rootRef}
      className={`rc-root rc-custom-cursor h-[100dvh] w-full bg-[#ffffff] text-[#32404f] flex overflow-hidden relative selection:bg-[#e65f2e]/15`}
    >
      {/* Subtle Paper Grain Overlay */}
      <div className="rc-grain pointer-events-none fixed inset-0 z-10" />

      {/* Desktop Fixed 12-Col Chrome (Left Sidebar + Top-Right RacheLLM Sparkle) */}
      {!isCaseStudy && (
        <div className="hidden lg:grid pointer-events-none fixed inset-0 z-30 max-w-[1800px] mx-auto px-6 grid-cols-12 gap-4">
          <aside className="col-span-2 relative h-full">
            <button
              type="button"
              onClick={() => onNavigatePage("work")}
              className="pointer-events-auto absolute top-6 left-0 text-[15px] text-[#32404f]/55 hover:text-[#32404f] transition-colors"
            >
              {RACHEL_PROFILE.name}
            </button>

            <nav
              aria-label="Primary portfolio navigation"
              className="pointer-events-auto absolute top-[240px] left-0 flex flex-col gap-2"
            >
              {NAV_ITEMS.map((item) => {
                const active = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigatePage(item.id)}
                    className={`group flex items-center gap-2 text-left text-[15px] transition-colors ${
                      active
                        ? "text-[#e65f2e]"
                        : "text-[#32404f]/40 hover:text-[#32404f]"
                    }`}
                  >
                    <span
                      className={`inline-block w-[5px] h-[5px] bg-[#e65f2e] transition-opacity ${
                        active ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Top-Right Sparkle Trigger (when Drawer Closed) */}
      {!chatOpen && (
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          aria-label="Open AI chat"
          className="hidden lg:flex fixed top-6 right-6 z-40 group items-center gap-1.5 text-[#32404f]/45 hover:text-[#e65f2e] transition-colors"
        >
          <Sparkles className="w-4 h-4" />
        </button>
      )}

      {/* Main Scrollable Canvas */}
      <div className="flex-1 min-w-0 h-full overflow-y-auto rc-scroll relative z-20">
        {/* Mobile Sticky Horizontal Header */}
        <header className="lg:hidden sticky top-0 z-30 bg-[#ffffff]/90 backdrop-blur-sm border-b border-[#32404f]/10 px-4 py-3.5 flex items-center justify-between">
          <nav className="flex items-center gap-5 text-[14.5px]">
            {NAV_ITEMS.map((item) => {
              const active =
                activePage === item.id || (item.id === "work" && isCaseStudy);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigatePage(item.id)}
                  className={
                    active
                      ? "text-[#e65f2e] font-medium"
                      : "text-[#32404f]/45 hover:text-[#32404f]"
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setChatOpen((p) => !p)}
            aria-label="Open RacheLLM"
            className="p-1 text-[#32404f]/55 hover:text-[#e65f2e]"
          >
            <Sparkles className="w-4 h-4" />
          </button>
        </header>

        {/* Page Content */}
        <div
          className={
            isCaseStudy
              ? "max-w-[1800px] mx-auto px-4 lg:px-6"
              : "max-w-[1800px] mx-auto px-4 lg:px-6 lg:grid lg:grid-cols-12 lg:gap-4"
          }
        >
          <div className={isCaseStudy ? "w-full" : "lg:col-start-3 lg:col-span-9"}>
            {children}

            {/* Minimal Editorial Footer */}
            {!isCaseStudy && (
              <footer className="mt-24 pb-10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[14px] text-[#32404f]/50">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-[5px] h-[5px] bg-[#e65f2e]" />
                  <span>2 online</span>
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  {RACHEL_PROFILE.social.map((s) =>
                    s.isEmail ? (
                      <button
                        key={s.label}
                        type="button"
                        data-cursor="Copy email"
                        onClick={handleCopyEmail}
                        className="hover:text-[#32404f] transition-colors"
                      >
                        {s.label}
                      </button>
                    ) : (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[#32404f] transition-colors"
                      >
                        {s.label}
                      </a>
                    )
                  )}
                </div>
              </footer>
            )}
          </div>
        </div>
      </div>

      {/* RacheLLM Slide-In Right Drawer */}
      {chatOpen && (
        <aside className="w-full sm:w-[370px] shrink-0 h-full border-l border-[#32404f]/10 bg-[#ffffff] flex flex-col justify-between p-5 relative z-40">
          <div className="flex items-center justify-between">
            <span className="text-[14.5px] font-medium text-[#32404f]">
              RacheLLM
            </span>
            <div className="flex items-center gap-2 text-[#32404f]/50">
              <button
                type="button"
                onClick={() => setMessages([])}
                title="Reset conversation"
                className="p-1 hover:text-[#32404f]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close AI chat"
                className="p-1 text-[#e65f2e] hover:opacity-80 flex items-center gap-1"
              >
                <span className="inline-block w-[6px] h-[6px] bg-[#e65f2e]" />
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto rc-scroll py-5 space-y-3 text-[13.5px]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`leading-relaxed ${
                  m.role === "user"
                    ? "text-[#32404f] font-medium pl-6 text-right"
                    : "text-[#32404f]/80 bg-[#32404f]/[0.04] rounded-[10px] p-3"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            {messages.length === 0 && (
              <div className="space-y-2 pb-1">
                <p className="rc-serif text-[20px] text-[#32404f]">
                  Ask me anything.
                </p>
                <div className="space-y-1.5 text-[13.5px] text-[#32404f]/65">
                  {RACHELLM_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => askRachelLLM(q)}
                      className="block text-left hover:text-[#e65f2e] transition-colors"
                    >
                      ↳ {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-[10px] bg-[#32404f]/[0.04] px-3 py-2.5 flex items-center gap-2">
              <textarea
                rows={1}
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    askRachelLLM();
                  }
                }}
                placeholder="Ask about Rachel..."
                className="flex-1 bg-transparent text-[13.5px] text-[#32404f] placeholder-[#32404f]/40 resize-none outline-none"
              />
              <button
                type="button"
                onClick={() => askRachelLLM()}
                aria-label="Send question"
                className="text-[#32404f]/45 hover:text-[#e65f2e]"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Custom Floating Desktop Orange Cursor */}
      {cursorPos.visible && (
        <div
          className="hidden lg:flex pointer-events-none fixed left-0 top-0 z-50 items-center gap-1.5 -translate-x-1 -translate-y-1 transition-transform duration-75"
          style={{
            transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`,
          }}
        >
          <span className="w-[10px] h-[10px] bg-[#e65f2e] shadow-xs" />
          {cursorText && (
            <span className="text-[13px] font-medium text-[#e65f2e] bg-[#ffffff]/90 px-1.5 py-0.5 rounded-[4px] shadow-2xs whitespace-nowrap">
              {cursorText}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
