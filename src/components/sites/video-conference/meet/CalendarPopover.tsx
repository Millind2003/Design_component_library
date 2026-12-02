"use client";

import { useState } from "react";
import { ChevronIcon } from "./icons";

interface CalendarPopoverProps {
  open: boolean;
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  onClose: () => void;
}

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

function buildMonthGrid(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const start = new Date(year, month, 1 - startOffset);
  const cells: Date[] = [];
  for (let i = 0; i < 42; i++) {
    cells.push(new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
  }
  return cells;
}

export function CalendarPopover({
  open,
  selectedDate,
  onSelectDate,
  onClose,
}: CalendarPopoverProps) {
  const [viewYear, setViewYear] = useState(selectedDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(selectedDate.getMonth());

  if (!open) return null;

  const cells = buildMonthGrid(viewYear, viewMonth);
  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  return (
    <div
      role="region"
      aria-label="Calendar"
      className="absolute left-4 top-14 z-40 w-[336px] rounded-[28px] bg-[var(--gm-surface-high)] p-4 shadow-[var(--gm-shadow-menu)]"
    >
      <div className="mb-3 flex items-center justify-between px-2">
        <span className="text-sm font-medium text-[var(--gm-ink)]">{monthLabel}</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => shiftMonth(-1)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f0f]"
          >
            <ChevronIcon direction="left" className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => shiftMonth(1)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f0f]"
          >
            <ChevronIcon direction="right" className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center text-xs font-medium text-[var(--gm-ink-muted)]">
        {WEEKDAYS.map((w, idx) => (
          <div key={`${w}-${idx}`} className="flex h-9 items-center justify-center">
            {w}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 text-center text-sm">
        {cells.map((cell) => {
          const inMonth = cell.getMonth() === viewMonth;
          const isSelected =
            cell.getFullYear() === selectedDate.getFullYear() &&
            cell.getMonth() === selectedDate.getMonth() &&
            cell.getDate() === selectedDate.getDate();

          return (
            <button
              key={cell.toISOString()}
              type="button"
              onClick={() => {
                onSelectDate(cell);
                onClose();
              }}
              className="flex h-10 items-center justify-center"
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                  isSelected
                    ? "bg-[var(--gm-primary)] font-medium text-white"
                    : inMonth
                      ? "text-[var(--gm-ink)] hover:bg-[#1f1f1f12]"
                      : "text-[#1f1f1f66] hover:bg-[#1f1f1f0a]"
                }`}
              >
                {cell.getDate()}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
