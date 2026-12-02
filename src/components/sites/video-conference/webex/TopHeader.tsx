"use client";

import { useEffect, useRef } from "react";
import type { WebexActivityAction } from "./types";
import {
  CiscoAiMarkIcon,
  CloseIcon,
  InvitePeopleIcon,
  MessagingIcon,
  PlusIcon,
  SearchIcon,
  CalendarPlusIcon,
  VideoCameraIcon,
} from "./icons";

interface TopHeaderProps {
  userName: string;
  userInitial: string;
  userEmail: string;
  searchActive: boolean;
  searchQuery: string;
  activityOpen: boolean;
  profileOpen: boolean;
  aiOpen: boolean;
  activityActions: WebexActivityAction[];
  onOpenSearch: () => void;
  onCloseSearch: () => void;
  onSearchQueryChange: (value: string) => void;
  onToggleActivity: () => void;
  onCloseActivity: () => void;
  onSelectActivity: (id: string) => void;
  onToggleProfile: () => void;
  onCloseProfile: () => void;
  onToggleAi: () => void;
  onOpenSettings: () => void;
}

function ActivityActionIcon({ icon }: { icon: WebexActivityAction["icon"] }) {
  const cls = "h-4 w-4 shrink-0 text-[var(--wx-text-secondary)]";
  switch (icon) {
    case "dm":
    case "space":
      return <MessagingIcon className={cls} />;
    case "schedule":
      return <CalendarPlusIcon className={cls} />;
    case "start":
      return <VideoCameraIcon className={cls} />;
    case "invite":
      return <InvitePeopleIcon className={cls} />;
  }
}

export function TopHeader({
  userName,
  userInitial,
  userEmail,
  searchActive,
  searchQuery,
  activityOpen,
  profileOpen,
  aiOpen,
  activityActions,
  onOpenSearch,
  onCloseSearch,
  onSearchQueryChange,
  onToggleActivity,
  onCloseActivity,
  onSelectActivity,
  onToggleProfile,
  onCloseProfile,
  onToggleAi,
  onOpenSettings,
}: TopHeaderProps) {
  const activityRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchActive) {
      searchInputRef.current?.focus();
    }
  }, [searchActive]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseActivity();
        onCloseProfile();
        if (searchActive) onCloseSearch();
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (activityOpen && activityRef.current && !activityRef.current.contains(target)) {
        onCloseActivity();
      }
      if (profileOpen && profileRef.current && !profileRef.current.contains(target)) {
        onCloseProfile();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [activityOpen, profileOpen, searchActive, onCloseActivity, onCloseProfile, onCloseSearch]);

  return (
    <header
      role="banner"
      className="grid h-[52px] w-full shrink-0 grid-cols-[1fr_max-content_1fr_max-content] items-center px-4 py-2 text-[var(--wx-text-primary)]"
    >
      {/* Area 1: Avatar */}
      <div ref={profileRef} className="relative flex items-center justify-start">
        <button
          type="button"
          onClick={onToggleProfile}
          aria-label="Open profile menu"
          aria-expanded={profileOpen}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--wx-avatar-default)] text-sm font-medium text-[var(--wx-text-primary)] transition-colors hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[var(--wx-focus-ring)]"
        >
          {userInitial}
        </button>

        {profileOpen && (
          <div
            role="menu"
            className="absolute left-0 top-10 z-50 w-64 rounded-lg border border-[var(--wx-border-subtle)] bg-[var(--wx-bg-shell)] p-3 shadow-[var(--wx-elevation-2)]"
          >
            <div className="flex items-center gap-3 pb-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--wx-avatar-default)] text-sm font-semibold">
                {userInitial}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[var(--wx-text-primary)]">
                  {userName}
                </p>
                <p className="truncate text-xs text-[var(--wx-text-secondary)]">
                  {userEmail}
                </p>
              </div>
            </div>
            <div className="border-t border-[var(--wx-border-subtle)] pt-2">
              <button
                type="button"
                onClick={() => {
                  onCloseProfile();
                  onOpenSettings();
                }}
                className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-sm text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)]"
              >
                <span>Preferences &amp; Settings</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Area 2: Search + Quick Action (+) */}
      <div className="relative z-30 flex items-center gap-3">
        {searchActive ? (
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-[220px] items-center gap-2 rounded-lg border border-[var(--wx-focus-ring)] bg-transparent px-3 shadow-[0_0_0_2px_rgba(100,180,250,0.28)] sm:w-[320px] md:w-[456px]">
              <SearchIcon className="h-4 w-4 shrink-0 text-[var(--wx-text-secondary)]" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Search"
                aria-label="Search"
                className="h-5 w-full bg-transparent text-sm font-normal leading-5 text-[var(--wx-text-primary)] placeholder:text-[var(--wx-text-secondary)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchQueryChange("")}
                  aria-label="Clear search"
                  className="rounded-full p-0.5 text-[var(--wx-text-secondary)] hover:text-[var(--wx-text-primary)]"
                >
                  <CloseIcon className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={onCloseSearch}
              className="h-8 rounded-[20px] border border-[var(--wx-border-button)] px-3.5 text-sm font-medium text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)]"
            >
              Cancel
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex h-8 w-[180px] items-center gap-1.5 rounded-lg border border-[var(--wx-border-button)] bg-transparent px-3 text-sm font-medium text-[var(--wx-text-secondary)] transition-colors hover:border-[var(--wx-text-primary)] hover:text-[var(--wx-text-primary)] sm:w-[256px]"
            >
              <SearchIcon className="h-4 w-4 shrink-0" />
              <span>Search</span>
            </button>

            <div ref={activityRef} className="relative">
              <button
                type="button"
                id="global-activity-menu-trigger"
                onClick={onToggleActivity}
                aria-label="Quick actions"
                aria-expanded={activityOpen}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--wx-border-button)] bg-transparent text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)]"
              >
                <PlusIcon className="h-4 w-4" />
              </button>

              {activityOpen && (
                <div
                  role="menu"
                  aria-label="Create or start"
                  className="absolute left-1/2 top-10 z-50 w-[222px] -translate-x-1/2 rounded-lg border border-[var(--wx-border-subtle)] bg-[var(--wx-bg-shell)] p-1.5 shadow-[var(--wx-elevation-2)]"
                >
                  {activityActions.map((action) => (
                    <button
                      key={action.id}
                      type="button"
                      role="menuitem"
                      onClick={() => onSelectActivity(action.id)}
                      className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm font-normal text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)]"
                    >
                      <ActivityActionIcon icon={action.icon} />
                      <span>{action.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Area 3: Spacer */}
      <div />

      {/* Area 4: Cisco AI Assistant Trigger */}
      <button
        type="button"
        id="cisco-ai-assistant-sidecar-button"
        onClick={onToggleAi}
        aria-label="Toggle Cisco AI Assistant"
        aria-pressed={aiOpen}
        className={`ml-2 flex h-7 w-7 items-center justify-center rounded-[20px] p-1 transition-colors ${
          aiOpen ? "bg-[var(--wx-nav-active)]" : "hover:bg-[var(--wx-btn-ghost-hover)]"
        }`}
      >
        <CiscoAiMarkIcon className="h-5 w-5" />
      </button>
    </header>
  );
}
