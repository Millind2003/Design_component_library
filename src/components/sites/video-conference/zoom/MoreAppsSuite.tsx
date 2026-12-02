"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Copy,
  FileText,
  LayoutGrid,
  Plus,
  Send,
  Sparkles,
} from "lucide-react";
import { ZOOM_USER } from "./data";
import { ZoomAiSparkleIcon, ZoomUserAvatar } from "./icons";
import type { ZoomScreen } from "./types";
import { WorkplaceProBottomBanner } from "./ChatCalendarContactsView";

interface MoreAppsSuiteProps {
  screen: ZoomScreen;
  onNavigateScreen: (s: ZoomScreen) => void;
  onShowToast: (m: string) => void;
}

export function MoreAppsSuite({
  screen,
  onNavigateScreen,
  onShowToast,
}: MoreAppsSuiteProps) {
  const [aiNoteDraft, setAiNoteDraft] = useState("");
  const [aiMessages, setAiMessages] = useState<{ q: string; a: string }[]>([]);
  const [clipPopoverOpen, setClipPopoverOpen] = useState(true);

  const handleAskNotes = (prompt?: string) => {
    const q = (prompt ?? aiNoteDraft).trim();
    if (!q) return;
    setAiMessages((prev) => [
      ...prev,
      {
        q,
        a: `AI Companion scanned My Notes: You have 0 open action items across recent meetings. Click "New meeting" on Home to enable auto-notes.`,
      },
    ]);
    if (!prompt) setAiNoteDraft("");
  };

  /* ── 1. Scheduler (Light Mode) ── */
  if (screen === "scheduler") {
    return (
      <div className="flex-1 min-h-0 flex flex-col bg-[#ffffff] text-[#222325] overflow-hidden">
        <div className="flex-1 min-h-0 flex">
          <aside className="hidden sm:flex w-[220px] shrink-0 border-r border-[#dfe3e8] p-3 flex-col justify-between bg-[#ffffff]">
            <div className="space-y-1 text-[13px]">
              <div className="flex items-center justify-between px-2 py-2 mb-2">
                <span className="font-semibold">Scheduler <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#f1f4f6]">BASIC</span></span>
                <button
                  type="button"
                  onClick={() => onShowToast("Created new booking page")}
                  className="w-7 h-7 rounded-full bg-[#0d6bde] text-white flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {[
                "Booking pages",
                "Scheduled events",
                "Availability",
                "Routing forms",
                "Generated links",
                "Notification settings",
                "Analytics",
                "Integrations",
              ].map((item, idx) => (
                <div
                  key={item}
                  className={`px-3 py-2 rounded-[8px] cursor-pointer ${
                    idx === 0 ? "bg-[#ecf4fd] text-[#0d6bde] font-medium" : "hover:bg-[#f1f4f6]"
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="p-3 rounded-[12px] border border-[#dfe3e8] bg-[#fcfdfd] text-[12px] space-y-2">
              <p className="text-[#555b62]">Upgrade to access unlimited booking pages and more.</p>
              <button
                type="button"
                onClick={() => onNavigateScreen("upgrade")}
                className="h-8 px-3 rounded-[8px] bg-[#0d6bde] text-white font-medium cursor-pointer"
              >
                Upgrade
              </button>
            </div>
          </aside>

          <div className="flex-1 p-6 overflow-y-auto zm-scroll relative">
            <h1 className="text-[18px] font-semibold mb-4">Booking pages</h1>
            <div className="flex items-center gap-2 text-[13px] mb-4">
              <ZoomUserAvatar size="xs" />
              <span className="font-medium">{ZOOM_USER.name} (You)</span>
              <span className="text-[#686f79]">| Public page</span>
            </div>

            <div className="w-full max-w-[300px] rounded-[12px] border border-[#dfe3e8] p-4 space-y-6">
              <div>
                <h2 className="text-[15px] font-semibold">30 mins with Millind</h2>
                <p className="text-[12px] text-[#686f79] mt-1">30 mins · One on one</p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => onShowToast("Copied booking URL")}
                  className="h-7 px-3 rounded-full border border-[#dfe3e8] hover:bg-[#f1f4f6] text-[12px] font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3 h-3" /> Copy link
                </button>
              </div>
            </div>

            {/* Bottom-right Onboarding Card */}
            <div className="mt-8 sm:absolute sm:right-6 sm:bottom-6 w-60 rounded-[12px] bg-white border border-[#dfe3e8] shadow-lg p-4 text-[12px] space-y-2.5">
              <p className="font-semibold text-[13px]">Get booked faster</p>
              <div className="h-1.5 rounded-full bg-[#f1f4f6] overflow-hidden">
                <div className="w-1/5 h-full bg-[#0d6bde]" />
              </div>
              <p className="text-[#247f40] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Connect calendar
              </p>
              <p className="text-[#686f79]">○ Make a test booking</p>
              <p className="text-[#686f79]">○ Claim custom link</p>
            </div>
          </div>
        </div>
        <WorkplaceProBottomBanner onUpgrade={() => onNavigateScreen("upgrade")} />
      </div>
    );
  }

  /* ── 2. Dark Workspace Apps: Hub / Recordings / Summaries / Canvas / Whiteboard / Clips / Tasks / My Notes ── */
  const titleMap: Partial<Record<ZoomScreen, string>> = {
    hub: "Zoom Hub",
    recordings: "Recordings & Transcripts",
    summaries: "Summaries",
    canvas: "Canvas",
    whiteboard: "Whiteboard",
    clips: "Clips",
    tasks: "Tasks",
    mynotes: "My Notes",
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#121316] text-[#f5f6f8] overflow-hidden">
      <div className="flex-1 min-h-0 flex">
        {/* Dark App Left Sidebar */}
        <aside className="hidden sm:flex w-[220px] shrink-0 bg-[#18191d] border-r border-white/10 p-3 flex-col justify-between text-[13px]">
          <div className="space-y-1">
            <div className="px-2 py-2 flex items-center justify-between mb-2">
              <span className="font-semibold text-[14.5px]">
                {titleMap[screen] ?? "Zoom App"}
              </span>
              <button
                type="button"
                onClick={() => onShowToast(`Created new item in ${titleMap[screen]}`)}
                className="w-7 h-7 rounded-full bg-[#0e71eb] text-white flex items-center justify-center cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {(
              [
                { label: "Zoom Hub", s: "hub" },
                { label: "Recordings & Transcripts", s: "recordings" },
                { label: "Summaries", s: "summaries" },
                { label: "Canvas", s: "canvas" },
                { label: "Whiteboards", s: "whiteboard" },
                { label: "Clips", s: "clips" },
                { label: "Tasks", s: "tasks" },
                { label: "My Notes", s: "mynotes" },
              ] as const
            ).map((nav) => (
              <button
                key={nav.s}
                type="button"
                onClick={() => onNavigateScreen(nav.s)}
                className={`w-full px-3 py-2 rounded-[8px] text-left cursor-pointer ${
                  screen === nav.s
                    ? "bg-[#25324a] text-[#60a5fa] font-medium"
                    : "text-white/75 hover:bg-white/6"
                }`}
              >
                {nav.label}
              </button>
            ))}
          </div>

          {screen === "whiteboard" && (
            <div className="p-3 rounded-[10px] bg-[#1f2025] border border-white/10 text-[12px] space-y-2">
              <p className="text-white/75">0 of 3 whiteboards</p>
              <button
                type="button"
                onClick={() => onNavigateScreen("upgrade")}
                className="w-full h-8 rounded-[6px] bg-[#0e71eb] text-white font-medium cursor-pointer"
              >
                Upgrade
              </button>
            </div>
          )}
        </aside>

        {/* Main Dark Content Stage */}
        <div className="flex-1 min-w-0 flex">
          <div className="flex-1 overflow-y-auto zm-scroll p-6 sm:p-10 space-y-7">
            {(screen === "hub" || screen === "recordings" || screen === "summaries") && (
              <div className="max-w-4xl mx-auto space-y-7">
                {screen === "hub" && (
                  <>
                    <div className="text-center space-y-4">
                      <h1 className="text-[28px] font-semibold">How can I help you today?</h1>
                      <div className="max-w-2xl mx-auto rounded-[14px] bg-[#1f2025] border border-white/12 p-4 text-left">
                        <p className="text-[13px] text-white/50 mb-4">Choose a creation tool or ask Zoom Hub AI...</p>
                        <div className="grid grid-cols-3 gap-2.5">
                          {["Campaign Plan", "Status Update", "Pipeline Summary"].map((tpl) => (
                            <button
                              key={tpl}
                              type="button"
                              onClick={() => onNavigateScreen("canvas")}
                              className="p-3 rounded-[10px] bg-[#16171b] border border-white/10 hover:border-[#0e71eb] text-left text-[12.5px] font-medium cursor-pointer"
                            >
                              {tpl}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-5">
                      {(
                        [
                          { label: "Canvas", s: "canvas", c: "#0b5cff" },
                          { label: "Whiteboards", s: "whiteboard", c: "#7c3aed" },
                          { label: "Clips", s: "clips", c: "#ec4899" },
                          { label: "Notes", s: "mynotes", c: "#6366f1" },
                        ] as const
                      ).map((t) => (
                        <button
                          key={t.label}
                          type="button"
                          onClick={() => onNavigateScreen(t.s)}
                          className="flex flex-col items-center gap-1.5 text-[12px] text-white/80 hover:text-white cursor-pointer"
                        >
                          <span
                            className="w-10 h-10 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: t.c }}
                          >
                            <LayoutGrid className="w-4 h-4 text-white" />
                          </span>
                          <span>{t.label}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                <div>
                  <h2 className="text-[16px] font-semibold mb-3">
                    {screen === "recordings"
                      ? "Recordings & Transcripts"
                      : screen === "summaries"
                        ? "Meeting Summaries"
                        : "Recent"}
                  </h2>
                  <div className="rounded-[12px] border border-white/10 bg-[#18191d] p-4 flex items-center justify-between text-[13px]">
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-[#60a5fa]" />
                      <span>Welcome to Zoom Docs, {ZOOM_USER.name}!</span>
                    </div>
                    <span className="text-white/50">Modified 8 months ago</span>
                  </div>
                </div>
              </div>
            )}

            {screen === "canvas" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <h1 className="text-[22px] font-semibold">Ready to dive in?</h1>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {[
                    "Help me refocus",
                    "New document",
                    "New data table",
                    "New form",
                    "Use templates",
                  ].map((card) => (
                    <button
                      key={card}
                      type="button"
                      onClick={() => onShowToast(`Opened ${card} in Zoom Canvas`)}
                      className="p-4 rounded-[12px] bg-[#1f2025] border border-white/10 hover:border-[#0e71eb] text-left text-[13px] font-medium cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-[#60a5fa] mb-2" />
                      <p>{card}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {screen === "whiteboard" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <h1 className="text-[20px] font-semibold">All whiteboards</h1>
                <div className="flex flex-wrap gap-2.5 text-[13px]">
                  {["New whiteboard", "Templates", "Diagram", "New project", "Import"].map(
                    (btn) => (
                      <button
                        key={btn}
                        type="button"
                        onClick={() => onShowToast(`Whiteboard: ${btn}`)}
                        className="h-9 px-3.5 rounded-[10px] bg-[#1f2025] border border-white/12 hover:border-[#0e71eb] cursor-pointer"
                      >
                        {btn}
                      </button>
                    )
                  )}
                </div>

                <div className="w-72 rounded-[14px] bg-[#1f2025] border border-white/12 overflow-hidden">
                  <div className="bg-white p-4">
                    <img
                      src="/sites/zoom/whiteboard-illustration.svg"
                      alt="Welcome to Zoom Whiteboard"
                      className="w-full h-32 object-contain"
                    />
                  </div>
                  <div className="p-4 space-y-2 text-[12.5px]">
                    <p className="font-semibold text-[14px]">Welcome to Zoom Whiteboard</p>
                    <p className="text-white/65">
                      Your collaborative, infinite canvas. Import from Miro, Mural, or Visio.
                    </p>
                    <button
                      type="button"
                      onClick={() => onShowToast("Launching whiteboard editor")}
                      className="h-8 px-4 rounded-[8px] bg-[#0e71eb] text-white font-medium cursor-pointer"
                    >
                      Get started
                    </button>
                  </div>
                </div>
              </div>
            )}

            {screen === "clips" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <h1 className="text-[20px] font-semibold">Recent</h1>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-[13px] relative">
                  {[
                    { title: "Record a clip", desc: "Record yourself and screen" },
                    { title: "Create with avatars NEW", desc: "Use an AI avatar to create" },
                    { title: "Create from slides NEW", desc: "Turn slides into Clip" },
                    { title: "Upload video", desc: "Upload from device" },
                  ].map((c) => (
                    <button
                      key={c.title}
                      type="button"
                      onClick={() => setClipPopoverOpen((p) => !p)}
                      className="p-3.5 rounded-[12px] bg-[#1f2025] border border-white/12 hover:border-[#0e71eb] text-left cursor-pointer"
                    >
                      <p className="font-semibold">{c.title}</p>
                      <p className="text-[11.5px] text-white/60 mt-1">{c.desc}</p>
                    </button>
                  ))}
                </div>

                {clipPopoverOpen && (
                  <div className="w-72 rounded-[12px] bg-[#262830] border border-white/15 p-4 text-[12.5px] space-y-1.5 shadow-xl">
                    <p className="font-semibold">NEW New avatar clip is here!</p>
                    <p className="text-white/70">
                      Start your clip by selecting an avatar and adding a script.
                    </p>
                  </div>
                )}
              </div>
            )}

            {screen === "tasks" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <div>
                  <p className="text-[12.5px] text-white/60">Wednesday, December 2</p>
                  <h1 className="text-[24px] font-semibold">Hi there, {ZOOM_USER.name}</h1>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "Recommended Tasks", n: "0" },
                    { label: "Due this week", n: "0" },
                    { label: "Overdue", n: "0" },
                    { label: "Completed tasks", n: "0" },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="p-4 rounded-[12px] bg-[#1f2025] border border-white/10"
                    >
                      <p className="text-[22px] font-bold">{kpi.n}</p>
                      <p className="text-[12px] text-white/65 mt-1">{kpi.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {screen === "mynotes" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="rounded-[14px] bg-gradient-to-r from-[#1c2b56] to-[#1a2238] border border-white/10 p-6 flex items-center justify-between gap-6">
                  <div className="space-y-2.5">
                    <h1 className="text-[20px] font-semibold">
                      Remember everything with My Notes
                    </h1>
                    <p className="text-[13px] text-white/75 max-w-md">
                      Try AI that can take notes, create summaries, and remind you of action items after meetings.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigateScreen("prejoin")}
                      className="h-8 px-4 rounded-[8px] bg-[#0e71eb] text-white text-[13px] font-medium cursor-pointer"
                    >
                      See how it works
                    </button>
                  </div>
                  <img
                    src="/sites/zoom/my-notes-banner.png"
                    alt="My Notes AI banner"
                    className="w-44 h-28 rounded-[10px] object-cover hidden md:block"
                  />
                </div>
                <div>
                  <h2 className="text-[16px] font-semibold mb-2">Upcoming</h2>
                  <div className="rounded-[12px] border border-white/10 bg-[#18191d] p-6 text-center text-[13px] text-white/60">
                    No events in the next 7 days
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Ask about My Notes Split AI Companion Right Panel */}
          {screen === "mynotes" && (
            <aside className="hidden xl:flex w-[320px] shrink-0 bg-[#18191d] border-l border-white/10 flex-col justify-between p-4">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-[#5b21b6] text-[10.5px] font-semibold">
                  BASIC
                </span>
                <span className="text-[12px] text-white/60">AI Companion</span>
              </div>

              <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 overflow-y-auto zm-scroll py-4">
                <ZoomAiSparkleIcon className="w-8 h-8" />
                <p className="text-[16px] font-semibold">Ask about My Notes</p>
                {aiMessages.map((m, i) => (
                  <div key={i} className="w-full text-left space-y-1.5 text-[12px]">
                    <p className="px-2.5 py-1.5 rounded bg-[#0e71eb]/25 text-white">{m.q}</p>
                    <p className="px-2.5 py-1.5 rounded bg-[#23252c] text-white/80">{m.a}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <div className="space-y-1 text-[12px] text-white/75">
                  {[
                    "List my recent to-dos",
                    "Summarize my week",
                    "Get insights from my meetings",
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleAskNotes(prompt)}
                      className="w-full px-2.5 py-1.5 rounded-[8px] hover:bg-white/6 text-left cursor-pointer"
                    >
                      ↳ {prompt}
                    </button>
                  ))}
                </div>
                <div className="rounded-[10px] bg-[#1f2025] border border-white/12 p-2.5 flex items-center gap-2">
                  <input
                    type="text"
                    value={aiNoteDraft}
                    onChange={(e) => setAiNoteDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleAskNotes();
                    }}
                    placeholder="Write a message or type @ for context"
                    className="flex-1 bg-transparent text-[12.5px] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleAskNotes()}
                    className="p-1.5 rounded-[6px] bg-[#0e71eb] text-white cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
