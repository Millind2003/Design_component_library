"use client";

import React from "react";
import { Bell, X } from "lucide-react";

interface NotificationBannerProps {
  visible: boolean;
  enabled: boolean;
  onEnable: () => void;
  onDismiss: () => void;
}

export function NotificationBanner({
  visible,
  enabled,
  onEnable,
  onDismiss,
}: NotificationBannerProps) {
  if (!visible) return null;

  return (
    <div className="h-[40px] w-full shrink-0 bg-[#194294] text-[#ebebeb] px-4 flex items-center justify-between text-[13px] border-b border-white/10">
      <div className="w-6 shrink-0" />
      <div className="flex items-center gap-2.5 truncate">
        <Bell className="w-4 h-4 shrink-0 text-[#9bbcff]" />
        <span className="truncate">
          {enabled
            ? "Desktop notifications are active for Messenger and Calendar reminders."
            : "Notifications are disabled. Turn on notifications to stay updated with messages and meetings."}
        </span>
        {!enabled && (
          <button
            type="button"
            onClick={onEnable}
            className="shrink-0 px-2.5 py-1 rounded-[5px] bg-[#3370eb] hover:bg-[#2860d8] text-white text-[12px] font-medium transition-colors cursor-pointer"
          >
            Turn on notifications
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification banner"
        className="w-6 h-6 rounded-[4px] flex items-center justify-center text-[#c9d7f5] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
