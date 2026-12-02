"use client";

import React, { useState } from "react";
import {
  Calendar,
  Home,
  Menu,
  MessageSquare,
  MoreHorizontal,
  Settings,
  Users,
  X,
} from "lucide-react";
import { ZOOM_MORE_APPS } from "./data";
import type { ZoomNavId, ZoomScreen } from "./types";

interface ZoomRailProps {
  activeNav: ZoomNavId;
  onSelectScreen: (screen: ZoomScreen) => void;
  onOpenSettings: () => void;
}

const RAIL_ITEMS: {
  id: ZoomNavId;
  label: string;
  screen: ZoomScreen;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "home", label: "Home", screen: "home", icon: Home },
  { id: "chat", label: "Chat", screen: "chat", icon: MessageSquare },
  { id: "calendar", label: "Calendar", screen: "calendar", icon: Calendar },
  { id: "contacts", label: "Contacts", screen: "contacts", icon: Users },
];

export function ZoomRail({
  activeNav,
  onSelectScreen,
  onOpenSettings,
}: ZoomRailProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop Rail (76px, #ffffff) */}
      <aside className="hidden md:flex w-[76px] shrink-0 bg-[#f7f9fa] border-r border-[#dfe3e8] flex-col items-center justify-between py-2.5 px-1.5 select-none relative z-30">
        <div className="flex flex-col items-center gap-1 w-full" role="tablist">
          {RAIL_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setMoreOpen(false);
                  onSelectScreen(item.screen);
                }}
                className={`w-[64px] min-h-[54px] rounded-[10px] py-2 flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  active
                    ? "bg-[#ffffff] text-[#222325] shadow-xs border border-[#dfe3e8]"
                    : "text-[#555b62] hover:bg-[#eef2f6] hover:text-[#222325]"
                }`}
              >
                <Icon className="w-[18px] h-[18px]" />
                <span className="text-[11px] font-medium leading-none">
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* More Expandable Menu */}
          <div className="relative w-full flex justify-center">
            <button
              type="button"
              onClick={() => setMoreOpen((p) => !p)}
              aria-haspopup="menu"
              aria-expanded={moreOpen}
              className={`w-[64px] min-h-[54px] rounded-[10px] py-2 flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                activeNav === "more" || moreOpen
                  ? "bg-[#ffffff] text-[#222325] shadow-xs border border-[#dfe3e8]"
                  : "text-[#555b62] hover:bg-[#eef2f6] hover:text-[#222325]"
              }`}
            >
              <MoreHorizontal className="w-[18px] h-[18px]" />
              <span className="text-[11px] font-medium leading-none">More</span>
            </button>

            {moreOpen && (
              <div className="absolute left-[74px] top-0 w-[230px] rounded-[14px] bg-white border border-[#dfe3e8] shadow-2xl p-2 text-[13px] text-[#222325] z-50">
                <p className="px-2.5 py-1 text-[11px] font-semibold text-[#686f79] uppercase">
                  Zoom Apps
                </p>
                <div className="space-y-0.5 mt-1">
                  {ZOOM_MORE_APPS.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => {
                        setMoreOpen(false);
                        onSelectScreen(app.screen);
                      }}
                      className="w-full px-2.5 py-2 rounded-[8px] hover:bg-[#f1f4f6] flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: app.color }}
                        />
                        <span className="font-medium">{app.label}</span>
                      </span>
                      {app.badge && (
                        <span className="px-1.5 py-0.5 rounded bg-[#ecf4fd] text-[#0d6bde] text-[10px] font-semibold">
                          {app.badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom-Pinned Settings */}
        <button
          type="button"
          onClick={() => {
            setMoreOpen(false);
            onOpenSettings();
          }}
          className="w-[64px] min-h-[50px] rounded-[10px] py-2 flex flex-col items-center justify-center gap-1 text-[#555b62] hover:bg-[#eef2f6] hover:text-[#222325] transition-colors cursor-pointer"
        >
          <Settings className="w-[18px] h-[18px]" />
          <span className="text-[11px] font-medium leading-none">Settings</span>
        </button>
      </aside>

      {/* Mobile Compact Switcher Bar */}
      <div className="md:hidden h-11 shrink-0 bg-[#f7f9fa] border-b border-[#dfe3e8] px-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="p-1.5 rounded-[8px] text-[#555b62] hover:bg-[#eef2f6] cursor-pointer"
          aria-label="Open Zoom navigation"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {RAIL_ITEMS.map((it) => (
            <button
              key={it.id}
              type="button"
              onClick={() => onSelectScreen(it.screen)}
              className={`px-2.5 py-1 rounded-[6px] text-[12px] font-medium cursor-pointer ${
                activeNav === it.id
                  ? "bg-[#ecf4fd] text-[#0d6bde]"
                  : "text-[#555b62]"
              }`}
            >
              {it.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onOpenSettings}
          className="p-1.5 rounded-[8px] text-[#555b62] hover:bg-[#eef2f6] cursor-pointer"
          aria-label="Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="w-64 bg-white h-full border-r border-[#dfe3e8] p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-[15px] text-[#222325]">
                Zoom Workplace
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1 rounded hover:bg-[#f1f4f6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {ZOOM_MORE_APPS.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSelectScreen(app.screen);
                }}
                className="w-full px-3 py-2 rounded-[8px] text-left text-[13.5px] hover:bg-[#f1f4f6] flex items-center justify-between cursor-pointer"
              >
                <span>{app.label}</span>
                {app.badge && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#ecf4fd] text-[#0d6bde]">
                    {app.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} />
        </div>
      )}
    </>
  );
}
