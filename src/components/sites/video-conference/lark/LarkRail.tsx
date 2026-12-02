"use client";

import React, { useState } from "react";
import {
  Calendar,
  CheckSquare,
  Download,
  FileText,
  Mail,
  MessageSquare,
  Plus,
  Search,
  Users,
  Video,
  Menu,
  X,
} from "lucide-react";
import type { LarkNavId, LarkScreen } from "./types";
import { LarkAvatarCircle } from "./icons";
import { LARK_DEFAULT_USER } from "./data";

interface LarkRailProps {
  activeNav: LarkNavId;
  onSelectNav: (nav: LarkNavId, targetScreen: LarkScreen) => void;
  onOpenSearch: () => void;
  onShowToast: (msg: string) => void;
}

const RAIL_ITEMS: {
  id: LarkNavId;
  label: string;
  screen: LarkScreen;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  disabled?: boolean;
}[] = [
  { id: "messenger", label: "Messenger", screen: "messenger-chat", icon: MessageSquare, badge: 1 },
  { id: "meetings", label: "Meetings", screen: "meetings", icon: Video },
  { id: "calendar", label: "Calendar", screen: "calendar", icon: Calendar },
  { id: "docs", label: "Docs", screen: "docs", icon: FileText },
  { id: "contacts", label: "Contacts", screen: "contacts", icon: Users },
  { id: "email", label: "Email", screen: "messenger", icon: Mail, disabled: true },
  { id: "tasks", label: "Tasks", screen: "tasks", icon: CheckSquare },
];

export function LarkRail({
  activeNav,
  onSelectNav,
  onOpenSearch,
  onShowToast,
}: LarkRailProps) {
  const [quickCreateOpen, setQuickCreateOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (item: (typeof RAIL_ITEMS)[number]) => {
    setQuickCreateOpen(false);
    setMobileMenuOpen(false);
    if (item.disabled) {
      onShowToast("Lark Mail is not enabled on this Japanese workspace.");
      return;
    }
    onSelectNav(item.id, item.screen);
  };

  return (
    <>
      {/* Desktop Rail (#465069) */}
      <aside className="hidden md:flex w-[60px] shrink-0 bg-[#465069] flex-col items-center justify-between py-2.5 select-none relative z-30">
        <div className="flex flex-col items-center gap-2 w-full">
          {/* User Profile Avatar */}
          <button
            type="button"
            onClick={() => onShowToast(`Signed in as ${LARK_DEFAULT_USER.name} (${LARK_DEFAULT_USER.tenant})`)}
            title={LARK_DEFAULT_USER.name}
            className="relative group cursor-pointer"
          >
            <LarkAvatarCircle size="md" className="ring-2 ring-white/20 group-hover:ring-white/60 transition" />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#51ba43] border-2 border-[#465069]" />
          </button>

          {/* Quick Create (+) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setQuickCreateOpen((prev) => !prev)}
              title="Quick Create"
              className="w-9 h-9 rounded-[8px] flex items-center justify-center text-white/85 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <Plus className="w-[18px] h-[18px]" />
            </button>
            {quickCreateOpen && (
              <div className="absolute left-12 top-0 w-48 rounded-[8px] bg-[#292929] border border-[#434343] shadow-xl py-1.5 text-[13px] text-[#ebebeb] z-50">
                <button
                  type="button"
                  onClick={() => {
                    setQuickCreateOpen(false);
                    onSelectNav("meetings", "prejoin");
                  }}
                  className="w-full px-3 py-1.5 text-left hover:bg-[#373737] flex items-center gap-2 cursor-pointer"
                >
                  <Video className="w-3.5 h-3.5 text-[#4c88ff]" /> New Video Meeting
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuickCreateOpen(false);
                    onSelectNav("docs", "docs");
                  }}
                  className="w-full px-3 py-1.5 text-left hover:bg-[#373737] flex items-center gap-2 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#4c88ff]" /> Create Doc
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuickCreateOpen(false);
                    onSelectNav("tasks", "tasks");
                  }}
                  className="w-full px-3 py-1.5 text-left hover:bg-[#373737] flex items-center gap-2 cursor-pointer"
                >
                  <CheckSquare className="w-3.5 h-3.5 text-[#51ba43]" /> Create Task
                </button>
              </div>
            )}
          </div>

          {/* Search (Ctrl+K) */}
          <button
            type="button"
            onClick={onOpenSearch}
            title="Search (Ctrl+K)"
            className="w-9 h-9 rounded-[8px] flex items-center justify-center text-white/85 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <div className="w-7 h-px bg-white/15 my-0.5" />

          {/* Main App Rail */}
          <nav className="flex flex-col items-center gap-1 w-full px-1.5" aria-label="Lark navigation">
            {RAIL_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  title={item.disabled ? `${item.label} (Unavailable)` : item.label}
                  className={`relative w-full py-1.5 rounded-[8px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-white/20 text-white"
                      : item.disabled
                        ? "text-white/40 hover:bg-white/5"
                        : "text-white/80 hover:bg-white/12 hover:text-white"
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                  <span className="text-[10px] leading-tight truncate max-w-[52px]">
                    {item.label}
                  </span>
                  {item.badge ? (
                    <span className="absolute top-1 right-2.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#d14642] text-white text-[9px] font-semibold flex items-center justify-center">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}

            {/* More [M] */}
            <button
              type="button"
              onClick={() => onShowToast("Workplace apps: Bitable, OKR, Wiki & Approvals")}
              title="More Workplace Apps"
              className="w-full py-1.5 rounded-[8px] flex flex-col items-center justify-center gap-0.5 text-white/75 hover:bg-white/12 hover:text-white transition-colors cursor-pointer"
            >
              <span className="w-[18px] h-[18px] rounded-[4px] border border-white/60 text-[10px] font-bold flex items-center justify-center">
                M
              </span>
              <span className="text-[10px] leading-tight">More</span>
            </button>
          </nav>
        </div>

        {/* Bottom Download Lark */}
        <button
          type="button"
          onClick={() => onShowToast("Lark Desktop 7.x installed locally (Windows)")}
          title="Download Lark"
          className="w-10 h-10 rounded-[8px] flex flex-col items-center justify-center gap-0.5 text-white/80 hover:text-white hover:bg-white/12 transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span className="text-[9px]">App</span>
        </button>
      </aside>

      {/* Mobile Top Bar & Drawer */}
      <div className="md:hidden h-12 shrink-0 bg-[#465069] px-3 flex items-center justify-between text-white">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          className="p-1.5 rounded-[6px] hover:bg-white/15 cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="text-[14px] font-medium capitalize">{activeNav}</span>
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Search"
          className="p-1.5 rounded-[6px] hover:bg-white/15 cursor-pointer"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="w-64 bg-[#465069] text-white h-full p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <LarkAvatarCircle size="sm" />
                <div>
                  <p className="text-[13px] font-semibold">{LARK_DEFAULT_USER.name}</p>
                  <p className="text-[11px] text-white/70">{LARK_DEFAULT_USER.tenant}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {RAIL_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-[8px] text-[13px] cursor-pointer ${
                    activeNav === item.id ? "bg-white/20 font-medium" : "hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <div
            className="flex-1 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}
    </>
  );
}
