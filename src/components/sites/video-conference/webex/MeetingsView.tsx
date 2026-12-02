"use client";

import { useState } from "react";
import type { WebexOnboardingCardData } from "./types";
import {
  CalendarPlusIcon,
  ChevronIcon,
  CopyIcon,
  JoinDoorIcon,
  LockIcon,
  SettingsGearIcon,
  VideoCameraIcon,
} from "./icons";

interface MeetingsViewProps {
  title: string;
  pmrUrl: string;
  onboardingTitle: string;
  onboardingCards: WebexOnboardingCardData[];
  collapsed: boolean;
  onToggleCollapse: () => void;
  onStartMeeting: () => void;
  onOpenJoinModal: () => void;
  onOpenSchedule: () => void;
  onOpenSettings: () => void;
  onCardAction: (cardId: string) => void;
}

export function MeetingsView({
  title,
  pmrUrl,
  onboardingTitle,
  onboardingCards,
  collapsed,
  onToggleCollapse,
  onStartMeeting,
  onOpenJoinModal,
  onOpenSchedule,
  onOpenSettings,
  onCardAction,
}: MeetingsViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(pmrUrl).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      aria-label="Meetings"
      className="flex h-full w-full flex-col overflow-y-auto px-6 py-4 text-[var(--wx-text-primary)]"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-xl font-medium leading-7 text-[var(--wx-text-primary)]">
            {title}
          </h1>
          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[var(--wx-text-secondary)]">
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Personal Room settings"
              className="flex h-5 w-5 items-center justify-center rounded text-[var(--wx-text-secondary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
            >
              <LockIcon className="h-3.5 w-3.5" />
            </button>
            <span className="truncate text-sm font-medium leading-5">
              {pmrUrl}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy your Personal Room link"
              title={copied ? "Copied!" : "Copy your Personal Room link"}
              className="flex h-5 items-center gap-1 rounded px-1 text-[var(--wx-text-secondary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
            >
              <CopyIcon className="h-3.5 w-3.5" />
              {copied && (
                <span className="text-[11px] font-medium text-[var(--wx-accent-mint)]">
                  Copied
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Right Controls (plus inline action pills when collapsed) */}
        <div className="flex flex-wrap items-center gap-2.5">
          {collapsed && (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                id="start-meeting-button-collapsed"
                onClick={onStartMeeting}
                className="flex h-8 items-center gap-1.5 rounded-[20px] bg-[var(--wx-join)] px-3 text-base font-medium leading-6 text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-join-hover)]"
              >
                <VideoCameraIcon className="h-4 w-4" />
                <span>Start</span>
              </button>
              <button
                type="button"
                id="join-meeting-button-collapsed"
                onClick={onOpenJoinModal}
                className="flex h-8 items-center gap-1.5 rounded-[20px] bg-[var(--wx-join)] px-3 text-base font-medium leading-6 text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-join-hover)]"
              >
                <JoinDoorIcon className="h-4 w-4" />
                <span>Join</span>
              </button>
              <button
                type="button"
                id="schedule-meeting-button-collapsed"
                onClick={onOpenSchedule}
                className="flex h-8 items-center gap-1.5 rounded-[20px] bg-[var(--wx-btn-primary)] px-3 text-base font-medium leading-6 text-[var(--wx-text-inverted)] transition-colors hover:bg-[var(--wx-btn-primary-hover)]"
              >
                <CalendarPlusIcon className="h-4 w-4" />
                <span>Schedule</span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Meeting settings"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--wx-btn-primary)] text-[var(--wx-text-inverted)] transition-colors hover:bg-[var(--wx-btn-primary-hover)]"
          >
            <SettingsGearIcon className="h-4 w-4" />
          </button>

          <button
            type="button"
            id="pmr-meeting-feature-toggle-trigger"
            onClick={onToggleCollapse}
            title={collapsed ? "Expand meeting action buttons" : "Collapse meeting action buttons"}
            className="flex h-8 items-center gap-1.5 rounded-[20px] border border-[var(--wx-border-button)] bg-transparent px-3 text-base font-medium leading-6 text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)]"
          >
            <span>{collapsed ? "Expand" : "Collapse"}</span>
            <ChevronIcon direction={collapsed ? "down" : "up"} className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Expanded Quick-Action Strip */}
      {!collapsed && (
        <div className="mb-5 flex items-center justify-center gap-12 py-7 sm:gap-20">
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              id="start-meeting-button-expanded"
              onClick={onStartMeeting}
              aria-label="Start a meeting"
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[var(--wx-join)] text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-join-hover)]"
            >
              <VideoCameraIcon className="h-6 w-6" />
            </button>
            <span className="text-base font-bold leading-6 text-[var(--wx-text-primary)]">
              Start
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              id="join-meeting-button-expanded"
              onClick={onOpenJoinModal}
              aria-label="Join a meeting"
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[var(--wx-join)] text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-join-hover)]"
            >
              <JoinDoorIcon className="h-6 w-6" />
            </button>
            <span className="text-base font-bold leading-6 text-[var(--wx-text-primary)]">
              Join
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              id="schedule-meeting-button-expanded"
              onClick={onOpenSchedule}
              aria-label="Schedule a meeting"
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[var(--wx-btn-primary)] text-[var(--wx-text-inverted)] transition-colors hover:bg-[var(--wx-btn-primary-hover)]"
            >
              <CalendarPlusIcon className="h-6 w-6" />
            </button>
            <span className="text-base font-bold leading-6 text-[var(--wx-text-primary)]">
              Schedule
            </span>
          </div>
        </div>
      )}

      {/* Hairline Divider */}
      <div className={`h-px w-full bg-[#ffffff1f] ${collapsed ? "mt-3" : ""}`} />

      {/* Onboarding Cards */}
      <div className="mx-auto flex w-full max-w-[600px] flex-col items-center pt-10">
        <h2 className="text-center text-xl font-normal leading-7 text-[var(--wx-text-secondary)]">
          {onboardingTitle}
        </h2>

        <div className="mt-6 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          {onboardingCards.map((card) => (
            <div
              key={card.id}
              className="flex flex-col items-center rounded-xl bg-[var(--wx-bg-tertiary)] px-3 py-7 text-center"
            >
              <div className="mb-2 text-[var(--wx-text-primary)]">
                {card.icon === "camera" ? (
                  <VideoCameraIcon className="h-7 w-7" />
                ) : (
                  <CalendarPlusIcon className="h-7 w-7" />
                )}
              </div>
              <h3 className="text-base font-bold leading-6 text-[var(--wx-text-primary)]">
                {card.title}
              </h3>
              <p className="mt-1 max-w-[268px] text-xs font-normal leading-4 text-[var(--wx-text-secondary)]">
                {card.description}
              </p>
              <button
                type="button"
                onClick={() => onCardAction(card.id)}
                className={`mt-3 flex h-7 items-center justify-center rounded-[20px] px-3 text-sm font-medium leading-5 text-[var(--wx-text-primary)] transition-colors ${
                  card.ctaVariant === "join"
                    ? "bg-[var(--wx-join)] hover:bg-[var(--wx-join-hover)]"
                    : "bg-[var(--wx-accent)] hover:bg-[var(--wx-accent-hover)]"
                }`}
              >
                {card.ctaLabel}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
