"use client";

import { useEffect, useRef } from "react";
import type { MeetSuiteData } from "./types";
import { CalendarIcon, ChevronIcon, VideoPlusIcon } from "./icons";
import { CalendarPopover } from "./CalendarPopover";

interface MeetingsHomeProps {
  data: MeetSuiteData;
  selectedDate: Date;
  calendarOpen: boolean;
  emptyNewMenuOpen: boolean;
  onSelectDate: (date: Date) => void;
  onToggleCalendar: () => void;
  onCloseCalendar: () => void;
  onToggleEmptyNewMenu: () => void;
  onSelectNewAction: (id: "later" | "instant" | "calendar") => void;
  onExplorePlan: () => void;
}

function getWeekDates(anchor: Date): Date[] {
  const sunday = new Date(
    anchor.getFullYear(),
    anchor.getMonth(),
    anchor.getDate() - anchor.getDay()
  );
  return Array.from({ length: 7 }, (_, idx) =>
    new Date(sunday.getFullYear(), sunday.getMonth(), sunday.getDate() + idx)
  );
}

export function MeetingsHome({
  data,
  selectedDate,
  calendarOpen,
  emptyNewMenuOpen,
  onSelectDate,
  onToggleCalendar,
  onCloseCalendar,
  onToggleEmptyNewMenu,
  onSelectNewAction,
  onExplorePlan,
}: MeetingsHomeProps) {
  const calRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!calendarOpen) return;
    const onDown = (e: MouseEvent) => {
      if (calRef.current && !calRef.current.contains(e.target as Node)) {
        onCloseCalendar();
      }
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, [calendarOpen, onCloseCalendar]);

  const weekDates = getWeekDates(selectedDate);
  const headingLabel = selectedDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  const shiftWeek = (days: number) => {
    onSelectDate(
      new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate() + days
      )
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-[1020px] flex-col px-4 pb-16">
      {/* Sticky Agenda Date Strip */}
      <div
        ref={calRef}
        className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-4 bg-[var(--gm-bg)] pt-[22px] pb-2"
      >
        <div className="flex items-center gap-2">
          <h1 className="text-[22px] font-normal leading-7 text-[var(--gm-ink)]">
            {headingLabel}
          </h1>
          <button
            type="button"
            aria-label="Open calendar"
            aria-expanded={calendarOpen}
            onClick={onToggleCalendar}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f0f]"
          >
            <CalendarIcon className="h-5 w-5" />
          </button>
        </div>

        {/* 7-Day Selector (hidden on narrow mobile screens) */}
        <div className="hidden items-center gap-1 md:flex">
          <button
            type="button"
            aria-label="Previous week"
            onClick={() => shiftWeek(-7)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f0f]"
          >
            <ChevronIcon direction="left" className="h-4 w-4" />
          </button>

          {weekDates.map((d) => {
            const active =
              d.getFullYear() === selectedDate.getFullYear() &&
              d.getMonth() === selectedDate.getMonth() &&
              d.getDate() === selectedDate.getDate();
            const weekday = d
              .toLocaleDateString("en-US", { weekday: "short" })
              .toUpperCase();

            return (
              <button
                key={d.toISOString()}
                type="button"
                onClick={() => onSelectDate(d)}
                className={`flex h-14 w-12 flex-col items-center justify-center rounded-[28px] transition-colors ${
                  active
                    ? "bg-[var(--gm-secondary-container)] text-[var(--gm-on-secondary-container)]"
                    : "text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f0a]"
                }`}
              >
                <span className="text-[11px] font-medium leading-4">{weekday}</span>
                <span className="text-base font-medium leading-6 text-[var(--gm-ink)]">
                  {d.getDate()}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            aria-label="Next week"
            onClick={() => shiftWeek(7)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f0f]"
          >
            <ChevronIcon direction="right" className="h-4 w-4" />
          </button>
        </div>

        <CalendarPopover
          open={calendarOpen}
          selectedDate={selectedDate}
          onSelectDate={onSelectDate}
          onClose={onCloseCalendar}
        />
      </div>

      {/* Google One Promo Card */}
      <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-[var(--gm-outline-variant)] bg-[var(--gm-bg)] px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4 sm:items-center">
          <img
            src={data.assets.promoIcon}
            alt=""
            className="mt-0.5 h-8 w-8 shrink-0 sm:mt-0"
          />
          <div>
            <p className="text-base font-medium leading-6 text-[var(--gm-ink)]">
              {data.promo.title}
            </p>
            <p className="text-sm leading-5 text-[var(--gm-ink-muted)]">
              {data.promo.description}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onExplorePlan}
          className="h-11 self-end rounded-[20px] px-4 text-sm font-medium text-[var(--gm-primary)] transition-colors hover:bg-[#0b57d012] sm:self-auto"
        >
          {data.promo.ctaLabel}
        </button>
      </div>

      {/* Empty State */}
      <div className="mt-14 flex flex-col items-center px-4 text-center sm:mt-20">
        <img
          src={data.assets.agendaEmptyLight}
          alt=""
          className="h-44 w-auto sm:h-48"
        />
        <h2 className="mt-4 text-[32px] font-normal leading-10 text-[var(--gm-ink)]">
          {data.emptyState.title}
        </h2>
        <p className="mt-2 text-sm leading-5 text-[var(--gm-ink-muted)]">
          {data.emptyState.subtitle}
        </p>

        <div className="relative mt-6">
          <button
            type="button"
            onClick={onToggleEmptyNewMenu}
            className="flex h-14 items-center gap-2.5 rounded-[28px] bg-[var(--gm-tertiary-container)] px-6 text-base font-medium text-[var(--gm-on-tertiary-container)] transition-all hover:brightness-95"
          >
            <VideoPlusIcon className="h-5 w-5" />
            <span>{data.emptyState.ctaLabel}</span>
          </button>

          {emptyNewMenuOpen && (
            <ul
              role="menu"
              className="absolute left-1/2 top-16 z-40 w-[252px] -translate-x-1/2 rounded-xl bg-[var(--gm-surface-high)] py-1.5 text-left shadow-[var(--gm-shadow-menu)]"
            >
              {data.newMenu.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => onSelectNewAction(item.id)}
                    className="flex min-h-12 w-full items-center px-4 py-2 text-sm font-normal text-[var(--gm-ink)] hover:bg-[#1f1f1f12]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
