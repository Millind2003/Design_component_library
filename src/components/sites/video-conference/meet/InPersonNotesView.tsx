"use client";

import { useState } from "react";
import type { MeetSuiteData } from "./types";
import {
  ChevronIcon,
  CloseIcon,
  DocumentNotesIcon,
  GearIcon,
  GeminiPenNotesIcon,
  PeopleGroupIcon,
} from "./icons";

export type NotesState = "landing" | "active" | "paused";

interface InPersonNotesViewProps {
  data: MeetSuiteData["notes"];
  userName: string;
  initialState?: NotesState;
  initialSettingsOpen?: boolean;
  initialSaveOpen?: boolean;
  onExit: () => void;
  onNotice: (msg: string) => void;
}

export function InPersonNotesView({
  data,
  userName,
  initialState = "landing",
  initialSettingsOpen = false,
  initialSaveOpen = false,
  onExit,
  onNotice,
}: InPersonNotesViewProps) {
  const [state, setState] = useState<NotesState>(initialState);
  const [settingsOpen, setSettingsOpen] = useState(initialSettingsOpen);
  const [infoPopoverOpen, setInfoPopoverOpen] = useState(initialState === "active");
  const [saveOpen, setSaveOpen] = useState(initialSaveOpen);
  const [alsoTranscribe, setAlsoTranscribe] = useState(true);
  const [meetingTitle, setMeetingTitle] = useState(data.defaultTitle);

  return (
    <div className="gm-root relative flex min-h-screen w-full flex-col justify-between bg-[var(--gm-dark-bg)] px-5 py-4 text-[var(--gm-dark-ink)]">
      {/* Top Bar */}
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={onExit}
          className="text-lg font-medium text-[var(--gm-dark-ink)] hover:opacity-85"
        >
          {data.headerTitle}
        </button>

        <div className="relative flex items-center gap-2">
          {state === "active" && alsoTranscribe && (
            <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#3b2023] px-3 text-xs font-medium text-[#f2b8b5]">
              <DocumentNotesIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Transcribing</span>
            </span>
          )}

          <button
            type="button"
            aria-label="Take notes with Gemini"
            onClick={() => setInfoPopoverOpen((o) => !o)}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              state === "active"
                ? "bg-[linear-gradient(135deg,#078efb,#ac87eb)] text-white"
                : "bg-[var(--gm-dark-surface-high)] text-[var(--gm-dark-ink)]"
            }`}
          >
            <GeminiPenNotesIcon className="h-4 w-4" />
          </button>

          {infoPopoverOpen && (
            <div className="absolute right-0 top-12 z-30 w-[330px] rounded-2xl bg-[var(--gm-dark-surface)] p-4 shadow-2xl">
              <p className="bg-[linear-gradient(35deg,#078efb_32%,#ac87eb_61%)] bg-clip-text text-lg font-medium text-transparent">
                Let Gemini take notes
              </p>
              <div className="mt-3 flex flex-col gap-1.5">
                {data.infoRows.map((row) => (
                  <div
                    key={row}
                    className="flex items-start gap-3 rounded-lg bg-[var(--gm-dark-surface-high)] p-3 text-xs leading-4 text-[var(--gm-dark-ink)]"
                  >
                    <DocumentNotesIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gm-dark-ink-muted)]" />
                    <span>{row}</span>
                  </div>
                ))}
                <div className="flex items-start gap-3 rounded-lg bg-[var(--gm-dark-surface-high)] p-3 text-xs leading-4 text-[var(--gm-dark-ink)]">
                  <DocumentNotesIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gm-dark-ink-muted)]" />
                  <span>
                    A new document will be created in the organizer&apos;s Drive
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Center Content */}
      <main className="mx-auto flex w-full max-w-[360px] flex-1 flex-col items-center justify-center py-8">
        {settingsOpen ? (
          <div className="w-full rounded-2xl bg-[var(--gm-dark-surface)] p-5 shadow-xl">
            <div className="flex items-center justify-between pb-4">
              <h2 className="text-xl font-normal text-[var(--gm-dark-ink)]">
                Settings
              </h2>
              <button
                type="button"
                aria-label="Close settings"
                onClick={() => setSettingsOpen(false)}
                className="rounded-full p-1 text-[var(--gm-dark-ink-muted)] hover:bg-white/10"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-[var(--gm-dark-surface-high)] px-3.5 py-3 text-xs">
                <input
                  type="checkbox"
                  checked={alsoTranscribe}
                  onChange={(e) => setAlsoTranscribe(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#a8c7fa]"
                />
                <span>Also start transcription</span>
              </label>

              <div className="rounded-xl bg-[var(--gm-dark-surface-high)] px-3.5 py-3 text-xs">
                Meeting language:{" "}
                <span className="text-[var(--gm-dark-primary)] underline">
                  English
                </span>
              </div>

              <div className="rounded-xl bg-[var(--gm-dark-surface-high)] px-3.5 py-3 text-xs text-[var(--gm-dark-ink)]">
                A new document will be created in the Drive of {userName}
              </div>

              <button
                type="button"
                onClick={() => onNotice("Gemini note taking help")}
                className="rounded-xl bg-[var(--gm-dark-surface-high)] px-3.5 py-3 text-left text-xs text-[var(--gm-dark-primary)] underline"
              >
                Learn how Gemini takes notes
              </button>
            </div>
          </div>
        ) : state === "active" ? (
          <div className="flex flex-col items-center text-center">
            {/* Animated 3-bar capsule audio waveform */}
            <div
              aria-hidden="true"
              className="mb-6 flex h-14 items-center justify-center gap-2"
            >
              <span className="h-6 w-2 animate-pulse rounded-full bg-[#64b4fa]" />
              <span className="h-11 w-2 animate-pulse rounded-full bg-[#a8c7fa]" />
              <span className="h-7 w-2 animate-pulse rounded-full bg-[#8ab4f8]" />
            </div>

            <p className="text-sm font-medium text-[var(--gm-dark-ink)]">
              {data.activeTitle}
            </p>

            <div className="mt-7 flex items-center gap-3">
              <button
                type="button"
                aria-label="Pause taking notes"
                onClick={() => setState("paused")}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--gm-dark-surface-highest)] text-[var(--gm-dark-ink)] hover:brightness-110"
              >
                <span className="flex gap-1.5">
                  <span className="h-4 w-1 rounded-sm bg-current" />
                  <span className="h-4 w-1 rounded-sm bg-current" />
                </span>
              </button>

              <button
                type="button"
                aria-label="Stop taking notes"
                onClick={() => setSaveOpen(true)}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[#dc362e] text-white hover:brightness-110"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        ) : state === "paused" ? (
          <div className="w-full rounded-2xl bg-[var(--gm-dark-surface)] p-5 shadow-xl">
            <h2 className="text-base font-medium text-[var(--gm-dark-ink)]">
              {data.pausedTitle}
            </h2>
            <p className="mt-1 text-xs text-[var(--gm-dark-ink-muted)]">
              {data.pausedSubtitle}
            </p>

            <div className="mt-4 flex flex-col gap-2">
              {data.infoRows.map((row) => (
                <div
                  key={row}
                  className="flex items-start gap-3 rounded-xl bg-[var(--gm-dark-surface-high)] p-3 text-xs leading-4"
                >
                  <DocumentNotesIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gm-dark-ink-muted)]" />
                  <span>{row}</span>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="flex h-[52px] items-center justify-between rounded-xl bg-[var(--gm-dark-surface-highest)] px-3.5 text-xs font-medium"
              >
                <span className="flex items-center gap-2.5">
                  <GearIcon className="h-4 w-4" />
                  <span>Settings</span>
                </span>
                <ChevronIcon direction="right" className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label="Continue taking notes"
                onClick={() => setState("active")}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--gm-dark-surface-highest)] text-[var(--gm-dark-ink)] hover:brightness-110"
              >
                <span className="ml-0.5 inline-block border-y-[7px] border-l-[12px] border-y-transparent border-l-current" />
              </button>
              <button
                type="button"
                aria-label="Stop taking notes"
                onClick={() => setSaveOpen(true)}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[#dc362e] text-white hover:brightness-110"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full rounded-2xl bg-[var(--gm-dark-surface)] p-5 shadow-xl">
            <h1 className="bg-[linear-gradient(35deg,#078efb_32%,#ac87eb_61%)] bg-clip-text text-center text-[28px] font-normal leading-9 text-transparent">
              {data.landingHeading}
            </h1>

            <div className="mt-5 flex flex-col gap-1.5">
              <div className="flex items-start gap-3 rounded-xl bg-[var(--gm-dark-surface-high)] p-3 text-xs leading-4">
                <DocumentNotesIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gm-dark-ink-muted)]" />
                <span>{data.infoRows[0]}</span>
              </div>
              <div className="flex items-start gap-3 rounded-xl bg-[var(--gm-dark-surface-high)] p-3 text-xs leading-4">
                <PeopleGroupIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gm-dark-ink-muted)]" />
                <span>{data.infoRows[1]}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="mt-3 flex h-[52px] w-full items-center justify-between rounded-xl bg-[var(--gm-dark-surface-highest)] px-3.5 text-xs font-medium hover:brightness-110"
            >
              <span className="flex items-center gap-2.5">
                <GearIcon className="h-4 w-4" />
                <span>Settings</span>
              </span>
              <ChevronIcon direction="right" className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setState("active")}
              className="mt-4 h-14 w-full rounded-2xl bg-[var(--gm-dark-primary)] text-sm font-medium text-[var(--gm-dark-on-primary)] transition-all hover:brightness-95"
            >
              Start taking notes
            </button>
          </div>
        )}
      </main>

      {/* Bottom-Right Send Feedback */}
      <footer className="flex justify-end">
        <button
          type="button"
          onClick={() => onNotice("Send feedback")}
          className="rounded px-3 py-1.5 text-xs font-medium text-[var(--gm-dark-ink-muted)] hover:bg-white/10"
        >
          Send feedback
        </button>
      </footer>

      {/* Save Modal */}
      {saveOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSaveOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Save"
            className="w-full max-w-[356px] rounded-2xl bg-[var(--gm-dark-surface-high)] p-6 text-[var(--gm-dark-ink)] shadow-2xl"
          >
            <h2 className="text-xl font-normal">Save</h2>

            <div className="mt-4 rounded-t border-b-2 border-[var(--gm-dark-primary)] bg-[var(--gm-dark-surface-highest)] px-3 py-2.5">
              <input
                type="text"
                maxLength={200}
                value={meetingTitle}
                onChange={(e) => setMeetingTitle(e.target.value)}
                aria-label="Add title"
                className="w-full bg-transparent text-sm text-[var(--gm-dark-ink)] focus:outline-none"
              />
            </div>
            <p className="mt-1 text-right text-[11px] text-[var(--gm-dark-ink-muted)]">
              {meetingTitle.length}/200
            </p>

            <p className="mt-3 text-xs leading-4 text-[var(--gm-dark-ink-muted)]">
              {data.saveNotice}
            </p>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSaveOpen(false)}
                className="rounded-full px-3.5 py-2 text-xs font-medium text-[var(--gm-dark-primary)] hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setSaveOpen(false);
                  onNotice(`Saved "${meetingTitle || data.defaultTitle}"`);
                  onExit();
                }}
                className="rounded-full px-3.5 py-2 text-xs font-medium text-[var(--gm-dark-primary)] hover:bg-white/10"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
