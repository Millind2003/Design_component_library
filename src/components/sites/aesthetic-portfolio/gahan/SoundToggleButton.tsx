"use client";

import React from "react";
import { SpeakerIcon } from "./icons";

interface SoundToggleButtonProps {
  soundOn: boolean;
  onToggle: () => void;
  variant?: "home" | "detail";
  readyDelay?: string;
  returning?: boolean;
}

export function SoundToggleButton({
  soundOn,
  onToggle,
  variant = "home",
  readyDelay = "0.65s",
  returning = false,
}: SoundToggleButtonProps) {
  const label = soundOn ? "Mute" : "Unmute";
  const desktopBottom = variant === "detail" ? "bottom-[41.5px]" : "bottom-[24px] md:bottom-[40px]";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={soundOn}
      aria-label={soundOn ? "Mute UI sounds" : "Unmute UI sounds"}
      className={`fixed z-30 inline-flex items-center justify-center md:justify-start gap-2 h-[45px] w-[45px] md:w-auto md:px-[18px] rounded-full bg-white text-[#282B32] border-[0.5px] border-black/10 text-[14px] font-medium leading-[1.4] tracking-[-0.02em] cursor-pointer hover:bg-[#FAFAFA] active:scale-[0.97] transition-all duration-250 focus-visible:outline-2 focus-visible:outline-[#EC4F10] focus-visible:outline-offset-[3px] ${
        variant === "home"
          ? "top-[24px] right-[24px] md:top-auto md:right-auto md:left-[44px]"
          : "top-[24px] right-[24px] md:top-auto md:right-auto md:left-[44px]"
      } ${desktopBottom} ${returning ? "" : "gn-blur-intro"}`}
      style={
        {
          boxShadow: "0 4px 20px rgba(26, 27, 33, 0.08)",
          "--gn-intro-delay": readyDelay,
        } as React.CSSProperties
      }
    >
      <SpeakerIcon on={soundOn} />
      <span
        className="hidden md:inline-block overflow-hidden whitespace-nowrap text-left transition-[width] duration-300"
        style={{ width: soundOn ? "36px" : "56px" }}
      >
        {label}
      </span>
    </button>
  );
}
