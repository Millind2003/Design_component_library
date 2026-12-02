"use client";

import React, { useRef, useState } from "react";
import {
  AtSign,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Database,
  Filter,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  Shield,
  Sparkles,
  UserPlus,
  Users,
  Video,
  X,
} from "lucide-react";
import {
  ZOOM_CHAT_CHANNELS,
  ZOOM_CONTACTS,
  ZOOM_INITIAL_EVENTS,
  ZOOM_USER,
} from "./data";
import { ZoomUserAvatar } from "./icons";
import type {
  ZoomCalendarEvent,
  ZoomChatChannel,
  ZoomScreen,
} from "./types";

/* ─── 1. Team Chat View ─── */
export function ChatView({
  onNavigateScreen,
  onShowToast,
}: {
  onNavigateScreen: (s: ZoomScreen) => void;
  onShowToast: (m: string) => void;
}) {
  const [channels, setChannels] = useState<ZoomChatChannel[]>(ZOOM_CHAT_CHANNELS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"All" | "Mentions" | "Chats" | "More">("All");
  const [localStorageBanner, setLocalStorageBanner] = useState(true);
  const [draft, setDraft] = useState("");
  const msgSeq = useRef(50);

  const activeChannel = channels.find((c) => c.id === selectedId) ?? null;

  const handleSend = () => {
    const clean = draft.trim();
    if (!clean || !activeChannel) return;
    msgSeq.current += 1;
    setChannels((prev) =>
      prev.map((c) =>
        c.id === activeChannel.id
          ? {
              ...c,
              lastMessage: clean,
              time: "Just now",
              messages: [
                ...c.messages,
                {
                  id: `zm-m-${msgSeq.current}`,
                  sender: ZOOM_USER.name,
                  time: "5:05 PM",
                  text: clean,
                  isMe: true,
                },
              ],
            }
          : c
      )
    );
    setDraft("");
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#ffffff] text-[#222325] overflow-hidden">
      <div className="flex-1 min-h-0 flex">
        {/* Left Sidebar */}
        <aside className="w-[260px] shrink-0 border-r border-[#dfe3e8] flex flex-col bg-[#ffffff]">
          <div className="px-4 pt-3.5 pb-2 flex items-center justify-between">
            <button
              type="button"
              className="flex items-center gap-1 text-[16px] font-semibold cursor-pointer"
            >
              <span>Chat</span>
              <ChevronDown className="w-4 h-4 text-[#555b62]" />
            </button>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onShowToast("Team Chat Preferences")}
                className="p-1.5 rounded-full hover:bg-[#f1f4f6] text-[#555b62] cursor-pointer"
                aria-label="Chat settings"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedId("zoom-ai")}
                className="w-7 h-7 rounded-full bg-[#0d6bde] hover:bg-[#0c60c8] text-white flex items-center justify-center cursor-pointer"
                aria-label="New message"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="px-3 pb-3 flex items-center gap-1.5 border-b border-[#dfe3e8]">
            {(["All", "Mentions", "Chats", "More"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-2.5 py-1 rounded-full text-[12px] font-medium cursor-pointer ${
                  activeTab === tab
                    ? "bg-[#ecf4fd] text-[#0d6bde]"
                    : "border border-[#dfe3e8] text-[#555b62] hover:bg-[#f1f4f6]"
                }`}
              >
                {tab === "Mentions" ? <AtSign className="w-3.5 h-3.5" /> : tab}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto zm-scroll p-2 space-y-2 text-[13px]">
            {(["Apps", "Chats & Channels", "Starred", "Shared spaces"] as const).map(
              (group) => {
                const items = channels.filter((c) => c.group === group);
                return (
                  <div key={group}>
                    <p className="px-2 py-1 text-[12px] font-medium text-[#686f79]">
                      &gt; {group}
                    </p>
                    {items.map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setSelectedId(ch.id)}
                        className={`w-full px-2.5 py-2 rounded-[8px] flex items-center gap-2 text-left cursor-pointer ${
                          selectedId === ch.id
                            ? "bg-[#ecf4fd] text-[#0d6bde]"
                            : "hover:bg-[#f1f4f6]"
                        }`}
                      >
                        <MessageSquare className="w-4 h-4 shrink-0 text-[#0d6bde]" />
                        <span className="truncate font-medium">{ch.name}</span>
                      </button>
                    ))}
                  </div>
                );
              }
            )}
          </div>
        </aside>

        {/* Main Chat Area */}
        <div className="flex-1 min-w-0 flex flex-col relative bg-[#ffffff]">
          {localStorageBanner && (
            <div className="absolute right-4 top-4 w-[310px] rounded-[12px] bg-[#ffffff] border border-[#0d6bde] shadow-lg p-3.5 text-[12px] z-20">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold flex items-center gap-1.5 text-[#0d6bde]">
                  <Database className="w-3.5 h-3.5" /> Local Data Storage
                </span>
                <button
                  type="button"
                  onClick={() => setLocalStorageBanner(false)}
                  className="text-[#686f79] hover:text-[#222325] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[#555b62] leading-snug">
                Data will be stored locally to improve app performance and enable offline functionality.
              </p>
              <div className="mt-2.5 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setLocalStorageBanner(false)}
                  className="px-2.5 py-1 rounded-[6px] border border-[#dfe3e8] hover:bg-[#f1f4f6] cursor-pointer"
                >
                  Disable
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLocalStorageBanner(false);
                    onShowToast("Local Data Storage enabled");
                  }}
                  className="px-2.5 py-1 rounded-[6px] bg-[#0d6bde] text-white font-medium cursor-pointer"
                >
                  Enable
                </button>
              </div>
            </div>
          )}

          {!activeChannel ? (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-[#ecf4fd] flex items-center justify-center mb-3 text-[#6fa8f5]">
                <MessageSquare className="w-10 h-10" />
              </div>
              <p className="text-[14px] text-[#555b62] max-w-xs">
                Start chatting by clicking or creating a chat in the left sidebar.
              </p>
            </div>
          ) : (
            <>
              <header className="h-14 px-5 border-b border-[#dfe3e8] flex items-center justify-between shrink-0">
                <h2 className="text-[15px] font-semibold">{activeChannel.name}</h2>
                <button
                  type="button"
                  onClick={() => onNavigateScreen("prejoin")}
                  className="h-8 px-3 rounded-[8px] bg-[#0d6bde] text-white text-[12.5px] font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <Video className="w-3.5 h-3.5" /> Meet
                </button>
              </header>
              <div className="flex-1 overflow-y-auto zm-scroll p-5 space-y-3">
                {activeChannel.messages.map((m) => (
                  <div key={m.id} className="space-y-1">
                    <div className="flex items-center gap-2 text-[12px] text-[#686f79]">
                      <span className="font-semibold text-[#222325]">{m.sender}</span>
                      <span>{m.time}</span>
                    </div>
                    <p className="text-[13.5px] text-[#222325] bg-[#f7f9fa] border border-[#dfe3e8] rounded-[10px] px-3.5 py-2 inline-block">
                      {m.text}
                    </p>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-[#dfe3e8]">
                <div className="flex items-center gap-2 rounded-[10px] border border-[#c1c6ce] px-3 py-2">
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSend();
                    }}
                    placeholder={`Message ${activeChannel.name}`}
                    className="flex-1 text-[13.5px] outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSend}
                    className="p-1.5 rounded-[6px] bg-[#0d6bde] text-white cursor-pointer"
                    aria-label="Send message"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <WorkplaceProBottomBanner onUpgrade={() => onNavigateScreen("upgrade")} />
    </div>
  );
}

/* ─── 2. Calendar & Inline Event Composer (Schedule CTA) ─── */
export function CalendarView({
  initialComposerOpen,
  onNavigateScreen,
  onShowToast,
}: {
  initialComposerOpen?: boolean;
  onNavigateScreen: (s: ZoomScreen) => void;
  onShowToast: (m: string) => void;
}) {
  const [events, setEvents] = useState<ZoomCalendarEvent[]>(ZOOM_INITIAL_EVENTS);
  const [composerOpen, setComposerOpen] = useState(Boolean(initialComposerOpen));
  const [topic, setTopic] = useState("Millind Sinha's Zoom Meeting");
  const [eventKind, setEventKind] = useState<"Event" | "Focus time" | "Out of office">("Event");
  const [startAiAuto, setStartAiAuto] = useState(false);
  const evSeq = useRef(10);

  const handleSaveEvent = () => {
    evSeq.current += 1;
    setEvents((prev) => [
      ...prev,
      {
        id: `ev-${evSeq.current}`,
        title: topic.trim() || "Zoom Meeting",
        dayIndex: 3, // Thu Dec 3
        startHour: 15,
        durationHours: 1,
        color: "#0d6bde",
        bgColor: "#ecf4fd",
      },
    ]);
    setComposerOpen(false);
    onShowToast(`Saved "${topic}" to millindsinha@gmail.com calendar`);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#ffffff] text-[#222325] overflow-hidden relative">
      <div className="flex-1 min-h-0 flex">
        {/* Left Mini-Month & Synced Calendars */}
        <aside className="hidden lg:flex w-[228px] shrink-0 border-r border-[#dfe3e8] p-3.5 flex-col gap-4 overflow-y-auto zm-scroll">
          <div className="flex items-center justify-between">
            <span className="text-[13.5px] font-semibold">Millindsinha</span>
            <button
              type="button"
              onClick={() => setComposerOpen(true)}
              className="w-8 h-8 rounded-full bg-[#0d6bde] hover:bg-[#0c60c8] text-white flex items-center justify-center cursor-pointer"
              aria-label="Create event"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="text-[12px]">
            <p className="font-semibold text-center mb-2">December 2026</p>
            <div className="grid grid-cols-7 gap-y-1 text-center text-[#686f79]">
              <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
              {[29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((d) => (
                <span
                  key={d}
                  className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center ${
                    d === 2 ? "bg-[#0d6bde] text-white font-semibold" : ""
                  }`}
                >
                  {d}
                </span>
              ))}
            </div>
          </div>

          <input
            type="text"
            placeholder="Meet with..."
            className="h-8 px-2.5 rounded-[8px] border border-[#c1c6ce] text-[12.5px] outline-none"
          />

          <div className="space-y-3 text-[12px]">
            <div>
              <p className="font-semibold text-[#555b62] mb-1">Your calendars</p>
              <label className="flex items-center gap-2 py-0.5">
                <input type="checkbox" defaultChecked className="accent-[#6b46c1]" />
                <span className="truncate">millindsinha@gmail.com</span>
              </label>
              <label className="flex items-center gap-2 py-0.5">
                <input type="checkbox" defaultChecked className="accent-[#6b46c1]" />
                <span>Family</span>
              </label>
            </div>
            <div>
              <p className="font-semibold text-[#555b62] mb-1">Other calendars</p>
              <label className="flex items-center gap-2 py-0.5">
                <input type="checkbox" defaultChecked className="accent-[#0d6bde]" />
                <span>Holidays in India</span>
              </label>
              <label className="flex items-center gap-2 py-0.5">
                <input type="checkbox" defaultChecked className="accent-[#0d6bde]" />
                <span>Corporate Github</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Main Work Week Grid */}
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="h-12 px-4 border-b border-[#dfe3e8] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onShowToast("Jumped to Today (Dec 2)")}
                className="h-7 px-3 rounded-[8px] border border-[#dfe3e8] text-[12.5px] font-medium flex items-center gap-1.5 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" /> Today
              </button>
              <button type="button" className="p-1 rounded hover:bg-[#f1f4f6] cursor-pointer">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button type="button" className="p-1 rounded hover:bg-[#f1f4f6] cursor-pointer">
                <ChevronRight className="w-4 h-4" />
              </button>
              <h2 className="text-[15px] font-semibold ml-1">November – December 2026</h2>
            </div>

            <div className="flex items-center gap-2 text-[#555b62]">
              <button
                type="button"
                onClick={() => setComposerOpen(true)}
                className="lg:hidden h-7 px-2.5 rounded bg-[#0d6bde] text-white text-[12px] font-medium cursor-pointer"
              >
                + New
              </button>
              <button type="button" onClick={() => onShowToast("Calendar refreshed")} className="p-1.5 rounded hover:bg-[#f1f4f6] cursor-pointer">
                <RefreshCw className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => onShowToast("Filter options")} className="p-1.5 rounded hover:bg-[#f1f4f6] cursor-pointer">
                <Filter className="w-4 h-4" />
              </button>
              <span className="text-[12.5px] font-medium px-2 py-1 rounded hover:bg-[#f1f4f6]">
                Work week ▾
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto zm-scroll relative">
            {/* Day Header */}
            <div className="grid grid-cols-[54px_repeat(5,minmax(0,1fr))] border-b border-[#dfe3e8] sticky top-0 bg-white z-10 text-center py-2 text-[12px]">
              <div />
              {["Mon 30", "Tue 1", "Wed 2", "Thu 3", "Fri 4"].map((d, i) => (
                <div key={d} className="font-medium text-[#555b62]">
                  {i === 2 ? (
                    <span className="inline-flex items-center gap-1 text-[#0d6bde] font-semibold">
                      Wed{" "}
                      <span className="w-5 h-5 rounded-full bg-[#0d6bde] text-white inline-flex items-center justify-center text-[11px]">
                        2
                      </span>
                    </span>
                  ) : (
                    d
                  )}
                </div>
              ))}
            </div>

            {/* Hourly Matrix */}
            <div className="relative">
              {[13, 14, 15, 16, 17, 18, 19, 20].map((hr) => (
                <div
                  key={hr}
                  className="grid grid-cols-[54px_repeat(5,minmax(0,1fr))] h-14 border-b border-[#dfe3e8]"
                >
                  <div className="pr-2 pt-1 text-right text-[11px] text-[#686f79]">
                    {hr > 12 ? `${hr - 12} PM` : `${hr} PM`}
                  </div>
                  {[0, 1, 2, 3, 4].map((c) => (
                    <div key={c} className="border-l border-[#dfe3e8]" />
                  ))}
                </div>
              ))}

              {/* Red/Orange Current Time Line */}
              <div
                className="absolute left-[54px] right-0 border-t-2 border-[#ff5f0f] z-10 pointer-events-none flex items-center"
                style={{ top: `${(16.65 - 13) * 56}px` }}
              >
                <span className="w-2 h-2 rounded-full bg-[#ff5f0f] -ml-1" />
              </div>

              {/* Calendar Event Cards */}
              {events.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => onNavigateScreen("prejoin")}
                  className="absolute rounded-[6px] px-2 py-1 text-left border-l-[3px] text-[12px] z-20 cursor-pointer hover:brightness-95"
                  style={{
                    top: `${(ev.startHour - 13) * 56 + 2}px`,
                    height: `${Math.max(ev.durationHours * 56 - 4, 28)}px`,
                    left: `calc(54px + (100% - 54px) * ${ev.dayIndex} / 5 + 3px)`,
                    width: "calc((100% - 54px) / 5 - 6px)",
                    backgroundColor: ev.bgColor,
                    borderColor: ev.color,
                    color: "#222325",
                  }}
                >
                  <p className="font-medium truncate">{ev.title}</p>
                </button>
              ))}

              {/* Inline Schedule Event Composer Popover */}
              {composerOpen && (
                <div className="absolute left-6 sm:left-24 top-4 w-[380px] max-w-[92vw] rounded-[16px] bg-white border border-[#dfe3e8] shadow-2xl p-5 z-30 text-[13px]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] font-semibold text-[#686f79]">
                      Schedule Meeting
                    </span>
                    <button
                      type="button"
                      onClick={() => setComposerOpen(false)}
                      className="p-1 rounded hover:bg-[#f1f4f6] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-9 px-3 rounded-[8px] border-2 border-[#0d6bde] font-medium outline-none mb-3"
                  />

                  <div className="flex gap-4 border-b border-[#dfe3e8] pb-2 mb-3 text-[12.5px]">
                    {(["Event", "Focus time", "Out of office"] as const).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setEventKind(k)}
                        className={`pb-1 border-b-2 font-medium cursor-pointer ${
                          eventKind === k
                            ? "border-[#0d6bde] text-[#0d6bde]"
                            : "border-transparent text-[#686f79]"
                        }`}
                      >
                        {k}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5 text-[12.5px] text-[#555b62]">
                    <p className="font-medium text-[#222325]">
                      12/02/2026 &nbsp; 5:00 PM &rarr; 5:30 PM
                    </p>
                    <p className="text-[11.5px]">
                      Does not repeat · (GMT+5:30) Mumbai, Kolkata, New Delhi
                    </p>
                    <div className="pt-1 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 font-medium text-[#222325]">
                        <Video className="w-4 h-4 text-[#0d6bde]" /> Zoom Meeting
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigateScreen("pmi-settings")}
                        className="text-[#0d6bde] hover:underline cursor-pointer"
                      >
                        Settings
                      </button>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={startAiAuto}
                        onChange={() => setStartAiAuto((p) => !p)}
                        className="accent-[#0d6bde]"
                      />
                      <span>Automatically start Zoom AI</span>
                    </label>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#dfe3e8] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onShowToast("Opening extended scheduler options")}
                      className="text-[#555b62] hover:text-[#222325] cursor-pointer"
                    >
                      More Options
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveEvent}
                      className="h-8 px-4 rounded-[8px] bg-[#0d6bde] hover:bg-[#0c60c8] text-white font-medium cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <WorkplaceProBottomBanner onUpgrade={() => onNavigateScreen("upgrade")} />
    </div>
  );
}

