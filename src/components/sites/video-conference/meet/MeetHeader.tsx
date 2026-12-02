"use client";

import { useEffect, useRef } from "react";
import type { MeetSuiteData, MeetTabId } from "./types";
import {
  AppsGridIcon,
  CalendarIcon,
  HamburgerIcon,
  HelpCircleIcon,
  KeyboardIcon,
  LinkIcon,
  MicSparkleIcon,
  GearIcon,
  VideoPlusIcon,
} from "./icons";

interface MeetHeaderProps {
  brandName: string;
  logoSrc: string;
  userInitial: string;
  activeTab: MeetTabId;
  codeValue: string;
  newMenuOpen: boolean;
  supportOpen: boolean;
  newMenuItems: MeetSuiteData["newMenu"];
  supportItems: MeetSuiteData["supportMenu"];
  headerCopy: MeetSuiteData["header"];
  onCodeChange: (value: string) => void;
  onJoinCode: () => void;
  onToggleNewMenu: () => void;
  onCloseNewMenu: () => void;
  onSelectNewAction: (id: "later" | "instant" | "calendar") => void;
  onClickNotes: () => void;
  onToggleSupport: () => void;
  onCloseSupport: () => void;
  onSelectSupportItem: (label: string) => void;
  onOpenSettings: () => void;
  onToggleMobileDrawer: () => void;
  onNotice: (msg: string) => void;
}

