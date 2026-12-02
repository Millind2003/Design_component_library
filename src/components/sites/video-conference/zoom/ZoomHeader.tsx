"use client";

import React, { useState } from "react";
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  HelpCircle,
  LogOut,
  Search,
  Settings,
  User,
  X,
} from "lucide-react";
import { ZOOM_DISCOVER_CATEGORIES, ZOOM_USER } from "./data";
import { ZoomBrandLockup, ZoomUserAvatar } from "./icons";
import type { ZoomScreen } from "./types";

interface ZoomHeaderProps {
  canGoBack: boolean;
  canGoForward: boolean;
  onGoBack: () => void;
  onGoForward: () => void;
  onNavigateScreen: (screen: ZoomScreen) => void;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
  onShowToast: (msg: string) => void;
}

export function ZoomHeader({
  canGoBack,
  canGoForward,
  onGoBack,
  onGoForward,
  onNavigateScreen,
  onOpenSearch,
  onOpenSettings,
  onShowToast,
}: ZoomHeaderProps) {
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [activeDiscoverCat, setActiveDiscoverCat] = useState("workplace");
  const [historyOpen, setHistoryOpen] = useState(false);
  const [activityOpen, setActivityOpen] = useState(false);
  const [activityTab, setActivityTab] = useState<"Focus" | "Other">("Focus");
  const [profileOpen, setProfileOpen] = useState(false);
  const [availability, setAvailability] = useState<"Available" | "Away" | "Do Not Disturb">("Available");

  const closeAll = () => {
    setDiscoverOpen(false);
    setHistoryOpen(false);
    setActivityOpen(false);
    setProfileOpen(false);
  };

  const currentDiscover =
    ZOOM_DISCOVER_CATEGORIES.find((c) => c.id === activeDiscoverCat) ??
    ZOOM_DISCOVER_CATEGORIES[0];

  return (
    <header className="h-[64px] shrink-0 bg-[#ffffff] border-b border-[#dfe3e8] px-4 flex items-center justify-between gap-4 relative z-40 select-none">
      {/* Left: Logo + Discover products + Pricing */}
      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => {
            closeAll();
            onNavigateScreen("home");
          }}
          className="cursor-pointer"
        >
          <ZoomBrandLockup />
        </button>

        <nav className="hidden lg:flex items-center gap-5 text-[14px] text-[#555b62]">
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                const next = !discoverOpen;
                closeAll();
                setDiscoverOpen(next);
              }}
              className="flex items-center gap-1 hover:text-[#222325] cursor-pointer py-1"
            >
              <span>Discover products</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {discoverOpen && (
              <div className="fixed left-4 top-[68px] w-[780px] max-w-[94vw] rounded-[16px] bg-white border border-[#dfe3e8] shadow-2xl overflow-hidden flex z-50">
                {/* Category Tabs */}
                <div className="w-[215px] bg-[#fcfdfd] border-r border-[#dfe3e8] p-3 flex flex-col justify-between">
                  <div className="space-y-1">
                    {ZOOM_DISCOVER_CATEGORIES.map((cat) => {
                      const active = cat.id === activeDiscoverCat;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onMouseEnter={() => setActiveDiscoverCat(cat.id)}
                          onClick={() => setActiveDiscoverCat(cat.id)}
                          className={`w-full px-3 py-2.5 rounded-[10px] text-left text-[13.5px] flex items-center justify-between cursor-pointer ${
                            active
                              ? "bg-[#ecf4fd] text-[#0d6bde] font-medium"
                              : "text-[#222325] hover:bg-[#f1f4f6]"
                          }`}
                        >
                          <span>{cat.label}</span>
                          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-[#dfe3e8] space-y-2 text-[12px] text-[#555b62]">
                    <button
                      type="button"
                      onClick={() => {
                        setDiscoverOpen(false);
                        onShowToast("Opening Zoom Desktop Client Download Center");
                      }}
                      className="w-full px-2 py-1.5 rounded hover:bg-[#f1f4f6] flex items-center gap-2 text-left cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#0d6bde]" />
                      <div>
                        <p className="text-[11px] text-[#686f79]">Install on desktop</p>
                        <p className="font-medium text-[#222325]">Download center</p>
                      </div>
                    </button>
                    <p className="px-2 text-[11.5px] text-[#686f79]">
                      Get in touch · <strong className="text-[#222325]">+1.888.799.9666</strong>
                    </p>
                  </div>
                </div>

                {/* Right Products + Promo Card */}
                <div className="flex-1 p-5 flex gap-5">
                  <div className="flex-1">
                    <h3 className="text-[16px] font-semibold text-[#222325]">
                      {currentDiscover.headline}
                    </h3>
                    <p className="text-[12.5px] text-[#686f79] mt-0.5 mb-4">
                      {currentDiscover.subcopy}{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setDiscoverOpen(false);
                          onNavigateScreen("upgrade");
                        }}
                        className="text-[#0b5cff] hover:underline cursor-pointer"
                      >
                        Learn more
                      </button>
                    </p>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px] font-medium text-[#222325]">
                      {currentDiscover.items.map((item) => (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => {
                            setDiscoverOpen(false);
                            onNavigateScreen(item.targetScreen);
                          }}
                          className="text-left px-2 py-1 rounded-[6px] hover:bg-[#f1f4f6] hover:text-[#0d6bde] transition-colors cursor-pointer"
                        >
                          {item.title}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right Promo Tile matching Discover products screenshot */}
                  <div className="w-[215px] shrink-0 hidden sm:flex flex-col">
                    <div className="rounded-[12px] overflow-hidden border border-[#dfe3e8] bg-[#f7f9fa] mb-2.5">
                      <img
                        src="/sites/zoom/my-notes-banner.png"
                        alt="My Notes, your AI note taker"
                        className="w-full h-32 object-cover"
                      />
                    </div>
                    <p className="text-[13.5px] font-semibold text-[#222325] flex items-center gap-1.5">
                      <span>My Notes, your AI note taker</span>
                      <span className="px-1.5 py-0.5 rounded bg-[#ecf4fd] text-[#0b5cff] text-[10px]">
                        NEW
                      </span>
                    </p>
                    <p className="text-[12px] text-[#686f79] mt-1">
                      Automatically captures, summarizes, and extracts action items from any meeting.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDiscoverOpen(false);
                        onNavigateScreen("mynotes");
                      }}
                      className="mt-2 text-left text-[12px] text-[#0b5cff] hover:underline font-medium cursor-pointer"
                    >
                      Learn more
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              closeAll();
              onNavigateScreen("upgrade");
            }}
            className="hover:text-[#222325] cursor-pointer py-1"
          >
            Pricing
          </button>
        </nav>
      </div>

      {/* Center: < > History + Search (Ctrl+K) */}
      <div className="flex items-center gap-2 flex-1 max-w-[340px] justify-center relative">
        <button
          type="button"
          onClick={onGoBack}
          disabled={!canGoBack}
          title="Back (Ctrl+[)"
          className="hidden sm:flex w-7 h-7 rounded-full items-center justify-center text-[#555b62] hover:bg-[#f1f4f6] disabled:opacity-35 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onGoForward}
          disabled={!canGoForward}
          title="Forward (Ctrl+])"
          className="hidden sm:flex w-7 h-7 rounded-full items-center justify-center text-[#555b62] hover:bg-[#f1f4f6] disabled:opacity-35 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
        <div className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => {
              const next = !historyOpen;
              closeAll();
              setHistoryOpen(next);
            }}
            title="History"
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#555b62] hover:bg-[#f1f4f6] cursor-pointer"
          >
            <Clock className="w-4 h-4" />
          </button>
          {historyOpen && (
            <div className="absolute left-0 top-9 w-64 rounded-[12px] bg-white border border-[#dfe3e8] shadow-xl p-4 text-center z-50">
              <p className="text-[13px] font-semibold text-[#222325]">No results</p>
              <p className="text-[12px] text-[#686f79] mt-0.5">
                No session history yet
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            closeAll();
            onOpenSearch();
          }}
          className="flex-1 h-8 rounded-[10px] bg-[#f1f4f6] hover:bg-[#e6eaee] px-3 flex items-center justify-center gap-2 text-[13px] text-[#555b62] transition-colors cursor-pointer"
        >
          <Search className="w-3.5 h-3.5 text-[#686f79]" />
          <span className="truncate">Search (Ctrl+K)</span>
        </button>
      </div>

      {/* Right: Admin Center + Download + Upgrade + Activity Bell + Profile */}
      <div className="flex items-center gap-2.5 relative">
        <button
          type="button"
          onClick={() => onShowToast("Admin Center requires Zoom account admin role")}
          className="hidden xl:inline-flex text-[13px] text-[#555b62] hover:text-[#222325] px-2 py-1 rounded hover:bg-[#f1f4f6] cursor-pointer"
        >
          Admin Center
        </button>

        <button
          type="button"
          onClick={() => onShowToast("Downloading Zoom Workplace Installer (v7.2.10)...")}
          className="hidden sm:inline-flex h-8 px-3.5 rounded-[12px] bg-[#ecf4fd] hover:bg-[#dcebfa] text-[#0d6bde] text-[13.5px] font-medium items-center cursor-pointer"
        >
          Download
        </button>

        <button
          type="button"
          onClick={() => {
            closeAll();
            onNavigateScreen("upgrade");
          }}
          className="h-8 px-3.5 rounded-[12px] bg-[#0d6bde] hover:bg-[#0c60c8] text-white text-[13.5px] font-medium flex items-center transition-colors cursor-pointer"
        >
          Upgrade
        </button>

        {/* Activity Center Bell */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              const next = !activityOpen;
              closeAll();
              setActivityOpen(next);
            }}
            aria-label="Activity Center"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#555b62] hover:bg-[#f1f4f6] cursor-pointer"
          >
            <Bell className="w-[18px] h-[18px]" />
          </button>

          {activityOpen && (
            <div className="absolute right-0 top-10 w-[330px] rounded-[14px] bg-white border border-[#dfe3e8] shadow-2xl overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-[#dfe3e8] flex items-center justify-between">
                <h3 className="text-[14px] font-semibold text-[#222325]">
                  Activity Center
                </h3>
                <button
                  type="button"
                  onClick={() => setActivityOpen(false)}
                  className="p-1 rounded hover:bg-[#f1f4f6] text-[#686f79] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="px-4 pt-2 flex gap-4 border-b border-[#dfe3e8] text-[13px]">
                {(["Focus", "Other"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActivityTab(tab)}
                    className={`pb-2 border-b-2 font-medium cursor-pointer ${
                      activityTab === tab
                        ? "border-[#0d6bde] text-[#0d6bde]"
                        : "border-transparent text-[#686f79]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="p-8 text-center">
                <p className="text-[13.5px] font-semibold text-[#222325]">
                  You&apos;ve cleared your suggestions
                </p>
                <p className="text-[12px] text-[#686f79] mt-1">
                  Check &quot;Other&quot; for team updates and calendar alerts.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              const next = !profileOpen;
              closeAll();
              setProfileOpen(next);
            }}
            aria-label="Profile options"
            className="cursor-pointer rounded-full hover:ring-2 hover:ring-[#dfe3e8]"
          >
            <ZoomUserAvatar size="sm" showStatusDot />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-10 w-[280px] rounded-[14px] bg-white border border-[#dfe3e8] shadow-2xl p-3 text-[13px] text-[#222325] z-50">
              <div className="flex items-center gap-3 pb-3 border-b border-[#dfe3e8]">
                <ZoomUserAvatar size="md" showStatusDot />
                <div className="min-w-0">
                  <p className="font-semibold truncate">{ZOOM_USER.name}</p>
                  <p className="text-[12px] text-[#686f79] truncate">
                    {ZOOM_USER.email}
                  </p>
                </div>
              </div>

              <div className="py-2 space-y-0.5">
                <button
                  type="button"
                  onClick={() =>
                    setAvailability((prev) =>
                      prev === "Available" ? "Away" : "Available"
                    )
                  }
                  className="w-full px-2.5 py-2 rounded-[8px] hover:bg-[#f1f4f6] flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        availability === "Available" ? "bg-[#247f40]" : "bg-[#b36200]"
                      }`}
                    />
                    <span>{availability}</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#686f79]" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenSettings();
                  }}
                  className="w-full px-2.5 py-2 rounded-[8px] hover:bg-[#f1f4f6] flex items-center gap-2 cursor-pointer"
                >
                  <User className="w-4 h-4 text-[#555b62]" /> Profile
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenSettings();
                  }}
                  className="w-full px-2.5 py-2 rounded-[8px] hover:bg-[#f1f4f6] flex items-center gap-2 cursor-pointer"
                >
                  <Settings className="w-4 h-4 text-[#555b62]" /> Settings
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onNavigateScreen("upgrade");
                  }}
                  className="w-full px-2.5 py-2 rounded-[8px] hover:bg-[#f1f4f6] flex items-center justify-between cursor-pointer"
                >
                  <span>Plans and billing</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#686f79]" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onShowToast("Zoom Support & Learning Center");
                  }}
                  className="w-full px-2.5 py-2 rounded-[8px] hover:bg-[#f1f4f6] flex items-center gap-2 cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4 text-[#555b62]" /> Help
                </button>
              </div>

              {/* Get More From Zoom CTA card inside Profile menu */}
              <div className="my-2 p-3 rounded-[10px] bg-[#ecf4fd] border border-[#0d6bde]/20">
                <p className="font-semibold text-[12.5px] text-[#222325]">
                  Get more from Zoom
                </p>
                <p className="text-[11.5px] text-[#555b62] mt-0.5">
                  Unlock 30-hour meetings & AI Companion Pro.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onNavigateScreen("upgrade");
                  }}
                  className="mt-2 h-7 px-3 rounded-[6px] bg-[#0d6bde] hover:bg-[#0c60c8] text-white text-[12px] font-medium cursor-pointer"
                >
                  Upgrade now
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  onShowToast("Signed out preview (Demo mode)");
                }}
                className="w-full px-2.5 py-2 rounded-[8px] hover:bg-[#f1f4f6] flex items-center gap-2 text-[#da1639] cursor-pointer"
              >
                <LogOut className="w-4 h-4" /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
