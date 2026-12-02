"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Video,
} from "lucide-react";
import { LARK_CALENDAR_EVENTS } from "./data";
import type { LarkScreen } from "./types";

interface CalendarViewProps {
  onNavigateScreen: (screen: LarkScreen) => void;
  onShowToast: (msg: string) => void;
}

const WEEK_DAYS = [
  { label: "SUN", date: 29, isToday: false },
  { label: "MON", date: 30, isToday: false },
  { label: "TUE", date: 1, isToday: false },
  { label: "WED", date: 2, isToday: true },
  { label: "THU", date: 3, isToday: false },
  { label: "FRI", date: 4, isToday: false },
  { label: "SAT", date: 5, isToday: false },
];

const HOURS = Array.from({ length: 13 }, (_, i) => i + 8); // 08:00 - 20:00

export function CalendarView({
  onNavigateScreen,
  onShowToast,
}: CalendarViewProps) {
  const [viewMode, setViewMode] = useState<"Day" | "Week" | "Month">("Week");
  const [selectedMiniDay, setSelectedMiniDay] = useState(2);
  const [showPrimaryCal, setShowPrimaryCal] = useState(true);
  const [showTeamCal, setShowTeamCal] = useState(true);

  return (
    <div className="flex-1 min-h-0 bg-[#ffffff] text-[#1f2329] flex flex-col relative overflow-hidden">
      {/* Light Calendar Header */}
      <header className="h-14 px-5 border-b border-[#dee0e3] flex items-center justify-between shrink-0 bg-[#ffffff]">
        <div className="flex items-center gap-3">
          <h1 className="text-[16px] font-semibold text-[#1f2329]">
            December 2026
          </h1>
          <button
            type="button"
            onClick={() => setSelectedMiniDay(2)}
            className="h-7 px-3 rounded-[6px] border border-[#dee0e3] hover:bg-[#f5f6f7] text-[12.5px] font-medium cursor-pointer"
          >
            Today
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onShowToast("Previous week")}
              className="w-7 h-7 rounded-[6px] hover:bg-[#f5f6f7] flex items-center justify-center text-[#646a73] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onShowToast("Next week")}
              className="w-7 h-7 rounded-[6px] hover:bg-[#f5f6f7] flex items-center justify-center text-[#646a73] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#f5f6f7] border border-[#dee0e3] text-[12.5px] text-[#646a73]">
            <Search className="w-3.5 h-3.5" />
            <span>Search events</span>
          </div>

          {/* Day | Week | Month Switcher */}
          <div className="inline-flex rounded-[6px] bg-[#f5f6f7] p-0.5 border border-[#dee0e3]">
            {(["Day", "Week", "Month"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setViewMode(m)}
                className={`px-3 py-1 rounded-[5px] text-[12.5px] transition-colors cursor-pointer ${
                  viewMode === m
                    ? "bg-[#ffffff] text-[#336df4] font-medium shadow-xs"
                    : "text-[#646a73] hover:text-[#1f2329]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Split */}
      <div className="flex-1 min-h-0 flex">
        {/* Left Mini-Month & Calendars Sidebar (#f5f6f7) */}
        <aside className="hidden md:flex w-[228px] shrink-0 bg-[#f5f6f7] border-r border-[#dee0e3] p-4 flex-col gap-5 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[13px] font-semibold">Dec 2026</span>
              <span className="text-[11px] text-[#646a73]">Asia/Tokyo</span>
            </div>
            <div className="grid grid-cols-7 gap-y-1 text-center text-[11px] text-[#646a73] mb-1">
              <span>S</span>
              <span>M</span>
              <span>T</span>
              <span>W</span>
              <span>T</span>
              <span>F</span>
              <span>S</span>
            </div>
            <div className="grid grid-cols-7 gap-y-1 text-center text-[12px]">
              {[29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((d) => {
                const isSelected = d === selectedMiniDay;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setSelectedMiniDay(d)}
                    className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center text-[11.5px] cursor-pointer ${
                      isSelected
                        ? "bg-[#336df4] text-white font-semibold"
                        : d >= 29
                          ? "text-[#8f959e] hover:bg-[#e5e6eb]"
                          : "text-[#1f2329] hover:bg-[#e5e6eb]"
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 text-[12.5px]">
            <div>
              <p className="text-[11.5px] font-semibold text-[#646a73] uppercase mb-1.5">
                Managing
              </p>
              <label className="flex items-center gap-2 py-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showPrimaryCal}
                  onChange={() => setShowPrimaryCal((p) => !p)}
                  className="accent-[#336df4]"
                />
                <span>Millind Sinha</span>
              </label>
            </div>

            <div>
              <p className="text-[11.5px] font-semibold text-[#646a73] uppercase mb-1.5">
                Following
              </p>
              <label className="flex items-center gap-2 py-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showTeamCal}
                  onChange={() => setShowTeamCal((p) => !p)}
                  className="accent-[#0b875b]"
                />
                <span>Product & Engineering</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Calendar Grid */}
        <div className="flex-1 min-w-0 flex flex-col overflow-hidden bg-[#ffffff]">
          {viewMode === "Month" ? (
            <div className="flex-1 grid grid-cols-7 grid-rows-4 border-t border-l border-[#dee0e3]">
              {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => (
                <div
                  key={day}
                  className={`border-r border-b border-[#dee0e3] p-2 ${
                    day === 2 ? "bg-[#f0f4ff]" : ""
                  }`}
                >
                  <span
                    className={`inline-flex w-6 h-6 rounded-full items-center justify-center text-[12px] ${
                      day === 2 ? "bg-[#336df4] text-white font-semibold" : "text-[#1f2329]"
                    }`}
                  >
                    {day}
                  </span>
                  {day === 2 && showPrimaryCal && (
                    <button
                      type="button"
                      onClick={() => onNavigateScreen("room")}
                      className="mt-1 w-full text-left px-1.5 py-0.5 rounded bg-[#eef3ff] border-l-2 border-[#336df4] text-[11px] font-medium text-[#336df4] truncate cursor-pointer"
                    >
                      15:30 Millind Meet
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex-1 flex flex-col overflow-y-auto lk-scroll">
              {/* Day Columns Header */}
              <div
                className={`grid border-b border-[#dee0e3] sticky top-0 bg-[#ffffff] z-10 ${
                  viewMode === "Day"
                    ? "grid-cols-[56px_1fr]"
                    : "grid-cols-[56px_repeat(7,minmax(0,1fr))]"
                }`}
              >
                <div className="py-2 text-[10.5px] text-[#646a73] text-center flex items-end justify-center">
                  GMT+9
                </div>
                {(viewMode === "Day" ? [WEEK_DAYS[3]] : WEEK_DAYS).map((day) => (
                  <div
                    key={day.label}
                    className={`py-2.5 text-center border-l border-[#dee0e3] ${
                      day.isToday ? "bg-[#f0f4ff]" : ""
                    }`}
                  >
                    <p
                      className={`text-[10.5px] font-medium ${
                        day.isToday ? "text-[#336df4]" : "text-[#646a73]"
                      }`}
                    >
                      {day.label}
                    </p>
                    <span
                      className={`mt-0.5 inline-flex w-7 h-7 rounded-full items-center justify-center text-[15px] font-semibold ${
                        day.isToday
                          ? "bg-[#336df4] text-white"
                          : "text-[#1f2329]"
                      }`}
                    >
                      {day.date}
                    </span>
                  </div>
                ))}
              </div>

              {/* Hourly Rows */}
              <div className="relative flex-1 min-h-[620px]">
                {HOURS.map((hr) => (
                  <div
                    key={hr}
                    className={`grid h-12 ${
                      viewMode === "Day"
                        ? "grid-cols-[56px_1fr]"
                        : "grid-cols-[56px_repeat(7,minmax(0,1fr))]"
                    }`}
                  >
                    <div
                      className={`pr-2 text-right text-[11px] text-[#646a73] ${
                        hr === 8 ? "mt-0.5" : "-mt-2"
                      }`}
                    >
                      {`${hr.toString().padStart(2, "0")}:00`}
                    </div>
                    {(viewMode === "Day" ? [WEEK_DAYS[3]] : WEEK_DAYS).map((d) => (
                      <div
                        key={d.label}
                        className={`border-l border-t border-[#dee0e3] ${
                          d.isToday ? "bg-[#f0f4ff]/40" : ""
                        }`}
                      />
                    ))}
                  </div>
                ))}

                {/* Current Time Line (#f54a45) at 15:48 */}
                <div
                  className="absolute left-[56px] right-0 border-t-2 border-[#f54a45] pointer-events-none z-10 flex items-center"
                  style={{ top: `${(15.8 - 8) * 48}px` }}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f54a45] -ml-1.5 -mt-0.5" />
                </div>

                {/* Rendered Sample Event Blocks */}
                {showPrimaryCal &&
                  LARK_CALENDAR_EVENTS.filter((ev) =>
                    viewMode === "Day" ? ev.dayIndex === 3 : true
                  )
                    .filter((ev) => (showTeamCal ? true : ev.organizer === "Millind Sinha"))
                    .map((ev) => {
                      const colIndex = viewMode === "Day" ? 0 : ev.dayIndex;
                      const colCount = viewMode === "Day" ? 1 : 7;
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => onNavigateScreen("room")}
                          className="absolute rounded-[6px] p-1.5 text-left border-l-[3px] shadow-xs hover:brightness-95 transition z-20 cursor-pointer overflow-hidden"
                          style={{
                            top: `${(ev.startHour - 8) * 48 + 2}px`,
                            height: `${ev.durationHours * 48 - 4}px`,
                            left: `calc(56px + (100% - 56px) * ${colIndex} / ${colCount} + 3px)`,
                            width: `calc((100% - 56px) / ${colCount} - 6px)`,
                            backgroundColor: ev.bgColor,
                            borderColor: ev.color,
                          }}
                        >
                          <p
                            className="text-[12px] font-semibold truncate flex items-center gap-1"
                            style={{ color: ev.color }}
                          >
                            <Video className="w-3 h-3 shrink-0" />
                            <span>{ev.title}</span>
                          </p>
                          <p className="text-[11px] text-[#646a73] truncate">
                            {ev.location}
                          </p>
                        </button>
                      );
                    })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create Event FAB */}
      <button
        type="button"
        onClick={() => onShowToast("Create Event modal opened on Dec 2")}
        title="New Calendar Event"
        className="absolute right-6 bottom-6 w-12 h-12 rounded-full bg-[#336df4] hover:bg-[#1456f0] text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer z-20"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
