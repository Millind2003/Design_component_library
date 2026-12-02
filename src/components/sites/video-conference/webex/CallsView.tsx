"use client";

import { useState } from "react";
import type { WebexCallsTab, WebexSuiteData } from "./types";
import { CallsEmptyIllustration, CallsIcon, ChevronIcon, SearchIcon } from "./icons";

interface CallsViewProps {
  data: WebexSuiteData["calls"];
  onStartCall: (target: string) => void;
}

export function CallsView({ data, onStartCall }: CallsViewProps) {
  const [tab, setTab] = useState<WebexCallsTab>("all");
  const [paneCollapsed, setPaneCollapsed] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <div className="flex h-full w-full overflow-hidden text-[var(--wx-text-primary)]">
      {/* Left History Pane (360px) */}
      {!paneCollapsed && (
        <section
          aria-label="Calls history"
          className="relative flex h-full w-[280px] shrink-0 flex-col rounded-tl-2xl rounded-tr-2xl bg-[linear-gradient(180deg,#262626,#0f0f0f)] p-4 sm:w-[360px]"
        >
          <h1 className="text-xl font-medium leading-7 text-[var(--wx-text-primary)]">
            {data.title}
          </h1>

          <div role="tablist" className="mt-3 flex items-center gap-1.5">
            {(
              [
                { id: "all", label: "All calls" },
                { id: "missed", label: "Missed calls" },
              ] as const
            ).map((item) => {
              const selected = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTab(item.id)}
                  className={`h-7 rounded-[20px] px-3 text-sm font-medium transition-colors ${
                    selected
                      ? "bg-[var(--wx-nav-active)] text-[var(--wx-text-primary)]"
                      : "text-[var(--wx-text-secondary)] hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <CallsEmptyIllustration className="h-[168px] w-[168px]" />
            <h2 className="mt-3 text-sm font-semibold text-[var(--wx-text-primary)]">
              {data.emptyTitle}
            </h2>
            <p className="mt-1.5 text-xs leading-4 text-[var(--wx-text-secondary)]">
              {data.emptyDescription}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPaneCollapsed(true)}
            aria-label="Collapse calls list"
            className="absolute right-0 top-1/2 flex h-10 w-5 -translate-y-1/2 items-center justify-center rounded-l-md border border-r-0 border-[#ffffff26] bg-[var(--wx-bg-canvas)] text-[var(--wx-text-secondary)] hover:text-[var(--wx-text-primary)]"
          >
            <ChevronIcon direction="left" className="h-3.5 w-3.5" />
          </button>
        </section>
      )}

      {/* Right Dialer Pane */}
      <section className="relative flex min-w-0 flex-1 flex-col items-center justify-center px-6 pb-20">
        {paneCollapsed && (
          <button
            type="button"
            onClick={() => setPaneCollapsed(false)}
            aria-label="Expand calls list"
            className="absolute left-0 top-1/2 z-20 flex h-10 w-5 -translate-y-1/2 items-center justify-center rounded-r-md border border-l-0 border-[#ffffff26] bg-[var(--wx-bg-canvas)] text-[var(--wx-text-secondary)] hover:text-[var(--wx-text-primary)]"
          >
            <ChevronIcon direction="right" className="h-3.5 w-3.5" />
          </button>
        )}

        <div className="flex w-full max-w-[480px] flex-col items-center text-center">
          <h2 className="text-xl font-normal leading-7 text-[var(--wx-text-primary)]">
            {data.dialerTitle}
          </h2>
          <p className="mt-2 text-xs text-[var(--wx-text-secondary)]">
            {data.dialerSubtitle}
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (query.trim()) onStartCall(query.trim());
            }}
            className="mt-9 flex w-full items-center gap-4"
          >
            <div className="flex h-8 flex-1 items-center gap-2 rounded-lg border border-[var(--wx-border-button)] px-3 focus-within:border-[var(--wx-focus-ring)]">
              <SearchIcon className="h-4 w-4 shrink-0 text-[var(--wx-text-secondary)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={data.searchPlaceholder}
                aria-label={data.searchPlaceholder}
                className="w-full bg-transparent text-sm text-[var(--wx-text-primary)] placeholder:text-[var(--wx-text-secondary)] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={!query.trim()}
              aria-label="Call"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--wx-join)] text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-join-hover)] disabled:cursor-not-allowed disabled:bg-[#ffffff33] disabled:text-[#ffffff66]"
            >
              <CallsIcon className="h-4 w-4" />
            </button>
          </form>
        </div>

        <p className="absolute bottom-[5vh] px-6 text-center text-xs text-[var(--wx-text-secondary)]">
          {data.upgradePrefix}{" "}
          <a
            href="https://pricing.webex.com/"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--wx-text-accent)] underline hover:text-[#bfe3ff]"
          >
            {data.upgradeLinkLabel}
          </a>
        </p>
      </section>
    </div>
  );
}
