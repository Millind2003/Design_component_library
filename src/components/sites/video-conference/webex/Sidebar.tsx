"use client";

import type { WebexNavId, WebexNavItem, WebexScreenId } from "./types";
import {
  CallsIcon,
  ChevronIcon,
  DownloadCircleIcon,
  ExternalArrowIcon,
  HelpCircleIcon,
  InvitePeopleIcon,
  MeetingsIcon,
  MessagingIcon,
  SettingsGearIcon,
  TeamsIcon,
  UpgradeRocketIcon,
  WhiteboardsIcon,
} from "./icons";

interface SidebarProps {
  activeScreen: WebexScreenId;
  collapsed: boolean;
  primaryItems: WebexNavItem[];
  secondaryItems: WebexNavItem[];
  utilityItems: WebexNavItem[];
  footerItems: WebexNavItem[];
  onSelectScreen: (screen: WebexScreenId) => void;
  onActionNotice: (label: string) => void;
  onToggleCollapse: () => void;
}

function NavItemIcon({
  id,
  active,
  accent,
}: {
  id: WebexNavId;
  active: boolean;
  accent?: "mint" | "purple";
}) {
  const accentCls =
    accent === "mint"
      ? "text-[var(--wx-accent-mint)]"
      : accent === "purple"
        ? "text-[var(--wx-accent-purple)]"
        : "";
  const cls = `h-5 w-5 shrink-0 ${accentCls}`;

  switch (id) {
    case "messaging":
      return <MessagingIcon className={cls} />;
    case "meetings":
      return <MeetingsIcon active={active} className={cls} />;
    case "calls":
      return <CallsIcon className={cls} />;
    case "whiteboards":
      return <WhiteboardsIcon className={cls} />;
    case "teams":
      return <TeamsIcon className={cls} />;
    case "download":
      return <DownloadCircleIcon className={cls} />;
    case "upgrade":
      return <UpgradeRocketIcon className={cls} />;
    case "invite":
      return <InvitePeopleIcon className={cls} />;
    case "settings":
      return <SettingsGearIcon className={cls} />;
    case "help":
      return <HelpCircleIcon className={cls} />;
  }
}

export function Sidebar({
  activeScreen,
  collapsed,
  primaryItems,
  secondaryItems,
  utilityItems,
  footerItems,
  onSelectScreen,
  onActionNotice,
  onToggleCollapse,
}: SidebarProps) {
  const isItemActive = (item: WebexNavItem) => {
    if (!item.screen) return false;
    if (item.screen === "meetings" && activeScreen === "schedule") return true;
    return item.screen === activeScreen;
  };

  const renderItem = (item: WebexNavItem) => {
    const active = isItemActive(item);
    return (
      <button
        key={item.id}
        type="button"
        title={collapsed ? item.label : undefined}
        aria-current={active ? "page" : undefined}
        onClick={() => {
          if (item.screen) {
            onSelectScreen(item.screen);
          } else {
            onActionNotice(`${item.label}${item.external ? " (opens external Webex page)" : ""}`);
          }
        }}
        className={`group flex h-10 items-center rounded-[20px] text-sm font-medium transition-colors ${
          collapsed ? "mx-auto w-10 justify-center px-0" : "mx-4 w-[200px] gap-2.5 px-2.5"
        } ${
          active
            ? "bg-[var(--wx-nav-active)] text-[var(--wx-text-primary)]"
            : "bg-transparent text-[var(--wx-text-primary)] hover:bg-[var(--wx-btn-ghost-hover)]"
        }`}
      >
        <NavItemIcon id={item.id} active={active} accent={item.accent} />
        {!collapsed && (
          <span className="flex flex-1 items-center justify-between truncate text-left leading-5">
            <span className="truncate">{item.label}</span>
            {item.external && (
              <ExternalArrowIcon className="h-3.5 w-3.5 shrink-0 text-[var(--wx-text-secondary)] opacity-0 transition-opacity group-hover:opacity-100" />
            )}
          </span>
        )}
      </button>
    );
  };

  return (
    <aside
      aria-label="Webex Sidebar"
      className={`group/nav relative z-20 hidden shrink-0 flex-col bg-[var(--wx-bg-shell)] py-3 transition-[width] duration-200 md:flex ${
        collapsed ? "w-[72px]" : "w-[232px]"
      }`}
    >
      <div className="wx-scroll flex flex-1 flex-col justify-between overflow-y-auto overflow-x-hidden">
        <div className="flex flex-col gap-1">
          {primaryItems.map(renderItem)}
          <div className="mx-4 my-2.5 h-px bg-[#ffffff1a]" />
          {secondaryItems.map(renderItem)}
        </div>

        <div className="mt-6 flex flex-col gap-1">
          {utilityItems.map(renderItem)}
          <div className="mx-4 my-2.5 h-px bg-[#ffffff1a]" />
          {footerItems.map(renderItem)}
        </div>
      </div>

      {/* Edge-hover Collapse Grabber (24x40px) */}
      <button
        type="button"
        onClick={onToggleCollapse}
        aria-label={collapsed ? "Expand Side Navigation" : "Collapse Side Navigation"}
        title={collapsed ? "Expand Side Navigation" : "Collapse Side Navigation"}
        className="absolute -right-6 top-1/2 z-30 flex h-10 w-6 -translate-y-1/2 items-center justify-center rounded-r-lg border border-l-0 border-[#ffffff33] bg-[var(--wx-bg-canvas)] text-[var(--wx-text-secondary)] opacity-0 transition-opacity hover:text-[var(--wx-text-primary)] group-hover/nav:opacity-100 focus-visible:opacity-100"
      >
        <ChevronIcon direction={collapsed ? "right" : "left"} className="h-3.5 w-3.5" />
      </button>
    </aside>
  );
}