export function MeetHeader({
  brandName,
  logoSrc,
  userInitial,
  activeTab,
  codeValue,
  newMenuOpen,
  supportOpen,
  newMenuItems,
  supportItems,
  headerCopy,
  onCodeChange,
  onJoinCode,
  onToggleNewMenu,
  onCloseNewMenu,
  onSelectNewAction,
  onClickNotes,
  onToggleSupport,
  onCloseSupport,
  onSelectSupportItem,
  onOpenSettings,
  onToggleMobileDrawer,
  onNotice,
}: MeetHeaderProps) {
  const newMenuRef = useRef<HTMLDivElement>(null);
  const supportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseNewMenu();
        onCloseSupport();
      }
    };
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (newMenuOpen && newMenuRef.current && !newMenuRef.current.contains(target)) {
        onCloseNewMenu();
      }
      if (supportOpen && supportRef.current && !supportRef.current.contains(target)) {
        onCloseSupport();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, [newMenuOpen, supportOpen, onCloseNewMenu, onCloseSupport]);

  const hasCode = codeValue.trim().length > 0;

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-[var(--gm-bg)]">
      {/* Row 1 */}
      <div className="flex h-16 items-center justify-between px-3 md:px-5">
        {/* Left: Hamburger (mobile) + Logo */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleMobileDrawer}
            aria-label="Main menu"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f0f] md:hidden"
          >
            <HamburgerIcon className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onNotice("Google Meet Home")}
            aria-label="Google Meet"
            className="flex h-11 items-center gap-2.5 rounded-lg px-2"
          >
            <img src={logoSrc} alt="" className="h-8 w-8 object-contain" />
            <span className="text-[22px] font-normal leading-11 text-[var(--gm-ink-muted)]">
              {brandName}
            </span>
          </button>
        </div>

        {/* Center Action Cluster (Desktop only on Meetings tab) */}
        {activeTab === "meetings" && (
          <div className="hidden items-center gap-2 md:flex">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (hasCode) onJoinCode();
              }}
              className="flex h-12 items-center rounded-full bg-[var(--gm-surface)] pl-4 pr-1 focus-within:bg-[var(--gm-bg)] focus-within:ring-2 focus-within:ring-[var(--gm-primary)]"
            >
              <KeyboardIcon className="mr-3 h-5 w-5 shrink-0 text-[var(--gm-ink-muted)]" />
              <input
                type="text"
                value={codeValue}
                onChange={(e) => onCodeChange(e.target.value)}
                placeholder={headerCopy.codePlaceholder}
                aria-label={headerCopy.codePlaceholder}
                className="w-[180px] bg-transparent text-base leading-6 text-[var(--gm-ink)] placeholder:text-[var(--gm-ink-muted)] focus:outline-none lg:w-[215px]"
              />
              <button
                type="submit"
                disabled={!hasCode}
                className={`h-10 rounded-[20px] px-4 text-sm font-medium transition-colors ${
                  hasCode
                    ? "bg-[var(--gm-primary)] text-white hover:brightness-95"
                    : "bg-[#1f1f1f1f] text-[#1010104d]"
                }`}
              >
                {headerCopy.joinLabel}
              </button>
            </form>

            {/* New Button + Dropdown */}
            <div ref={newMenuRef} className="relative">
              <button
                type="button"
                aria-label="New meeting"
                aria-expanded={newMenuOpen}
                onClick={onToggleNewMenu}
                className={`flex h-12 items-center gap-2 bg-[var(--gm-tertiary-container)] px-4 text-sm font-medium text-[var(--gm-on-tertiary-container)] transition-[border-radius,filter] hover:brightness-95 ${
                  newMenuOpen ? "rounded-lg" : "rounded-3xl"
                }`}
              >
                <VideoPlusIcon className="h-[18px] w-[18px]" />
                <span>{headerCopy.newLabel}</span>
              </button>

              {newMenuOpen && (
                <ul
                  role="menu"
                  className="absolute left-0 top-14 z-50 w-[252px] rounded-xl bg-[var(--gm-surface-high)] py-1.5 shadow-[var(--gm-shadow-menu)]"
                >
                  {newMenuItems.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => onSelectNewAction(item.id)}
                        className="flex min-h-12 w-full items-center gap-4 px-3 py-2 text-left text-base font-normal text-[var(--gm-ink)] transition-colors hover:bg-[#1f1f1f12]"
                      >
                        {item.id === "later" && <LinkIcon className="h-5 w-5 text-[var(--gm-ink-muted)]" />}
                        {item.id === "instant" && <VideoPlusIcon className="h-5 w-5 text-[var(--gm-ink-muted)]" />}
                        {item.id === "calendar" && <CalendarIcon className="h-5 w-5 text-[var(--gm-ink-muted)]" />}
                        <span>{item.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* In-person notes */}
            <button
              type="button"
              onClick={onClickNotes}
              className="flex h-12 items-center gap-2 rounded-3xl bg-[var(--gm-ai-pill)] px-4 text-sm font-medium text-[var(--gm-on-secondary-container)] transition-all hover:brightness-95"
            >
              <MicSparkleIcon className="h-[18px] w-[18px]" />
              <span>{headerCopy.notesLabel}</span>
            </button>
          </div>
        )}

        {/* Right Utility Controls */}
        <div className="flex items-center gap-1">
          <div ref={supportRef} className="relative">
            <button
              type="button"
              aria-label="Support"
              aria-expanded={supportOpen}
              onClick={onToggleSupport}
              className={`flex h-10 w-10 items-center justify-center rounded-full text-[var(--gm-ink-muted)] transition-colors ${
                supportOpen ? "bg-[#1f1f1f14]" : "hover:bg-[#1f1f1f0f]"
              }`}
            >
              <HelpCircleIcon className="h-5 w-5" />
            </button>

            {supportOpen && (
              <ul
                role="menu"
                className="absolute right-0 top-12 z-50 w-[164px] rounded-xl bg-[var(--gm-surface-high)] py-1.5 shadow-[var(--gm-shadow-menu)]"
              >
                {supportItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => onSelectSupportItem(item.label)}
                      className="flex w-full items-center px-4 py-2.5 text-left text-sm font-normal text-[var(--gm-ink)] hover:bg-[#1f1f1f12]"
                    >
                      {item.label}
                    </button>
                    {item.dividerAfter && (
                      <div className="my-1 h-px bg-[var(--gm-outline-variant)]" />
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            type="button"
            aria-label="Settings"
            onClick={onOpenSettings}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--gm-ink-muted)] transition-colors hover:bg-[#1f1f1f0f]"
          >
            <GearIcon className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Google apps"
            onClick={() => onNotice("Google apps launcher")}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--gm-ink-muted)] transition-colors hover:bg-[#1f1f1f0f]"
          >
            <AppsGridIcon className="h-5 w-5" />
          </button>

          {/* Avatar with Google rainbow ring */}
          <button
            type="button"
            aria-label="Google Account"
            onClick={() => onNotice("Signed in account")}
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-[conic-gradient(#ea4335_0deg_90deg,#4285f4_90deg_180deg,#34a853_180deg_270deg,#fbbc05_270deg_360deg)] p-[2px]"
          >
            <span className="flex h-full w-full items-center justify-center rounded-full border-2 border-white bg-[#1a73e8] text-sm font-medium text-white">
              {userInitial}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Row 2 Action Cluster */}
      {activeTab === "meetings" && (
        <div className="flex items-center gap-2 px-4 pb-2.5 md:hidden">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (hasCode) onJoinCode();
            }}
            className="flex h-11 min-w-0 flex-1 items-center rounded-full bg-[var(--gm-surface)] pl-3.5 pr-1"
          >
            <KeyboardIcon className="mr-2.5 h-4 w-4 shrink-0 text-[var(--gm-ink-muted)]" />
            <input
              type="text"
              value={codeValue}
              onChange={(e) => onCodeChange(e.target.value)}
              placeholder={headerCopy.codePlaceholder}
              aria-label={headerCopy.codePlaceholder}
              className="min-w-0 flex-1 bg-transparent text-sm text-[var(--gm-ink)] placeholder:text-[var(--gm-ink-muted)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!hasCode}
              className={`h-9 shrink-0 rounded-[20px] px-3.5 text-sm font-medium ${
                hasCode
                  ? "bg-[var(--gm-primary)] text-white"
                  : "bg-[#1f1f1f1f] text-[#1010104d]"
              }`}
            >
              {headerCopy.joinLabel}
            </button>
          </form>

          <button
            type="button"
            aria-label="New meeting"
            onClick={() => onSelectNewAction("later")}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--gm-tertiary-container)] text-[var(--gm-on-tertiary-container)]"
          >
            <VideoPlusIcon className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="In-person notes"
            onClick={onClickNotes}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--gm-ai-pill)] text-[var(--gm-on-secondary-container)]"
          >
            <MicSparkleIcon className="h-5 w-5" />
          </button>
        </div>
      )}
    </header>
  );
}
