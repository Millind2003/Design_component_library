"use client";

import React, { useState } from "react";
import {
  Calendar,
  CalendarPlus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Disc,
  FileText,
  MoreHorizontal,
  NotebookPen,
  Plus,
  Settings,
  Video,
  X,
} from "lucide-react";
import { ZOOM_USER } from "./data";
import { ZoomCalendarBeachUmbrellaSVG } from "./icons";
import type { ZoomScreen } from "./types";

interface HomeViewProps {
  onStartNewMeeting: () => void;
  onOpenJoinModal: () => void;
  onOpenSchedule: () => void;
  onNavigateScreen: (screen: ZoomScreen) => void;
  onShowToast: (msg: string) => void;
}

export function HomeView({
  onStartNewMeeting,
  onOpenJoinModal,
  onOpenSchedule,
  onNavigateScreen,
  onShowToast,
}: HomeViewProps) {
  const [pmiDropdownOpen, setPmiDropdownOpen] = useState(false);
  const [pmiSubmenuOpen, setPmiSubmenuOpen] = useState(false);
  const [usePmi, setUsePmi] = useState(false);
  const [promoVisible, setPromoVisible] = useState(true);
  const [calMenuOpen, setCalMenuOpen] = useState(false);
  const [calDatePopover, setCalDatePopover] = useState(false);

  return (
    <div className="flex-1 min-h-0 bg-[#ffffff] text-[#222325] overflow-y-auto zm-scroll flex flex-col justify-between">
      <div className="max-w-[660px] w-full mx-auto px-4 pt-12 pb-8 flex flex-col items-center">
        {/* Hero Time & Date */}
        <div className="text-center mb-7">
          <h1 className="text-[40px] leading-[40px] font-semibold tracking-[0.37px] text-[#232333]">
            4:40 PM
          </h1>
          <p className="text-[14px] text-[#686f79] mt-2">
            Wednesday, December 2
          </p>
        </div>

        {/* 3 Primary Squircle Action Tiles (56x56, radius 20px) */}
        <div className="flex items-start justify-center gap-8 sm:gap-10 mb-8 relative">
          {/* New meeting (Orange #ff742e + PMI chevron) */}
          <div className="flex flex-col items-center relative">
            <button
              type="button"
              onClick={onStartNewMeeting}
              className="w-[56px] h-[56px] rounded-[20px] bg-[#ff742e] hover:brightness-95 active:scale-[0.98] text-white flex items-center justify-center shadow-xs transition cursor-pointer"
              aria-label="New meeting"
            >
              <Video className="w-7 h-7 fill-white" />
            </button>
            <button
              type="button"
              onClick={() => {
                setPmiDropdownOpen((p) => !p);
                setPmiSubmenuOpen(false);
              }}
              className="mt-2.5 flex items-center gap-1 text-[13px] font-medium text-[#222325] hover:text-[#0d6bde] cursor-pointer"
            >
              <span>New meeting</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#555b62]" />
            </button>

            {pmiDropdownOpen && (
              <div className="absolute left-0 top-[86px] w-[280px] rounded-[12px] bg-white border border-[#dfe3e8] shadow-xl p-1.5 text-[13px] z-30">
                <label className="w-full px-3 py-2 rounded-[8px] hover:bg-[#f1f4f6] flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={usePmi}
                    onChange={() => setUsePmi((p) => !p)}
                    className="accent-[#0d6bde] w-4 h-4"
                  />
                  <span>Use my Personal Meeting ID (PMI)</span>
                </label>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setPmiSubmenuOpen((p) => !p)}
                    className="w-full px-3 py-2 rounded-[8px] hover:bg-[#f1f4f6] flex items-center justify-between cursor-pointer"
                  >
                    <span className="font-mono font-medium text-[#555b62]">
                      {ZOOM_USER.pmi}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#686f79]" />
                  </button>

                  {pmiSubmenuOpen && (
                    <div className="sm:absolute sm:left-[268px] sm:top-0 mt-1 sm:mt-0 w-[210px] rounded-[12px] bg-white border border-[#dfe3e8] shadow-xl p-1.5 z-40">
                      <button
                        type="button"
                        onClick={() => {
                          setPmiDropdownOpen(false);
                          onShowToast(`Copied meeting link: ${ZOOM_USER.pmiUrl}`);
                        }}
                        className="w-full px-3 py-2 rounded-[8px] hover:bg-[#f1f4f6] text-left flex items-center gap-2 cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5 text-[#555b62]" /> Copy meeting link
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPmiDropdownOpen(false);
                          onShowToast(`Copied ID: ${ZOOM_USER.pmi}`);
                        }}
                        className="w-full px-3 py-2 rounded-[8px] hover:bg-[#f1f4f6] text-left cursor-pointer"
                      >
                        Copy ID
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPmiDropdownOpen(false);
                          onShowToast("Copied full PMI calendar invitation");
                        }}
                        className="w-full px-3 py-2 rounded-[8px] hover:bg-[#f1f4f6] text-left cursor-pointer"
                      >
                        Copy Invitation
                      </button>
                      <div className="h-px bg-[#dfe3e8] my-1" />
                      <button
                        type="button"
                        onClick={() => {
                          setPmiDropdownOpen(false);
                          onNavigateScreen("pmi-settings");
                        }}
                        className="w-full px-3 py-2 rounded-[8px] hover:bg-[#f1f4f6] text-left flex items-center gap-2 font-medium text-[#0d6bde] cursor-pointer"
                      >
                        <Settings className="w-3.5 h-3.5" /> PMI Settings
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Join (Blue #0e71eb) */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={onOpenJoinModal}
              className="w-[56px] h-[56px] rounded-[20px] bg-[#0e71eb] hover:bg-[#0c60c8] active:scale-[0.98] text-white flex items-center justify-center shadow-xs transition cursor-pointer"
              aria-label="Join meeting"
            >
              <Plus className="w-7 h-7 stroke-[2.6]" />
            </button>
            <span className="mt-2.5 text-[13px] font-medium text-[#222325]">
              Join
            </span>
          </div>

          {/* Schedule (Blue #0e71eb) */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={onOpenSchedule}
              className="w-[56px] h-[56px] rounded-[20px] bg-[#0e71eb] hover:bg-[#0c60c8] active:scale-[0.98] text-white flex items-center justify-center shadow-xs transition cursor-pointer"
              aria-label="Schedule meeting"
            >
              <CalendarPlus className="w-6 h-6" />
            </button>
            <span className="mt-2.5 text-[13px] font-medium text-[#222325]">
              Schedule
            </span>
          </div>
        </div>

        {/* Home Shortcuts Strip: Recordings / Summaries / My Notes */}
        <nav
          aria-label="Home shortcuts"
          className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4"
        >
          <button
            type="button"
            onClick={() => onNavigateScreen("recordings")}
            className="h-[56px] px-4 rounded-[16px] bg-white border border-[#dfe3e8] hover:border-[#c1c6ce] hover:bg-[#fcfdfd] flex items-center gap-3 text-[13.5px] font-medium text-[#222325] transition cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full bg-[#fde8ec] text-[#da1639] flex items-center justify-center">
              <Disc className="w-4 h-4" />
            </span>
            <span>Recordings</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateScreen("summaries")}
            className="h-[56px] px-4 rounded-[16px] bg-white border border-[#dfe3e8] hover:border-[#c1c6ce] hover:bg-[#fcfdfd] flex items-center gap-3 text-[13.5px] font-medium text-[#222325] transition cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full bg-[#ecf4fd] text-[#0d6bde] flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </span>
            <span>Summaries</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateScreen("mynotes")}
            className="h-[56px] px-4 rounded-[16px] bg-white border border-[#dfe3e8] hover:border-[#c1c6ce] hover:bg-[#fcfdfd] flex items-center gap-3 text-[13.5px] font-medium text-[#222325] transition cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full bg-[#f0ecff] text-[#6366f1] flex items-center justify-center">
              <NotebookPen className="w-4 h-4" />
            </span>
            <span>My Notes</span>
          </button>
        </nav>

        {/* Cyber Week Promo Carousel Card */}
        {promoVisible && (
          <div className="w-full rounded-[16px] bg-white border border-[#dfe3e8] p-4 flex items-center justify-between gap-4 mb-4 relative shadow-2xs">
            <button
              type="button"
              onClick={() => setPromoVisible(false)}
              aria-label="Close offer banner"
              className="absolute right-2.5 top-2.5 p-1 rounded-full text-[#686f79] hover:bg-[#f1f4f6] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="space-y-1.5 pr-4">
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-[4px] bg-[#0e71eb] text-white text-[9px] font-bold flex items-center justify-center">
                  zm
                </span>
                <span className="text-[13px] font-semibold text-[#0e71eb]">
                  Zoom Workplace Pro
                </span>
              </div>
              <p className="text-[15px] font-semibold text-[#222325]">
                Cyber Week is here!
              </p>
              <p className="text-[12.5px] text-[#555b62]">
                Save big this week with 30% off Workplace Pro annual.
              </p>
              <button
                type="button"
                onClick={() => onNavigateScreen("checkout")}
                className="mt-1 h-8 px-4 rounded-full bg-[#0d6bde] hover:bg-[#0c60c8] text-white text-[13px] font-medium transition-colors cursor-pointer"
              >
                Redeem offer
              </button>
            </div>

            <img
              src="/sites/zoom/cyber-week-promo.png"
              alt="30% Off Cyber Week Offer"
              className="w-[116px] h-[82px] rounded-[10px] object-cover shrink-0 mr-4 hidden sm:block"
            />
          </div>
        )}

        {/* Today, Dec 2 Upcoming Events Card */}
        <div className="w-full rounded-[16px] bg-white border border-[#dfe3e8] overflow-visible">
          <div className="px-4 py-2.5 border-b border-[#dfe3e8] flex items-center justify-center relative">
            <button
              type="button"
              onClick={() => setCalDatePopover((p) => !p)}
              className="flex items-center gap-1 text-[13.5px] font-semibold text-[#222325] hover:text-[#0d6bde] cursor-pointer"
            >
              <span>Today, Dec 2</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {calDatePopover && (
              <div className="absolute top-10 w-[230px] rounded-[12px] bg-white border border-[#dfe3e8] shadow-xl p-3 text-[12px] z-30">
                <p className="font-semibold text-center mb-2">December 2026</p>
                <div className="grid grid-cols-7 gap-1 text-center text-[#686f79] mb-1">
                  <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center">
                  {[29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setCalDatePopover(false);
                        onNavigateScreen("calendar");
                      }}
                      className={`w-6 h-6 rounded-full cursor-pointer ${
                        d === 2
                          ? "bg-[#0d6bde] text-white font-semibold"
                          : "hover:bg-[#f1f4f6]"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="px-4 py-2.5 border-b border-[#dfe3e8] flex items-center justify-between relative">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onNavigateScreen("calendar")}
                className="h-7 px-2.5 rounded-[8px] border border-[#dfe3e8] hover:bg-[#f1f4f6] text-[12.5px] font-medium flex items-center gap-1.5 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 text-[#555b62]" />
                <span>Today</span>
              </button>
              <button
                type="button"
                onClick={() => onShowToast("Viewing Tuesday, Dec 1")}
                className="w-7 h-7 rounded-[6px] hover:bg-[#f1f4f6] flex items-center justify-center text-[#555b62] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onShowToast("Viewing Thursday, Dec 3")}
                className="w-7 h-7 rounded-[6px] hover:bg-[#f1f4f6] flex items-center justify-center text-[#555b62] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setCalMenuOpen((p) => !p)}
              aria-label="More calendar actions"
              className="w-7 h-7 rounded-[6px] hover:bg-[#f1f4f6] flex items-center justify-center text-[#555b62] cursor-pointer"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>

            {calMenuOpen && (
              <div className="absolute right-3 top-10 w-52 rounded-[10px] bg-white border border-[#dfe3e8] shadow-xl p-1.5 text-[12.5px] z-30">
                {[
                  "Organized by you",
                  "With cloud recordings",
                  "With meeting summary",
                  "Show declined events",
                  "Refresh",
                ].map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setCalMenuOpen(false);
                      onShowToast(`Applied calendar filter: ${label}`);
                    }}
                    className="w-full px-2.5 py-1.5 rounded-[6px] hover:bg-[#f1f4f6] text-left cursor-pointer"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="py-12 flex flex-col items-center justify-center text-center">
            <ZoomCalendarBeachUmbrellaSVG className="w-20 h-20 mb-2" />
            <p className="text-[13px] text-[#686f79]">No events scheduled.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
