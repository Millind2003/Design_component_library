"use client";

import { useEffect, useState } from "react";
import type { MeetSettingsTabId, MeetSuiteData } from "./types";
import {
  CameraIcon,
  ChevronIcon,
  CloseIcon,
  DocumentNotesIcon,
  GearIcon,
  MicIcon,
  PhoneIcon,
  SpeakerIcon,
} from "./icons";

interface SettingsModalProps {
  open: boolean;
  initialTab?: MeetSettingsTabId;
  data: MeetSuiteData["settings"];
  onClose: () => void;
  onNotice: (msg: string) => void;
}

function TabIcon({ id }: { id: MeetSettingsTabId }) {
  const cls = "h-5 w-5 shrink-0";
  switch (id) {
    case "audio":
      return <SpeakerIcon className={cls} />;
    case "video":
      return <CameraIcon className={cls} />;
    case "history":
      return <PhoneIcon className={cls} />;
    case "general":
      return <GearIcon className={cls} />;
    case "records":
      return <DocumentNotesIcon className={cls} />;
  }
}

export function SettingsModal({
  open,
  initialTab = "audio",
  data,
  onClose,
  onNotice,
}: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<MeetSettingsTabId>(initialTab);
  const [selectedMic, setSelectedMic] = useState(data.audio.mics[0]);
  const [selectedSpeaker, setSelectedSpeaker] = useState(data.audio.speakers[0]);
  const [selectedCamera, setSelectedCamera] = useState(data.video.cameras[0]);
  const [autodelete, setAutodelete] = useState(data.history.autodeleteOptions[0]);
  const [noteSetting, setNoteSetting] = useState(data.records.noteOptions[0]);
  const [transcribe, setTranscribe] = useState(false);
  const [toggles, setToggles] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    for (const t of data.general.toggles) map[t.id] = t.defaultChecked;
    return map;
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/38 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={data.title}
        className="flex h-[min(650px,90vh)] w-full max-w-[800px] overflow-hidden rounded-lg bg-[var(--gm-bg)] text-[var(--gm-ink)] shadow-[var(--gm-shadow-dialog)]"
      >
        {/* Left Navigation Column (248px) */}
        <div className="flex w-[190px] shrink-0 flex-col border-r border-[#e0e0e0] py-5 sm:w-[248px]">
          <h2 className="px-6 pb-4 text-[22px] font-normal leading-7 text-[var(--gm-ink)]">
            {data.title}
          </h2>

          <div role="tablist" aria-orientation="vertical" className="flex flex-col pr-2">
            {data.tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex h-12 items-center gap-4 rounded-r-[36px] px-6 text-left text-sm font-medium transition-colors ${
                    selected
                      ? "bg-[var(--gm-settings-active-bg)] text-[var(--gm-settings-active-ink)]"
                      : "text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f0a]"
                  }`}
                >
                  <TabIcon id={tab.id} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex justify-end px-4 pt-3">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close settings"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f0f]"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-8 pt-2">
            {activeTab === "audio" && (
              <div className="flex flex-col gap-6">
                <div>
                  <label className="mb-2 block text-xs font-medium text-[#1967d2]">
                    Microphone
                  </label>
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="relative w-full max-w-[311px]">
                      <MicIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--gm-ink-muted)]" />
                      <select
                        aria-label="Microphone"
                        value={selectedMic}
                        onChange={(e) => setSelectedMic(e.target.value)}
                        className="h-14 w-full appearance-none rounded border border-[#80868b] bg-white pl-10 pr-9 text-sm text-[var(--gm-ink)] focus:border-[#1967d2] focus:outline-none"
                      >
                        {data.audio.mics.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                      <ChevronIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--gm-ink-muted)]" />
                    </div>

                    <div
                      aria-label="Microphone active level"
                      className="flex h-7 w-7 items-center justify-center gap-0.5 rounded-full bg-[#1a73e8]"
                    >
                      <span className="h-1 w-1 rounded-full bg-white" />
                      <span className="h-1.5 w-1 rounded-full bg-white" />
                      <span className="h-1 w-1 rounded-full bg-white" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-[#1967d2]">
                    Speaker
                  </label>
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="relative w-full max-w-[311px]">
                      <SpeakerIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--gm-ink-muted)]" />
                      <select
                        aria-label="Speaker"
                        value={selectedSpeaker}
                        onChange={(e) => setSelectedSpeaker(e.target.value)}
                        className="h-14 w-full appearance-none rounded border border-[#80868b] bg-white pl-10 pr-9 text-sm text-[var(--gm-ink)] focus:border-[#1967d2] focus:outline-none"
                      >
                        {data.audio.speakers.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <ChevronIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--gm-ink-muted)]" />
                    </div>

                    <button
                      type="button"
                      onClick={() => onNotice("Playing test audio chime")}
                      className="rounded px-3 py-1.5 text-sm font-medium text-[var(--gm-ink)] hover:bg-[#1f1f1f0f]"
                    >
                      Test
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "video" && (
              <div>
                <label className="mb-2 block text-xs font-medium text-[#1967d2]">
                  Camera
                </label>
                <div className="flex flex-wrap items-center gap-6">
                  <div className="relative w-full max-w-[311px]">
                    <CameraIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--gm-ink-muted)]" />
                    <select
                      aria-label="Camera"
                      value={selectedCamera}
                      onChange={(e) => setSelectedCamera(e.target.value)}
                      className="h-14 w-full appearance-none rounded border border-[#80868b] bg-white pl-10 pr-9 text-sm text-[var(--gm-ink)] focus:border-[#1967d2] focus:outline-none"
                    >
                      {data.video.cameras.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--gm-ink-muted)]" />
                  </div>

                  {/* Clean simulated camera preview */}
                  <div className="flex h-[58px] w-[102px] flex-col items-center justify-center rounded bg-[#202124] text-[10px] font-medium text-white/85">
                    <CameraIcon className="mb-0.5 h-4 w-4 text-[#8ab4f8]" />
                    <span>Preview ready</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "history" && (
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[var(--gm-ink)]">
                      Delete call history
                    </p>
                    <p className="text-xs text-[var(--gm-ink-muted)]">
                      Permanently remove all entries in your call history
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNotice("Call history cleared (demo)")}
                    className="shrink-0 rounded-full border border-[var(--gm-outline-variant)] px-4 py-2 text-sm font-medium text-[var(--gm-primary)] hover:bg-[#0b57d00d]"
                  >
                    Delete your history
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[var(--gm-ink)]">
                      Export call history
                    </p>
                    <p className="text-xs text-[var(--gm-ink-muted)]">
                      Download an archive of your call history
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNotice("Opening Google Takeout export")}
                    className="shrink-0 rounded-full border border-[var(--gm-outline-variant)] px-4 py-2 text-sm font-medium text-[var(--gm-primary)] hover:bg-[#0b57d00d]"
                  >
                    Export your history
                  </button>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[var(--gm-ink)]">
                    Autodelete call history
                  </label>
                  <div className="relative w-full max-w-[311px]">
                    <select
                      aria-label="Autodelete call history"
                      value={autodelete}
                      onChange={(e) => setAutodelete(e.target.value)}
                      className="h-14 w-full appearance-none rounded border border-[#80868b] bg-white px-4 pr-9 text-sm text-[var(--gm-ink)] focus:border-[#1967d2] focus:outline-none"
                    >
                      {data.history.autodeleteOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--gm-ink-muted)]" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "general" && (
              <div className="flex flex-col gap-5">
                {data.general.toggles.map((item) => {
                  const checked = Boolean(toggles[item.id]);
                  return (
                    <div key={item.id} className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-[var(--gm-ink)]">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs leading-4 text-[var(--gm-ink-muted)]">
                          {item.description}
                        </p>
                        {item.linkLabel && (
                          <button
                            type="button"
                            onClick={() => onNotice(item.linkLabel ?? "")}
                            className="mt-1 text-xs font-medium text-[var(--gm-primary)] underline"
                          >
                            {item.linkLabel}
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={checked}
                        aria-label={item.label}
                        onClick={() =>
                          setToggles((prev) => ({ ...prev, [item.id]: !checked }))
                        }
                        className={`relative mt-0.5 h-7 w-12 shrink-0 rounded-full border-2 transition-colors ${
                          checked
                            ? "border-[var(--gm-primary)] bg-[var(--gm-primary)]"
                            : "border-[#747775] bg-[#e1e3e1]"
                        }`}
                      >
                        <span
                          className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                            checked ? "translate-x-5" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}

                <div className="flex items-center justify-between gap-4 pt-2">
                  <div>
                    <p className="text-sm font-medium text-[var(--gm-ink)]">
                      Add or change your phone number
                    </p>
                    <p className="text-xs text-[var(--gm-ink-muted)]">
                      Let contacts reach you on Meet using your verified phone number
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNotice("Phone number preferences")}
                    className="shrink-0 rounded-full border border-[var(--gm-outline-variant)] px-4 py-2 text-sm font-medium text-[var(--gm-primary)] hover:bg-[#0b57d00d]"
                  >
                    Add or change
                  </button>
                </div>
              </div>
            )}

            {activeTab === "records" && (
              <div className="flex flex-col gap-5">
                <div>
                  <h3 className="text-base font-medium text-[var(--gm-ink)]">
                    Meeting records
                  </h3>
                  <p className="mt-2 text-[11px] font-medium tracking-wider text-[var(--gm-ink-muted)] uppercase">
                    Capture what happens automatically
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-[var(--gm-ink-muted)]">
                    Automatically save recordings, meeting notes, and transcripts to the
                    organizer&apos;s Drive when enabled.
                  </p>
                </div>

                <div className="border-t border-[#e0e0e0] pt-4">
                  <p className="text-sm font-medium text-[var(--gm-ink)]">
                    Automatic note taking for future meetings
                  </p>
                  <div className="relative mt-3 w-full max-w-[360px]">
                    <select
                      aria-label="Automatic note taking"
                      value={noteSetting}
                      onChange={(e) => setNoteSetting(e.target.value)}
                      className="h-14 w-full appearance-none rounded border border-[#80868b] bg-white px-4 pr-9 text-sm text-[var(--gm-ink)] focus:border-[#1967d2] focus:outline-none"
                    >
                      {data.records.noteOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--gm-ink-muted)]" />
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-1">
                  <p className="text-sm font-medium text-[var(--gm-ink)]">
                    Meeting records include:
                  </p>

                  <label className="flex items-start gap-3 opacity-65">
                    <input
                      type="checkbox"
                      disabled
                      className="mt-1 h-4 w-4 rounded border-[#747775]"
                    />
                    <div>
                      <span className="text-sm font-medium text-[var(--gm-ink)]">
                        Take notes with Gemini
                      </span>
                      <span className="ml-2 rounded bg-[#d3e3fd] px-2 py-0.5 text-[11px] font-medium text-[#0842a0]">
                        Recommended
                      </span>
                      <p className="mt-0.5 text-xs text-[var(--gm-ink-muted)]">
                        Generates a summary and recap document for meeting guests.
                      </p>
                    </div>
                  </label>

                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={transcribe}
                      onChange={(e) => setTranscribe(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-[#747775] accent-[#0b57d0]"
                    />
                    <div>
                      <span className="text-sm font-medium text-[var(--gm-ink)]">
                        Transcribe the meeting
                      </span>
                      <p className="mt-0.5 text-xs text-[var(--gm-ink-muted)]">
                        Saves a written transcript to the organizer&apos;s Drive.
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
