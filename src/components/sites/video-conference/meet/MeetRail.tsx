"use client";

import type { MeetTabId } from "./types";
import { CalendarIcon, CloseIcon, PhoneIcon } from "./icons";

interface MeetRailProps {
  activeTab: MeetTabId;
  mobileOpen: boolean;
  onSelectTab: (tab: MeetTabId) => void;
  onCloseMobile: () => void;
}

const RAIL_ITEMS: { id: MeetTabId; label: string }[] = [
  { id: "meetings", label: "Meetings" },
  { id: "calls", label: "Calls" },
];

export function MeetRail({
  activeTab,
  mobileOpen,
  onSelectTab,
  onCloseMobile,
}: MeetRailProps) {
  return (
    <>
      {/* Desktop 104px Navigation Rail */}
      <nav
        aria-label="Meet navigation"
        className="fixed bottom-0 left-0 top-16 z-30 hidden w-[104px] flex-col items-center py-11 md:flex"
      >
        <div role="menubar" className="flex w-full flex-col items-center gap-1">
          {RAIL_ITEMS.map(({ id, label }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="menuitem"
                aria-current={active ? "page" : undefined}
                onClick={() => onSelectTab(id)}
                className="group flex h-14 w-full flex-col items-center justify-center gap-1"
              >
                <span
                  className={`flex h-8 w-14 items-center justify-center rounded-2xl transition-colors ${
                    active
                      ? "bg-[var(--gm-secondary-container)] text-[var(--gm-on-secondary-container)]"
                      : "text-[var(--gm-ink-muted)] group-hover:bg-[#1f1f1f0f]"
                  }`}
                >
                  {id === "meetings" ? (
                    <CalendarIcon className="h-5 w-5" />
                  ) : (
                    <PhoneIcon className="h-5 w-5" />
                  )}
                </span>
                <span
                  className={`text-xs leading-4 ${
                    active
                      ? "font-medium text-[var(--gm-on-secondary-container)]"
                      : "font-medium text-[var(--gm-ink-muted)]"
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Slide-Out Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/30 md:hidden"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onCloseMobile();
          }}
        >
          <aside className="flex h-full w-64 flex-col bg-[var(--gm-bg)] p-4 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-lg font-medium text-[var(--gm-ink)]">
                Main menu
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation"
                className="rounded-full p-1.5 text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f0f]"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-1">
              {RAIL_ITEMS.map(({ id, label }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      onSelectTab(id);
                      onCloseMobile();
                    }}
                    className={`flex h-12 items-center gap-3 rounded-full px-4 text-sm font-medium ${
                      active
                        ? "bg-[var(--gm-secondary-container)] text-[var(--gm-on-secondary-container)]"
                        : "text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f0f]"
                    }`}
                  >
                    {id === "meetings" ? (
                      <CalendarIcon className="h-5 w-5" />
                    ) : (
                      <PhoneIcon className="h-5 w-5" />
                    )}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
