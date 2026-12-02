"use client";

import React, { useEffect, useState } from "react";
import {
  CalendarView,
  ChatView,
  ContactsView,
  PmiSettingsView,
} from "./ChatCalendarContactsView";
import { HomeView } from "./HomeView";
import { MeetingRoomView } from "./MeetingRoomView";
import {
  CheckoutCartModal,
  JoinMeetingModal,
  PreJoinPromptModal,
  SearchModal,
  UpgradePricingModal,
  WorkspaceSettingsModal,
} from "./MonetizationModals";
import { MoreAppsSuite } from "./MoreAppsSuite";
import { ZoomHeader } from "./ZoomHeader";
import { ZoomRail } from "./ZoomRail";
import type { ZoomNavId, ZoomScreen } from "./types";

interface ZoomAppProps {
  initialScreen?: ZoomScreen;
}

function resolveNav(screen: ZoomScreen): ZoomNavId {
  if (screen === "chat") return "chat";
  if (screen === "calendar" || screen === "schedule") return "calendar";
  if (screen === "contacts") return "contacts";
  if (
    screen === "hub" ||
    screen === "recordings" ||
    screen === "summaries" ||
    screen === "scheduler" ||
    screen === "canvas" ||
    screen === "whiteboard" ||
    screen === "clips" ||
    screen === "tasks" ||
    screen === "mynotes"
  ) {
    return "more";
  }
  return "home";
}

export function ZoomApp({ initialScreen = "home" }: ZoomAppProps) {
  const [history, setHistory] = useState<ZoomScreen[]>([initialScreen]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const screen = history[historyIndex] ?? "home";

  const [joinOpen, setJoinOpen] = useState(initialScreen === "join");
  const [prejoinOpen, setPrejoinOpen] = useState(initialScreen === "prejoin");
  const [upgradeOpen, setUpgradeOpen] = useState(initialScreen === "upgrade");
  const [checkoutOpen, setCheckoutOpen] = useState(initialScreen === "checkout");
  const [checkoutPlan, setCheckoutPlan] = useState<"Pro" | "Business">("Pro");
  const [searchOpen, setSearchOpen] = useState(initialScreen === "search");
  const [settingsOpen, setSettingsOpen] = useState(initialScreen === "settings");
  const [alwaysJoinBrowser, setAlwaysJoinBrowser] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => setToastMsg(msg);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  const navigateScreen = (next: ZoomScreen) => {
    if (next === "join") {
      setJoinOpen(true);
      return;
    }
    if (next === "prejoin") {
      setPrejoinOpen(true);
      return;
    }
    if (next === "upgrade") {
      setUpgradeOpen(true);
      return;
    }
    if (next === "checkout") {
      setCheckoutPlan("Pro");
      setCheckoutOpen(true);
      return;
    }
    if (next === "settings") {
      setSettingsOpen(true);
      return;
    }
    if (next === "search") {
      setSearchOpen(true);
      return;
    }

    setHistory((prev) => [...prev.slice(0, historyIndex + 1), next]);
    setHistoryIndex((idx) => idx + 1);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((p) => !p);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleStartNewMeeting = () => {
    if (alwaysJoinBrowser) {
      navigateScreen("room");
    } else {
      setPrejoinOpen(true);
    }
  };

  const isRoomActive = screen.startsWith("room");

  return (
    <div className="zm-root h-screen w-full overflow-hidden flex flex-col relative">
      {isRoomActive ? (
        <MeetingRoomView
          key={screen}
          initialScreen={screen}
          onEndMeeting={() => navigateScreen("home")}
          onShowToast={showToast}
        />
      ) : (
        <>
          <ZoomHeader
            canGoBack={historyIndex > 0}
            canGoForward={historyIndex < history.length - 1}
            onGoBack={() => setHistoryIndex((i) => Math.max(0, i - 1))}
            onGoForward={() =>
              setHistoryIndex((i) => Math.min(history.length - 1, i + 1))
            }
            onNavigateScreen={navigateScreen}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenSettings={() => setSettingsOpen(true)}
            onShowToast={showToast}
          />

          <div className="flex-1 min-h-0 flex flex-col md:flex-row">
            <ZoomRail
              activeNav={resolveNav(screen)}
              onSelectScreen={navigateScreen}
              onOpenSettings={() => setSettingsOpen(true)}
            />

            <main className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden">
              {(screen === "home" ||
                screen === "join" ||
                screen === "prejoin" ||
                screen === "upgrade" ||
                screen === "checkout" ||
                screen === "settings" ||
                screen === "search") && (
                <HomeView
                  onStartNewMeeting={handleStartNewMeeting}
                  onOpenJoinModal={() => setJoinOpen(true)}
                  onOpenSchedule={() => navigateScreen("schedule")}
                  onNavigateScreen={navigateScreen}
                  onShowToast={showToast}
                />
              )}

              {screen === "chat" && (
                <ChatView
                  onNavigateScreen={navigateScreen}
                  onShowToast={showToast}
                />
              )}

              {(screen === "calendar" || screen === "schedule") && (
                <CalendarView
                  key={screen}
                  initialComposerOpen={screen === "schedule"}
                  onNavigateScreen={navigateScreen}
                  onShowToast={showToast}
                />
              )}

              {screen === "contacts" && (
                <ContactsView
                  onNavigateScreen={navigateScreen}
                  onShowToast={showToast}
                />
              )}

              {screen === "pmi-settings" && (
                <PmiSettingsView
                  onBack={() => navigateScreen("home")}
                  onShowToast={showToast}
                />
              )}

              {(screen === "hub" ||
                screen === "recordings" ||
                screen === "summaries" ||
                screen === "scheduler" ||
                screen === "canvas" ||
                screen === "whiteboard" ||
                screen === "clips" ||
                screen === "tasks" ||
                screen === "mynotes") && (
                <MoreAppsSuite
                  screen={screen}
                  onNavigateScreen={navigateScreen}
                  onShowToast={showToast}
                />
              )}
            </main>
          </div>
        </>
      )}

      {/* Interactive CTA Modals */}
      <JoinMeetingModal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        onJoin={(id) => {
          setJoinOpen(false);
          showToast(`Joining meeting ${id} in browser...`);
          navigateScreen("room");
        }}
      />

      <PreJoinPromptModal
        open={prejoinOpen}
        onClose={() => setPrejoinOpen(false)}
        onJoinInBrowser={() => {
          setPrejoinOpen(false);
          navigateScreen("room");
        }}
        onJoinInApp={() => {
          setPrejoinOpen(false);
          showToast("Opening Zoom Workplace desktop app (or click Join in browser)");
        }}
      />

      <UpgradePricingModal
        open={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        onSelectPlan={(plan) => {
          setUpgradeOpen(false);
          setCheckoutPlan(plan);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutCartModal
        open={checkoutOpen}
        planName={checkoutPlan}
        onClose={() => setCheckoutOpen(false)}
        onComplete={(msg) => {
          setCheckoutOpen(false);
          showToast(msg);
        }}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTarget={navigateScreen}
      />

      <WorkspaceSettingsModal
        open={settingsOpen}
        alwaysJoinBrowser={alwaysJoinBrowser}
        onToggleAlwaysJoinBrowser={() => setAlwaysJoinBrowser((p) => !p)}
        onClose={() => setSettingsOpen(false)}
        onUpgrade={() => setUpgradeOpen(true)}
      />

      {toastMsg && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-[10px] bg-[#222325] text-white text-[13px] shadow-xl pointer-events-none">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
