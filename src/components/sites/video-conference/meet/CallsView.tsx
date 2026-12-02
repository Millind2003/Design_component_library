"use client";

import { useEffect, useRef, useState } from "react";
import type { MeetCallHistoryItem, MeetSuiteData } from "./types";
import { CloseIcon, DotsVerticalIcon, SearchIcon } from "./icons";

interface CallsViewProps {
  data: MeetSuiteData["calls"];
  onDial: (target: string) => void;
  onNotice: (msg: string) => void;
}

export function CallsView({ data, onDial, onNotice }: CallsViewProps) {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<MeetCallHistoryItem[]>(data.items);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openMenuId) return;
    const onDown = (e: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setOpenMenuId(null);
      }
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, [openMenuId]);

  const trimmed = query.trim().toLowerCase();
  const visibleItems = trimmed
    ? items.filter((item) => item.name.toLowerCase().includes(trimmed))
    : items;

  const removeItem = (id: string, name: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setOpenMenuId(null);
    onNotice(`Removed ${name} from history`);
  };

  return (
    <div
      ref={menuContainerRef}
      className="mx-auto flex w-full max-w-[720px] flex-col px-4 pb-16 pt-4"
    >
      {/* Elevated Search Bar Pill */}
      <div className="rounded-[28px] bg-[var(--gm-surface-high)] p-2.5 shadow-[0_2px_8px_rgba(60,64,67,0.16)]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) onDial(query.trim());
          }}
          className="flex h-10 items-center gap-3 rounded-full bg-[var(--gm-bg)] px-4"
        >
          <SearchIcon className="h-5 w-5 shrink-0 text-[var(--gm-ink-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={data.searchPlaceholder}
            aria-label={data.searchPlaceholder}
            className="w-full bg-transparent text-base text-[var(--gm-ink)] placeholder:text-[var(--gm-ink-muted)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="rounded-full p-1 text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f0f]"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </form>
      </div>

      {/* History Heading */}
      <h1 className="pt-7 pb-3 text-sm font-normal text-[var(--gm-ink)]">
        {data.historyTitle}
      </h1>

      {/* Call Cards */}
      <div className="flex flex-col gap-3">
        {visibleItems.length === 0 ? (
          <p className="py-8 text-center text-sm text-[var(--gm-ink-muted)]">
            No matching call history.
          </p>
        ) : (
          visibleItems.map((item) => {
            const menuOpen = openMenuId === item.id;
            return (
              <div
                key={item.id}
                className="relative flex min-h-24 items-center justify-between gap-4 rounded-[28px] bg-[var(--gm-surface)] px-6 py-5 transition-colors hover:bg-[var(--gm-surface-high)]"
              >
                <button
                  type="button"
                  onClick={() => onDial(item.name)}
                  className="flex min-w-0 flex-1 items-center gap-4 text-left"
                >
                  <span
                    style={{ backgroundColor: item.avatarColor }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-medium text-white"
                  >
                    {item.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-base font-normal leading-6 text-[var(--gm-ink)]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs leading-4">
                      <span
                        className={
                          item.direction === "missed"
                            ? "text-[var(--gm-error)]"
                            : "text-[var(--gm-ink-muted)]"
                        }
                      >
                        {item.direction === "missed" ? "↙" : "↗"} {item.statusLabel}
                      </span>
                      <span className="text-[var(--gm-ink-muted)]">
                        • {item.timeAgo}
                      </span>
                    </p>
                  </div>
                </button>

                <div className="relative">
                  <button
                    type="button"
                    aria-label={`More options for ${item.name}`}
                    aria-expanded={menuOpen}
                    onClick={() => setOpenMenuId(menuOpen ? null : item.id)}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f12]"
                  >
                    <DotsVerticalIcon className="h-5 w-5" />
                  </button>

                  {menuOpen && (
                    <ul
                      role="menu"
                      className="absolute right-0 top-11 z-40 w-48 rounded-xl bg-[var(--gm-surface-high)] py-1.5 shadow-[var(--gm-shadow-menu)]"
                    >
                      <li>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => removeItem(item.id, item.name)}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-[var(--gm-ink)] hover:bg-[#1f1f1f12]"
                        >
                          <CloseIcon className="h-4 w-4 text-[var(--gm-ink-muted)]" />
                          <span>Remove from list</span>
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setOpenMenuId(null);
                            onNotice(`Reported ${item.name}`);
                          }}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-[var(--gm-ink)] hover:bg-[#1f1f1f12]"
                        >
                          <span className="inline-flex h-4 w-4 items-center justify-center text-xs font-bold text-[var(--gm-ink-muted)]">
                            !
                          </span>
                          <span>Report abuse</span>
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => removeItem(item.id, item.name)}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-[var(--gm-ink)] hover:bg-[#1f1f1f12]"
                        >
                          <span className="inline-flex h-4 w-4 items-center justify-center text-xs text-[var(--gm-ink-muted)]">
                            ⊘
                          </span>
                          <span>Block user</span>
                        </button>
                      </li>
                    </ul>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
