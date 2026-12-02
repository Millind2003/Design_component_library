"use client";

import { useState } from "react";
import type { WebexSettingsTabId, WebexSuiteData } from "./types";
import {
  CallsIcon,
  ChevronIcon,
  MeetingsIcon,
  MessagingIcon,
  SettingsGearIcon,
} from "./icons";

interface SettingsViewProps {
  data: WebexSuiteData["settings"];
  onBack: () => void;
  onSaved: () => void;
}

function SettingsTabIcon({ id }: { id: WebexSettingsTabId }) {
  const cls = "h-4 w-4 shrink-0";
  switch (id) {
    case "general":
      return <SettingsGearIcon className={cls} />;
    case "messaging":
      return <MessagingIcon className={cls} />;
    case "meetings":
      return <MeetingsIcon className={cls} />;
    case "devices":
      return <CallsIcon className={cls} />;
    default:
      return <SettingsGearIcon className={cls} />;
  }
}

export function SettingsView({ data, onBack, onSaved }: SettingsViewProps) {
  const [activeTab, setActiveTab] = useState<WebexSettingsTabId>("general");
  const [checks, setChecks] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const item of data.general.toggles) {
      initial[item.id] = item.defaultChecked;
    }
    return initial;
  });
  const [language, setLanguage] = useState(data.general.languages[0]);
  const [translationLang, setTranslationLang] = useState("");
  const [dirty, setDirty] = useState(false);

  const toggleCheck = (id: string) => {
    setChecks((prev) => ({ ...prev, [id]: !prev[id] }));
    setDirty(true);
  };

  return (
    <div className="flex h-full w-full flex-col bg-[linear-gradient(180deg,#1a1a1a,#0f0f0f)] text-[var(--wx-text-primary)]">
      {/* Top Back Bar */}
      <div className="px-4 pt-3 pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-8 items-center gap-1.5 rounded-[20px] border border-[var(--wx-focus-ring)] bg-transparent px-3.5 text-sm font-medium text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)]"
        >
          <ChevronIcon direction="left" className="h-3.5 w-3.5" />
          <span>Back</span>
        </button>
      </div>

      {/* Main Split */}
      <div className="flex min-h-0 flex-1 flex-col gap-6 px-4 pb-16 sm:flex-row">
        {/* Left Vertical Tablist */}
        <nav
          role="tablist"
          aria-orientation="vertical"
          aria-label="Settings categories"
          className="flex w-full shrink-0 flex-row gap-1 overflow-x-auto sm:w-[208px] sm:flex-col"
        >
          {data.tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex h-8 shrink-0 items-center gap-2.5 rounded-r px-3 text-left text-sm transition-colors sm:w-[200px] ${
                  selected
                    ? "font-medium text-[var(--wx-text-primary)]"
                    : "font-normal text-[var(--wx-text-secondary)] hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
                }`}
              >
                {selected && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1 bottom-1 w-0.5 rounded-full bg-[var(--wx-text-primary)]"
                  />
                )}
                <SettingsTabIcon id={tab.id} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Form Content */}
        <div className="wx-scroll min-w-0 flex-1 overflow-y-auto px-2 sm:px-6">
          {activeTab === "general" ? (
            <div className="max-w-[792px]">
              <h1
                id="settings-form-title"
                className="text-xl font-medium leading-7 text-[var(--wx-text-primary)]"
              >
                {data.general.title}
              </h1>

              <h2 className="mt-5 text-sm font-medium text-[var(--wx-text-primary)]">
                {data.general.statusHeading}
              </h2>

              <div className="mt-2.5 flex flex-col gap-3">
                {data.general.toggles.map((toggle) => (
                  <label
                    key={toggle.id}
                    className="flex cursor-pointer items-start gap-2.5"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checks[toggle.id])}
                      onChange={() => toggleCheck(toggle.id)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border border-[var(--wx-border-button)] accent-[var(--wx-accent)]"
                    />
                    <div>
                      <p className="text-sm font-normal leading-5 text-[var(--wx-text-primary)]">
                        {toggle.label}
                      </p>
                      <p className="text-xs leading-4 text-[var(--wx-text-secondary)]">
                        {toggle.description}
                      </p>
                    </div>
                  </label>
                ))}
              </div>

              <div className="mt-6">
                <label
                  htmlFor="wx-settings-language"
                  className="mb-1.5 block text-sm font-medium text-[var(--wx-text-primary)]"
                >
                  {data.general.languageLabel}
                </label>
                <div className="relative">
                  <select
                    id="wx-settings-language"
                    value={language}
                    onChange={(e) => {
                      setLanguage(e.target.value);
                      setDirty(true);
                    }}
                    className="h-8 w-full appearance-none rounded-lg border border-[var(--wx-border-button)] bg-transparent px-3 pr-8 text-sm text-[var(--wx-text-primary)] focus:border-[var(--wx-focus-ring)] focus:outline-none"
                  >
                    {data.general.languages.map((lang) => (
                      <option key={lang} value={lang} className="bg-[#1a1a1a]">
                        {lang}
                      </option>
                    ))}
                  </select>
                  <ChevronIcon className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--wx-text-secondary)]" />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="wx-settings-translation"
                  className="mb-1.5 block text-sm font-medium text-[var(--wx-text-primary)]"
                >
                  {data.general.translationLabel}
                </label>
                <div className="relative">
                  <select
                    id="wx-settings-translation"
                    value={translationLang}
                    onChange={(e) => {
                      setTranslationLang(e.target.value);
                      setDirty(true);
                    }}
                    className="h-8 w-full appearance-none rounded-lg border border-[var(--wx-border-button)] bg-transparent px-3 pr-8 text-sm text-[var(--wx-text-primary)] focus:border-[var(--wx-focus-ring)] focus:outline-none"
                  >
                    <option value="" className="bg-[#1a1a1a]">
                      {data.general.translationPlaceholder}
                    </option>
                    {data.general.translationLanguages.map((lang) => (
                      <option key={lang} value={lang} className="bg-[#1a1a1a]">
                        {lang}
                      </option>
                    ))}
                  </select>
                  <ChevronIcon className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--wx-text-secondary)]" />
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-[792px]">
              <h1 className="text-xl font-medium capitalize leading-7 text-[var(--wx-text-primary)]">
                {activeTab}
              </h1>
              <p className="mt-3 text-sm text-[var(--wx-text-secondary)]">
                Configure your Webex {activeTab} preferences.
              </p>
              <div className="mt-5 rounded-xl border border-[var(--wx-border-subtle)] bg-[var(--wx-bg-tertiary)] p-4 text-sm text-[var(--wx-text-secondary)]">
                Default Webex {activeTab} profile active for Dark theme (`mds-theme-stable-darkWebex`).
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom-right Save Button */}
      <div className="fixed right-5 bottom-5 z-20">
        <button
          type="button"
          disabled={!dirty}
          onClick={() => {
            setDirty(false);
            onSaved();
          }}
          className="h-8 rounded-[20px] bg-[var(--wx-btn-primary)] px-4 text-sm font-medium text-[var(--wx-text-inverted)] transition-colors hover:bg-[var(--wx-btn-primary-hover)] disabled:cursor-not-allowed disabled:bg-[#ffffff29] disabled:text-[var(--wx-text-disabled)]"
        >
          Save
        </button>
      </div>
    </div>
  );
}
