"use client";

import React, { useState } from "react";
import {
  Calendar,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  Plus,
  Video,
} from "lucide-react";
import { LARK_UPCOMING_MEETINGS } from "./data";
import { LarkAvatarCircle, LarkLogoIcon } from "./icons";
import type { LarkScreen } from "./types";

interface MeetingsLandingViewProps {
  mode: "meetings" | "prejoin";
  onNavigateScreen: (screen: LarkScreen) => void;
  onShowToast: (msg: string) => void;
}

export function MeetingsLandingView({
  mode,
  onNavigateScreen,
  onShowToast,
}: MeetingsLandingViewProps) {
  const [meetingCode, setMeetingCode] = useState("279 856 839");

  if (mode === "prejoin") {
    return (
      <div className="flex-1 min-h-screen bg-gradient-to-br from-[#2a3347] via-[#1c2331] to-[#12161f] text-[#ebebeb] flex flex-col justify-between relative select-none">
        {/* Top Brand Bar matching vc-jp.larksuite.com/j/279856839 */}
        <header className="h-14 px-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigateScreen("meetings")}
            className="flex items-center gap-2 cursor-pointer"
          >
            <LarkLogoIcon className="w-6 h-6" />
            <span className="text-[16px] font-semibold tracking-tight text-white">
              Lark
            </span>
          </button>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onShowToast("Language: English (US)")}
              className="flex items-center gap-1 text-[13px] text-[#ebebeb]/85 hover:text-white cursor-pointer"
            >
              <span>English</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateScreen("messenger-chat")}
              title="Back to Lark Suite"
              className="p-1.5 rounded-[6px] hover:bg-white/10 cursor-pointer"
            >
              <img
                src="/sites/lark/vc/menu-grid.svg"
                alt="Apps"
                className="w-4 h-4 opacity-85"
              />
            </button>
            <LarkAvatarCircle size="sm" />
          </div>
        </header>

        {/* Centered Join Card */}
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="w-full max-w-[540px] rounded-[12px] bg-[#242424] border border-white/10 shadow-2xl px-8 py-11 flex flex-col items-center text-center">
            <h1 className="text-[22px] sm:text-[24px] font-semibold text-white tracking-tight">
              How do you want to join your video meeting?
            </h1>

            <div className="mt-7 flex flex-col gap-3 w-full max-w-[230px]">
              <button
                type="button"
                onClick={() => onShowToast("Launching Lark Desktop client installer...")}
                className="h-10 rounded-[6px] bg-[#3370eb] hover:bg-[#2860d8] text-white text-[14px] font-medium transition-colors cursor-pointer"
              >
                Download Lark
              </button>
              <button
                type="button"
                onClick={() => onNavigateScreen("room")}
                className="h-10 rounded-[6px] border border-[#3370eb] text-[#4c88ff] hover:bg-[#3370eb]/12 text-[14px] font-medium transition-colors cursor-pointer"
              >
                Join On This Browser
              </button>
            </div>

            <div className="w-full max-w-[260px] flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-white/12" />
              <span className="text-[12px] text-[#757575]">or</span>
              <div className="flex-1 h-px bg-white/12" />
            </div>

            <p className="text-[13px] text-[#a6a6a6]">
              Already have Lark installed?{" "}
              <button
                type="button"
                onClick={() => onNavigateScreen("room")}
                className="text-[#4c88ff] hover:underline font-medium cursor-pointer"
              >
                Open
              </button>
            </p>
          </div>
        </main>

        {/* Legal Footer */}
        <footer className="py-4 px-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11.5px] text-[#a6a6a6]">
          <span>Customer Terms of Service</span>
          <span className="text-white/20">|</span>
          <span>User Terms of Service</span>
          <span className="text-white/20">|</span>
          <span>Privacy Policy</span>
          <span className="text-white/20">|</span>
          <span>Acceptable Use Policy</span>
          <span className="text-white/20">|</span>
          <span>Cookie Policy</span>
        </footer>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 bg-[#1a1a1a] text-[#ebebeb] overflow-y-auto lk-scroll p-6 sm:p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Hero Action Header */}
        <div className="rounded-[12px] bg-[#222222] border border-[#434343]/70 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <LarkLogoIcon className="w-7 h-7" />
              <span className="text-[12px] font-medium px-2 py-0.5 rounded-full bg-[#3370eb]/20 text-[#4c88ff]">
                vc-jp.larksuite.com
              </span>
            </div>
            <h1 className="text-[24px] font-semibold text-[#ebebeb] tracking-tight">
              Smooth, collaborative meetings
            </h1>
            <p className="text-[13.5px] text-[#a6a6a6] mt-1">
              Start an instant video room, join with a 9-digit meeting ID, or schedule on Lark Calendar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateScreen("room")}
              className="h-10 px-4 rounded-[8px] bg-[#3370eb] hover:bg-[#2860d8] text-white text-[13.5px] font-medium flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Video className="w-4 h-4" />
              <span>New Meeting</span>
            </button>

            <div className="flex items-center bg-[#292929] border border-[#434343] rounded-[8px] overflow-hidden h-10">
              <input
                type="text"
                value={meetingCode}
                onChange={(e) => setMeetingCode(e.target.value)}
                placeholder="Enter Meeting ID"
                className="bg-transparent px-3 text-[13px] text-[#ebebeb] placeholder-[#757575] outline-none w-36 font-mono"
              />
              <button
                type="button"
                onClick={() => onNavigateScreen("prejoin")}
                className="h-full px-3.5 bg-[#373737] hover:bg-[#434343] text-[#4c88ff] text-[13px] font-medium border-l border-[#434343] cursor-pointer"
              >
                Join
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigateScreen("calendar")}
              className="h-10 px-3.5 rounded-[8px] bg-[#292929] hover:bg-[#373737] border border-[#434343] text-[13px] flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#a6a6a6]" />
              <span>Schedule</span>
            </button>
          </div>
        </div>

        {/* Active & Upcoming Meetings List */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[15px] font-semibold text-[#ebebeb]">
              Today & Upcoming Meetings
            </h2>
            <button
              type="button"
              onClick={() => onNavigateScreen("prejoin")}
              className="text-[12.5px] text-[#4c88ff] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Pre-join Page (/j/279856839)</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {LARK_UPCOMING_MEETINGS.map((m) => (
              <div
                key={m.id}
                className="rounded-[10px] bg-[#222222] border border-[#434343]/60 hover:border-[#4c88ff]/50 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-[14.5px] font-semibold text-[#ebebeb]">
                      {m.title}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                        m.status === "Ongoing"
                          ? "bg-[#51ba43]/20 text-[#51ba43]"
                          : "bg-[#373737] text-[#a6a6a6]"
                      }`}
                    >
                      {m.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#a6a6a6]">
                    <span>{m.dateLabel} · {m.timeRange}</span>
                    <span className="font-mono">ID: {m.meetingNo}</span>
                    <span>Organizer: {m.organizer}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onShowToast(`Copied link: ${m.joinUrl}`)}
                    className="h-8 px-3 rounded-[6px] bg-[#292929] hover:bg-[#373737] border border-[#434343] text-[12.5px] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy link</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateScreen("room")}
                    className="h-8 px-4 rounded-[6px] bg-[#3370eb] hover:bg-[#2860d8] text-white text-[12.5px] font-medium cursor-pointer"
                  >
                    {m.status === "Ongoing" ? "Rejoin" : "Start"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
