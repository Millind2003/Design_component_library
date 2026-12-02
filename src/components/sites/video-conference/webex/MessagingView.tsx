"use client";

import { useState } from "react";
import type { WebexSpaceFilter, WebexSpaceItem, WebexSpaceSubTab, WebexSuiteData } from "./types";
import {
  ChevronIcon,
  FilterLinesIcon,
  SendIcon,
  SettingsGearIcon,
  StarIcon,
} from "./icons";

interface MessagingViewProps {
  data: WebexSuiteData["messaging"];
  onStartMeet: () => void;
}

export function MessagingView({ data, onStartMeet }: MessagingViewProps) {
  const [filter, setFilter] = useState<WebexSpaceFilter>("all");
  const [subTab, setSubTab] = useState<WebexSpaceSubTab>("messages");
  const [spaces, setSpaces] = useState<WebexSpaceItem[]>(data.spaces);
  const [activeSpaceId, setActiveSpaceId] = useState(data.spaces[0]?.id ?? "");
  const [paneCollapsed, setPaneCollapsed] = useState(false);
  const [draft, setDraft] = useState("");

  const filteredSpaces = spaces.filter((space) => {
    if (filter === "direct") return space.type === "direct";
    if (filter === "spaces") return space.type === "space";
    return true;
  });

  const activeSpace = spaces.find((s) => s.id === activeSpaceId) ?? spaces[0];

  const handleToggleFavorite = () => {
    if (!activeSpace) return;
    setSpaces((prev) =>
      prev.map((s) =>
        s.id === activeSpace.id ? { ...s, favorite: !s.favorite } : s
      )
    );
  };

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed || !activeSpace) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    setSpaces((prev) =>
      prev.map((s) =>
        s.id === activeSpace.id
          ? {
              ...s,
              messages: [
                ...s.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: "You",
                  initials: "M",
                  time,
                  body: trimmed,
                },
              ],
            }
          : s
      )
    );
    setDraft("");
  };

  return (
    <div className="flex h-full w-full overflow-hidden text-[var(--wx-text-primary)]">
      {/* Left Space List Pane (356px) */}
      {!paneCollapsed && (
        <section
          aria-label="Space list"
          className="relative flex h-full w-[280px] shrink-0 flex-col rounded-tl-2xl rounded-tr-2xl bg-[linear-gradient(180deg,#262626,#0f0f0f)] pl-2 pr-3 pt-4 sm:w-[356px]"
        >
          <div className="px-2">
            <h1 className="text-xl font-medium leading-7 text-[var(--wx-text-primary)]">
              {data.title}
            </h1>

            <div className="mt-3 flex items-center justify-between gap-2">
              <div role="tablist" aria-label="Space list tabs" className="flex items-center gap-1">
                {(["all", "direct", "spaces"] as const).map((tab) => {
                  const selected = filter === tab;
                  const label =
                    tab === "all" ? "All" : tab === "direct" ? "Direct" : "Spaces";
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setFilter(tab)}
                      className={`h-7 rounded-[20px] px-3 text-sm font-medium transition-colors ${
                        selected
                          ? "bg-[var(--wx-nav-active)] text-[var(--wx-text-primary)]"
                          : "text-[var(--wx-text-secondary)] hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                aria-label="Filter by"
                className="rounded-full p-1.5 text-[var(--wx-text-secondary)] hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
              >
                <FilterLinesIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Space Items */}
          <div className="wx-scroll mt-3 flex-1 overflow-y-auto px-1">
            {filteredSpaces.length === 0 ? (
              <p className="px-3 py-6 text-xs text-[var(--wx-text-secondary)]">
                No {filter} conversations yet.
              </p>
            ) : (
              filteredSpaces.map((space) => {
                const selected = space.id === activeSpace?.id;
                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => setActiveSpaceId(space.id)}
                    className={`flex w-full items-center gap-3 rounded-full px-2.5 py-2 text-left transition-colors ${
                      selected
                        ? "bg-[#ffffff1c] text-[var(--wx-text-primary)]"
                        : "hover:bg-[var(--wx-btn-ghost-hover)]"
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--wx-avatar-default)] text-sm font-semibold">
                      {space.initials}
                    </span>
                    <span className="truncate text-sm font-medium">{space.name}</span>
                  </button>
                );
              })
            )}
          </div>

          <button
            type="button"
            onClick={() => setPaneCollapsed(true)}
            aria-label="Collapse space list"
            className="absolute right-0 top-1/2 flex h-10 w-5 -translate-y-1/2 items-center justify-center rounded-l-md border border-r-0 border-[#ffffff26] bg-[var(--wx-bg-canvas)] text-[var(--wx-text-secondary)] hover:text-[var(--wx-text-primary)]"
          >
            <ChevronIcon direction="left" className="h-3.5 w-3.5" />
          </button>
        </section>
      )}

      {/* Right Space Detail Pane */}
      <section className="relative flex min-w-0 flex-1 flex-col">
        {paneCollapsed && (
          <button
            type="button"
            onClick={() => setPaneCollapsed(false)}
            aria-label="Expand space list"
            className="absolute left-0 top-1/2 z-20 flex h-10 w-5 -translate-y-1/2 items-center justify-center rounded-r-md border border-l-0 border-[#ffffff26] bg-[var(--wx-bg-canvas)] text-[var(--wx-text-secondary)] hover:text-[var(--wx-text-primary)]"
          >
            <ChevronIcon direction="right" className="h-3.5 w-3.5" />
          </button>
        )}

        {/* Space Header */}
        <div className="px-5 pt-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-medium leading-7 text-[var(--wx-text-primary)]">
                {activeSpace?.name}
              </h2>
              <button
                type="button"
                onClick={handleToggleFavorite}
                aria-label={
                  activeSpace?.favorite ? "Remove from favorites" : "Add to favorites"
                }
                className="rounded-full p-1 hover:bg-[var(--wx-btn-ghost-hover)]"
              >
                <StarIcon filled={activeSpace?.favorite} className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              id="start-instant-meeting-button"
              onClick={onStartMeet}
              className="h-7 rounded-[20px] bg-[var(--wx-join)] px-3.5 text-sm font-medium text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-join-hover)]"
            >
              Meet
            </button>
          </div>

          <div className="mt-2.5 flex items-center justify-between">
            <div role="tablist" className="flex items-center gap-1.5">
              {(
                [
                  { id: "messages", label: "Messages" },
                  {
                    id: "people",
                    label: `People (${activeSpace?.peopleCount ?? 1})`,
                  },
                  { id: "content", label: "Content" },
                  { id: "meetings", label: "Meetings" },
                ] as const
              ).map((tab) => {
                const selected = subTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSubTab(tab.id)}
                    className={`h-7 rounded-[20px] px-3 text-sm font-medium transition-colors ${
                      selected
                        ? "bg-[var(--wx-nav-active)] text-[var(--wx-text-primary)]"
                        : "text-[var(--wx-text-secondary)] hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="View space settings"
              className="rounded-full p-1.5 text-[var(--wx-text-secondary)] hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
            >
              <SettingsGearIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Feed Content */}
        <div className="wx-scroll flex flex-1 flex-col justify-end overflow-y-auto px-5 pb-4">
          {subTab === "messages" ? (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <p className="text-xl font-medium text-[var(--wx-text-primary)]">
                  {data.emptyGreeting}
                </p>
                <p className="mt-1.5 text-sm text-[var(--wx-text-secondary)]">
                  {data.emptySubtitle}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDraft("Shared a file in Welcome Space")}
                    className="h-8 rounded-[20px] border border-[var(--wx-border-button)] px-3.5 text-sm font-medium text-[var(--wx-text-primary)] hover:bg-[var(--wx-btn-ghost-hover)]"
                  >
                    Share a file
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft("Sent a GIF 👋")}
                    className="h-8 rounded-[20px] border border-[var(--wx-border-button)] px-3.5 text-sm font-medium text-[var(--wx-text-primary)] hover:bg-[var(--wx-btn-ghost-hover)]"
                  >
                    Send a GIF
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {activeSpace?.messages.map((msg) => (
                  <div key={msg.id} className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--wx-avatar-default)] text-sm font-medium">
                      {msg.initials}
                    </span>
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-semibold text-[var(--wx-text-primary)]">
                          {msg.sender}
                        </span>
                        <span className="text-[11px] text-[var(--wx-text-secondary)]">
                          {msg.time}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm leading-5 text-[var(--wx-text-primary)]">
                        {msg.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-1 items-center justify-center text-sm text-[var(--wx-text-secondary)]">
              {subTab === "people"
                ? "1 member: Millind Sinha (You)"
                : subTab === "content"
                  ? "No shared files or whiteboards in this space yet."
                  : "No scheduled meetings in this space yet."}
            </div>
          )}
        </div>

        {/* Quill-Style Bottom Composer */}
        <div className="border-t border-[#ffffff1a] px-4 py-2.5">
          <div className="flex items-center justify-between text-xs text-[var(--wx-text-secondary)]">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Attach file"
                onClick={() => setDraft((d) => `${d}[attachment] `)}
                className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} className="h-4 w-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m10.8 5.2-4.6 4.6a1.7 1.7 0 0 0 2.4 2.4l4.9-4.9a3 3 0 0 0-4.2-4.2L4.1 8.3a4.2 4.2 0 0 0 5.9 5.9l4.2-4.2" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Toggle Markdown"
                onClick={() => setDraft((d) => `${d}**bold** `)}
                className="flex h-6 items-center justify-center rounded border border-[#1170cf] px-1 text-[10px] font-bold text-[#64b4fa] hover:bg-[var(--wx-btn-ghost-hover)]"
              >
                M↓
              </button>
              <button
                type="button"
                aria-label="Insert emoji"
                onClick={() => setDraft((d) => `${d}👋 `)}
                className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} className="h-4 w-4">
                  <circle cx="8" cy="8" r="6" />
                  <circle cx="6" cy="6.75" r="0.6" fill="currentColor" stroke="none" />
                  <circle cx="10" cy="6.75" r="0.6" fill="currentColor" stroke="none" />
                  <path strokeLinecap="round" d="M5.75 9.75a2.6 2.6 0 0 0 4.5 0" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Send a GIF"
                onClick={() => setDraft((d) => `${d}[GIF] `)}
                className="flex h-6 items-center justify-center rounded border border-current px-1 text-[9px] font-bold leading-none hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
              >
                GIF
              </button>
              <button
                type="button"
                aria-label="Mention someone"
                onClick={() => setDraft((d) => `${d}@`)}
                className="flex h-6 w-6 items-center justify-center rounded text-sm font-medium hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
              >
                @
              </button>
            </div>
            <span className="hidden sm:inline">{data.composerHint}</span>
          </div>

          <div className="mt-2 flex items-end gap-2">
            <textarea
              rows={2}
              maxLength={data.maxLength}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder={data.composerPlaceholder}
              className="max-h-[204px] flex-1 resize-none bg-transparent text-[13px] leading-[18.5px] text-[var(--wx-text-primary)] placeholder:text-[var(--wx-text-secondary)] focus:outline-none"
            />
            <div className="flex flex-col items-end gap-1">
              <button
                type="button"
                disabled={!draft.trim()}
                onClick={handleSend}
                aria-label="Send message"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--wx-border-subtle)] text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)] disabled:cursor-not-allowed disabled:text-[var(--wx-text-disabled)]"
              >
                <SendIcon className="h-3.5 w-3.5" />
              </button>
              <span className="text-[11px] text-[var(--wx-text-secondary)]">
                {draft.length}/{data.maxLength}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
