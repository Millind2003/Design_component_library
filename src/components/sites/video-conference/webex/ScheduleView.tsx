"use client";

import { useState } from "react";
import type { WebexInvitee, WebexSuiteData } from "./types";
import {
  ChevronIcon,
  CloseIcon,
  InfoCircleIcon,
  LightbulbIcon,
  SearchIcon,
  SettingsGearIcon,
} from "./icons";

interface ScheduleViewProps {
  data: WebexSuiteData["schedule"];
  onBack: () => void;
  onScheduleSubmit: (topic: string) => void;
}

export function ScheduleView({
  data,
  onBack,
  onScheduleSubmit,
}: ScheduleViewProps) {
  const [noticeVisible, setNoticeVisible] = useState(true);
  const [topic, setTopic] = useState(data.defaultTopic);
  const [template, setTemplate] = useState(data.defaultTemplate);
  const [startDate, setStartDate] = useState(data.defaultStartDate);
  const [startTime, setStartTime] = useState(data.defaultStartTime);
  const [endTime, setEndTime] = useState(data.defaultEndTime);
  const [endDate, setEndDate] = useState(data.defaultEndDate);
  const [timezone, setTimezone] = useState(data.defaultTimezone);
  const [recurrence, setRecurrence] = useState(false);
  const [description, setDescription] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [inviteeQuery, setInviteeQuery] = useState("");
  const [invitees, setInvitees] = useState<WebexInvitee[]>(data.invitees);

  const filteredDirectory = inviteeQuery.trim()
    ? data.directory.filter(
        (person) =>
          !invitees.some((inv) => inv.id === person.id) &&
          (person.name.toLowerCase().includes(inviteeQuery.toLowerCase()) ||
            person.email.toLowerCase().includes(inviteeQuery.toLowerCase()))
      )
    : [];

  const handleAddInvitee = (person: WebexInvitee) => {
    setInvitees((prev) => [...prev, person]);
    setInviteeQuery("");
  };

  const handleRemoveInvitee = (id: string) => {
    setInvitees((prev) => prev.filter((item) => item.id !== id || item.role === "Host"));
  };

  return (
    <section
      aria-label="Schedule a meeting"
      className="wx-scroll flex h-full w-full flex-col justify-between overflow-y-auto px-6 py-5 text-[var(--wx-text-primary)]"
    >
      <div className="max-w-[1320px]">
        {/* Header */}
        <div className="mb-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--wx-btn-primary)] text-[var(--wx-text-inverted)] transition-colors hover:bg-[var(--wx-btn-primary-hover)]"
          >
            <ChevronIcon direction="left" className="h-4 w-4" />
          </button>
          <h1 className="text-[18px] font-bold leading-4 text-[var(--wx-text-primary)]">
            {data.title}
          </h1>
        </div>

        {/* 2-Column Scheduler Grid */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onScheduleSubmit(topic.trim() || data.defaultTopic);
          }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,900px)_minmax(260px,1fr)]"
        >
          {/* Left Column */}
          <div className="flex flex-col gap-5">
            {noticeVisible && (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-[#ffffff29] bg-[#ffffff0d] px-3.5 py-2.5 text-sm text-[var(--wx-text-secondary)]">
                <div className="flex items-center gap-2">
                  <LightbulbIcon className="h-4 w-4 shrink-0 text-[var(--wx-text-secondary)]" />
                  <span>{data.notice}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setNoticeVisible(false)}
                  aria-label="Don't show this again"
                  className="rounded p-1 text-[var(--wx-text-secondary)] hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
                >
                  <CloseIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Topic */}
            <div>
              <label
                htmlFor="wx-schedule-topic"
                className="mb-2 block text-sm font-medium text-[var(--wx-text-primary)]"
              >
                Topic (required)
              </label>
              <input
                id="wx-schedule-topic"
                type="text"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="h-8 w-full rounded-lg border border-[var(--wx-border-button)] bg-transparent px-3 text-sm font-normal text-[var(--wx-text-primary)] focus:border-[var(--wx-focus-ring)] focus:outline-none"
              />
              <div className="mt-2 flex items-center gap-1.5 text-xs text-[var(--wx-text-primary)]">
                <span className="text-[var(--wx-text-secondary)]">
                  Meeting templates:
                </span>
                <select
                  aria-label="Meeting templates"
                  value={template}
                  onChange={(e) => setTemplate(e.target.value)}
                  className="bg-transparent text-xs font-medium text-[var(--wx-text-primary)] focus:outline-none"
                >
                  {data.templates.map((tpl) => (
                    <option key={tpl} value={tpl} className="bg-[#1a1a1a]">
                      {tpl}
                    </option>
                  ))}
                </select>
                <span title="Templates apply default host and security preferences.">
                  <InfoCircleIcon className="h-3.5 w-3.5 text-[var(--wx-text-secondary)]" />
                </span>
              </div>
            </div>

            {/* Date and time */}
            <div>
              <span className="mb-2 block text-sm font-medium text-[var(--wx-text-primary)]">
                Date and time
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  type="text"
                  aria-label="Start date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="h-8 w-[196px] rounded-lg border border-[var(--wx-border-subtle)] bg-[#ffffff12] px-3 text-sm text-[var(--wx-text-primary)] focus:border-[var(--wx-focus-ring)] focus:outline-none"
                />
                <input
                  type="text"
                  aria-label="Start time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="h-8 w-[196px] rounded-lg border border-[var(--wx-border-button)] bg-transparent px-3 text-sm text-[var(--wx-text-primary)] focus:border-[var(--wx-focus-ring)] focus:outline-none"
                />
                <span className="text-sm text-[var(--wx-text-secondary)]">-</span>
                <input
                  type="text"
                  aria-label="End time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="h-8 w-[196px] rounded-lg border border-[var(--wx-border-button)] bg-transparent px-3 text-sm text-[var(--wx-text-primary)] focus:border-[var(--wx-focus-ring)] focus:outline-none"
                />
                <input
                  type="text"
                  aria-label="End date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="h-8 w-[196px] rounded-lg border border-[var(--wx-border-subtle)] bg-[#ffffff12] px-3 text-sm text-[var(--wx-text-primary)] focus:border-[var(--wx-focus-ring)] focus:outline-none"
                />
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[260px]">
                  <select
                    aria-label="Timezone"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="h-8 w-full appearance-none rounded-lg border border-[var(--wx-border-button)] bg-transparent px-3 pr-8 text-sm text-[var(--wx-text-primary)] focus:border-[var(--wx-focus-ring)] focus:outline-none"
                  >
                    {data.timezones.map((tz) => (
                      <option key={tz} value={tz} className="bg-[#1a1a1a]">
                        {tz}
                      </option>
                    ))}
                  </select>
                  <ChevronIcon className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--wx-text-secondary)]" />
                </div>
                <span className="text-sm text-[var(--wx-text-secondary)]">
                  Planner
                </span>
              </div>

              <label className="mt-3.5 inline-flex cursor-pointer items-center gap-2 text-sm text-[var(--wx-text-primary)]">
                <input
                  type="checkbox"
                  checked={recurrence}
                  onChange={(e) => setRecurrence(e.target.checked)}
                  className="h-4 w-4 rounded border border-[var(--wx-border-button)] bg-transparent accent-[var(--wx-accent)]"
                />
                <span>Recurrence</span>
              </label>
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="wx-schedule-description"
                className="mb-2 block text-sm font-medium text-[var(--wx-text-primary)]"
              >
                Description
              </label>
              <textarea
                id="wx-schedule-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-[var(--wx-border-button)] bg-transparent p-3 text-sm text-[var(--wx-text-primary)] focus:border-[var(--wx-focus-ring)] focus:outline-none"
              />
            </div>

            {/* Advanced Settings */}
            <div>
              <button
                type="button"
                onClick={() => setShowAdvanced((v) => !v)}
                className="inline-flex h-8 items-center gap-2 rounded-[25px] border border-[var(--wx-border-button)] px-3.5 text-sm font-medium text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)]"
              >
                <SettingsGearIcon className="h-4 w-4" />
                <span>Advanced Settings</span>
              </button>

              {showAdvanced && (
                <div className="mt-3 rounded-lg border border-[var(--wx-border-subtle)] bg-[var(--wx-bg-secondary)] p-3.5 text-xs text-[var(--wx-text-secondary)]">
                  Audio connection: Webex Audio · Unlocked meeting lobby · Auto-record off
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Invitees */}
          <div className="flex flex-col">
            <h2 className="mb-2 text-sm font-medium text-[var(--wx-text-primary)]">
              Invitees ({invitees.length})
            </h2>
            <div className="relative">
              <div className="flex h-8 items-center gap-2 rounded-lg border border-[var(--wx-border-button)] px-3 focus-within:border-[var(--wx-focus-ring)]">
                <SearchIcon className="h-3.5 w-3.5 shrink-0 text-[var(--wx-text-secondary)]" />
                <input
                  type="text"
                  value={inviteeQuery}
                  onChange={(e) => setInviteeQuery(e.target.value)}
                  placeholder="Add by name or email"
                  aria-label="Invitees"
                  className="w-full bg-transparent text-sm text-[var(--wx-text-primary)] placeholder:text-[var(--wx-text-secondary)] focus:outline-none"
                />
              </div>

              {filteredDirectory.length > 0 && (
                <div className="absolute left-0 right-0 top-9 z-20 rounded-lg border border-[var(--wx-border-subtle)] bg-[var(--wx-bg-shell)] p-1 shadow-[var(--wx-elevation-2)]">
                  {filteredDirectory.map((person) => (
                    <button
                      key={person.id}
                      type="button"
                      onClick={() => handleAddInvitee(person)}
                      className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-xs hover:bg-[var(--wx-btn-ghost-hover)]"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--wx-avatar-default)] font-semibold text-[var(--wx-text-primary)]">
                        {person.initials}
                      </span>
                      <div>
                        <p className="font-medium text-[var(--wx-text-primary)]">
                          {person.name}
                        </p>
                        <p className="text-[var(--wx-text-secondary)]">{person.email}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-3 flex flex-col gap-2">
              {invitees.map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center justify-between gap-3 rounded-lg px-1 py-1.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e6e6e6] text-xs font-semibold text-[#1a1a1a]">
                      {inv.initials}
                    </span>
                    <div>
                      <p className="text-sm font-medium leading-4 text-[var(--wx-text-primary)]">
                        {inv.name}
                      </p>
                      <p className="text-xs leading-4 text-[var(--wx-text-secondary)]">
                        {inv.role}
                      </p>
                    </div>
                  </div>
                  {inv.role !== "Host" && (
                    <button
                      type="button"
                      onClick={() => handleRemoveInvitee(inv.id)}
                      aria-label={`Remove ${inv.name}`}
                      className="rounded-full p-1 text-[var(--wx-text-secondary)] hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
                    >
                      <CloseIcon className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Footer Actions */}
          <div className="mt-8 flex items-center gap-3 pt-4 lg:col-span-2">
            <button
              type="button"
              id="unified-schedule-cancel-btn"
              onClick={onBack}
              className="h-8 rounded-[25px] border border-[var(--wx-border-button)] bg-transparent px-4 text-base font-normal text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="unified-schedule-schedule-btn"
              className="h-8 rounded-[25px] bg-[var(--wx-btn-primary)] px-4 text-base font-normal text-[var(--wx-text-inverted)] transition-colors hover:bg-[var(--wx-btn-primary-hover)]"
            >
              Schedule
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