/* ─── 3. Contacts View ─── */
export function ContactsView({
  onNavigateScreen,
  onShowToast,
}: {
  onNavigateScreen: (s: ZoomScreen) => void;
  onShowToast: (m: string) => void;
}) {
  const [selectedId, setSelectedId] = useState<string>(ZOOM_CONTACTS[0].id);
  const [query, setQuery] = useState("");
  const active = ZOOM_CONTACTS.find((c) => c.id === selectedId) ?? ZOOM_CONTACTS[0];

  const filtered = ZOOM_CONTACTS.filter(
    (c) =>
      !query.trim() ||
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#ffffff] text-[#222325] overflow-hidden">
      <div className="flex-1 min-h-0 flex">
        <aside className="w-[270px] shrink-0 border-r border-[#dfe3e8] p-3 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="flex-1 h-8 px-2.5 rounded-[8px] border border-[#c1c6ce] flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5 text-[#686f79]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                className="w-full text-[13px] outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => onShowToast("Invite a contact via email or Zoom link")}
              className="w-8 h-8 rounded-full bg-[#0d6bde] text-white flex items-center justify-center shrink-0 cursor-pointer"
              aria-label="Add a contact"
            >
              <UserPlus className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1">
            <p className="px-2 py-1 text-[11.5px] font-semibold text-[#686f79] uppercase">
              Directory ({filtered.length})
            </p>
            {filtered.map((ct) => (
              <button
                key={ct.id}
                type="button"
                onClick={() => setSelectedId(ct.id)}
                className={`w-full px-2.5 py-2 rounded-[8px] flex items-center gap-2.5 text-left cursor-pointer ${
                  ct.id === selectedId ? "bg-[#ecf4fd]" : "hover:bg-[#f1f4f6]"
                }`}
              >
                <ZoomUserAvatar size="sm" showStatusDot />
                <div className="min-w-0">
                  <p className="text-[13px] font-medium truncate">{ct.name}</p>
                  <p className="text-[11.5px] text-[#686f79] truncate">
                    {ct.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </aside>

        <div className="flex-1 p-8 flex items-center justify-center">
          <div className="w-full max-w-[420px] rounded-[16px] border border-[#dfe3e8] p-6 space-y-4">
            <div className="flex items-center gap-4">
              <ZoomUserAvatar size="lg" showStatusDot />
              <div>
                <h2 className="text-[18px] font-semibold">{active.name}</h2>
                <p className="text-[13px] text-[#686f79]">{active.title}</p>
                <p className="text-[12.5px] text-[#0d6bde] mt-0.5">{active.email}</p>
              </div>
            </div>
            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigateScreen("prejoin")}
                className="flex-1 h-9 rounded-[8px] bg-[#0d6bde] hover:bg-[#0c60c8] text-white text-[13px] font-medium flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Video className="w-4 h-4" /> Meet
              </button>
              <button
                type="button"
                onClick={() => onNavigateScreen("chat")}
                className="flex-1 h-9 rounded-[8px] border border-[#dfe3e8] hover:bg-[#f1f4f6] text-[13px] font-medium flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" /> Chat
              </button>
            </div>
          </div>
        </div>
      </div>

      <WorkplaceProBottomBanner onUpgrade={() => onNavigateScreen("upgrade")} />
    </div>
  );
}

/* ─── 4. PMI Settings Portal CTA View ─── */
export function PmiSettingsView({
  onBack,
  onShowToast,
}: {
  onBack: () => void;
  onShowToast: (m: string) => void;
}) {
  const [passcode, setPasscode] = useState(ZOOM_USER.passcode);
  const [waitingRoom, setWaitingRoom] = useState(true);
  const [encryption, setEncryption] = useState<"enhanced" | "e2ee">("enhanced");
  const [autoAi, setAutoAi] = useState(false);
  const [hostVideoOn, setHostVideoOn] = useState(false);

  return (
    <div className="flex-1 min-h-0 bg-[#ffffff] text-[#222325] overflow-y-auto zm-scroll p-6 sm:p-10">
      <div className="max-w-[780px] mx-auto space-y-6">
        <button
          type="button"
          onClick={onBack}
          className="text-[13px] text-[#0d6bde] hover:underline flex items-center gap-1 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Workplace
        </button>

        <h1 className="text-[20px] font-semibold">
          Edit &quot;Millind Sinha&apos;s Personal Meeting Room&quot;
        </h1>

        <div className="space-y-5 text-[13.5px] border-t border-[#dfe3e8] pt-5">
          <div className="grid sm:grid-cols-[180px_1fr] gap-2 items-center">
            <span className="text-[#555b62] font-medium">Personal Meeting ID</span>
            <span className="font-mono font-semibold">{ZOOM_USER.pmi}</span>
          </div>

          <div className="grid sm:grid-cols-[180px_1fr] gap-2 items-start">
            <span className="text-[#555b62] font-medium">Security</span>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <input type="checkbox" defaultChecked disabled className="accent-[#0d6bde]" />
                <span>Passcode</span>
                <input
                  type="text"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="h-8 px-2.5 rounded-[6px] border border-[#c1c6ce] font-mono text-[13px] w-32"
                />
              </div>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={waitingRoom}
                  onChange={() => setWaitingRoom((p) => !p)}
                  className="accent-[#0d6bde] mt-1"
                />
                <div>
                  <p className="font-medium">Waiting Room</p>
                  <p className="text-[12px] text-[#686f79]">
                    Only users admitted by the host can join the meeting
                  </p>
                </div>
              </label>
            </div>
          </div>

          <div className="grid sm:grid-cols-[180px_1fr] gap-2 items-center border-t border-[#dfe3e8] pt-4">
            <span className="text-[#555b62] font-medium">Encryption</span>
            <div className="flex flex-wrap items-center gap-5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={encryption === "enhanced"}
                  onChange={() => setEncryption("enhanced")}
                  className="accent-[#0d6bde]"
                />
                <Shield className="w-4 h-4 text-[#247f40]" />
                <span>Enhanced encryption</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={encryption === "e2ee"}
                  onChange={() => setEncryption("e2ee")}
                  className="accent-[#0d6bde]"
                />
                <span>End-to-end encryption</span>
              </label>
            </div>
          </div>

          <div className="grid sm:grid-cols-[180px_1fr] gap-2 items-center border-t border-[#dfe3e8] pt-4">
            <span className="text-[#555b62] font-medium">Zoom AI</span>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={autoAi}
                onChange={() => setAutoAi((p) => !p)}
                className="accent-[#0d6bde]"
              />
              <Sparkles className="w-4 h-4 text-[#6366f1]" />
              <span>Automatically start Zoom AI Summary</span>
            </label>
          </div>

          <div className="grid sm:grid-cols-[180px_1fr] gap-2 items-center border-t border-[#dfe3e8] pt-4">
            <span className="text-[#555b62] font-medium">Host Video</span>
            <div className="flex items-center gap-5">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  checked={hostVideoOn}
                  onChange={() => setHostVideoOn(true)}
                  className="accent-[#0d6bde]"
                />{" "}
                On
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  checked={!hostVideoOn}
                  onChange={() => setHostVideoOn(false)}
                  className="accent-[#0d6bde]"
                />{" "}
                Off
              </label>
            </div>
          </div>
        </div>

        <div className="pt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              onShowToast("Saved Personal Meeting Room settings");
              onBack();
            }}
            className="h-9 px-5 rounded-[8px] bg-[#0d6bde] hover:bg-[#0c60c8] text-white text-[13.5px] font-medium cursor-pointer"
          >
            Save
          </button>
          <button
            type="button"
            onClick={onBack}
            className="h-9 px-4 rounded-[8px] bg-[#f1f4f6] hover:bg-[#e5e9ed] text-[13.5px] cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Shared Bottom Workplace Pro Promo Footer Bar ─── */
export function WorkplaceProBottomBanner({
  onUpgrade,
}: {
  onUpgrade: () => void;
}) {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;

  return (
    <div className="h-[68px] shrink-0 bg-[#ffffff] border-t border-[#dfe3e8] px-4 flex items-center justify-between gap-4 relative">
      <div className="flex items-center gap-3 mx-auto">
        <img
          src="/sites/zoom/workplace-pro-thumb.png"
          alt="Workplace Pro"
          className="w-14 h-11 rounded-[6px] object-cover hidden sm:block"
        />
        <div className="min-w-0">
          <p className="text-[12px] font-semibold text-[#0d6bde]">
            Workplace Pro
          </p>
          <p className="text-[13.5px] font-semibold text-[#222325] truncate">
            Including Clips, AI tools, cloud recording, and advanced meetings.
          </p>
          <p className="text-[11.5px] text-[#686f79]">
            ₹1239/mo/user, annual · Save up to 16%
          </p>
        </div>
        <button
          type="button"
          onClick={onUpgrade}
          className="h-8 px-4 rounded-[8px] bg-[#0d6bde] hover:bg-[#0c60c8] text-white text-[13px] font-medium shrink-0 cursor-pointer"
        >
          Upgrade
        </button>
      </div>
      <button
        type="button"
        onClick={() => setHidden(true)}
        aria-label="Close promo footer"
        className="p-1 rounded hover:bg-[#f1f4f6] text-[#686f79] cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
