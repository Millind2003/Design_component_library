"use client";

import React, { useEffect, useState } from "react";
import { CalendarView } from "./CalendarView";
import { ContactsView } from "./ContactsView";
import { DocsView } from "./DocsView";
import { GlobalSearchModal } from "./GlobalSearchModal";
import { LarkRail } from "./LarkRail";
import { MeetingRoomView } from "./MeetingRoomView";
import { MeetingsLandingView } from "./MeetingsLandingView";
import { MessengerView } from "./MessengerView";
import { NotificationBanner } from "./NotificationBanner";
import { TasksView } from "./TasksView";
import type { LarkNavId, LarkScreen } from "./types";

interface LarkAppProps {
  initialScreen?: LarkScreen;
}

function resolveNavForScreen(screen: LarkScreen): LarkNavId {
  if (screen === "calendar") return "calendar";
  if (screen === "docs" || screen === "drive" || screen === "templates") return "docs";
  if (screen === "contacts") return "contacts";
  if (screen === "tasks") return "tasks";
  if (
    screen === "meetings" ||
    screen === "prejoin" ||
    screen.startsWith("room")
  ) {
    return "meetings";
  }
  return "messenger";
}

export function LarkApp({ initialScreen = "messenger-chat" }: LarkAppProps) {
  const [screen, setScreen] = useState<LarkScreen>(initialScreen);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(initialScreen === "search");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const activeNav = resolveNavForScreen(screen);

  const isStandaloneVc = screen === "prejoin" || screen.startsWith("room");

  return (
    <div className="lk-root h-screen w-full overflow-hidden flex flex-col bg-[#465069] relative">
      {isStandaloneVc ? (
        screen === "prejoin" ? (
          <MeetingsLandingView
            mode="prejoin"
            onNavigateScreen={setScreen}
            onShowToast={showToast}
          />
        ) : (
          <MeetingRoomView
            key={screen}
            screen={screen}
            onExitRoom={() => setScreen("meetings")}
            onShowToast={showToast}
          />
        )
      ) : (
        <>
          <NotificationBanner
            visible={bannerVisible}
            enabled={notificationsEnabled}
            onEnable={() => {
              setNotificationsEnabled(true);
              showToast("Desktop notifications enabled");
            }}
            onDismiss={() => setBannerVisible(false)}
          />

          <div className="flex-1 min-h-0 flex flex-col md:flex-row">
            <LarkRail
              activeNav={activeNav}
              onSelectNav={(_, target) => setScreen(target)}
              onOpenSearch={() => setSearchOpen(true)}
              onShowToast={showToast}
            />

            {/* Main Framed Inner Window */}
            <div className="flex-1 min-w-0 min-h-0 md:p-[6px_6px_6px_0]">
              <div className="h-full w-full md:rounded-[10px] overflow-hidden flex flex-col shadow-lg">
                {(screen === "messenger" ||
                  screen === "messenger-chat" ||
                  screen === "edit-filter" ||
                  screen === "chat-settings" ||
                  screen === "search") && (
                  <MessengerView
                    key={screen}
                    screen={screen}
                    onNavigateScreen={setScreen}
                    onShowToast={showToast}
                  />
                )}

                {screen === "meetings" && (
                  <MeetingsLandingView
                    mode="meetings"
                    onNavigateScreen={setScreen}
                    onShowToast={showToast}
                  />
                )}

                {screen === "calendar" && (
                  <CalendarView
                    onNavigateScreen={setScreen}
                    onShowToast={showToast}
                  />
                )}

                {(screen === "docs" ||
                  screen === "drive" ||
                  screen === "templates") && (
                  <DocsView
                    key={screen}
                    screen={screen}
                    onShowToast={showToast}
                  />
                )}

                {screen === "contacts" && (
                  <ContactsView onShowToast={showToast} />
                )}

                {screen === "tasks" && <TasksView onShowToast={showToast} />}
              </div>
            </div>
          </div>
        </>
      )}

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTarget={(target) => setScreen(target)}
      />

      {toastMsg && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-[8px] bg-[#292929] border border-[#434343] text-[#ebebeb] text-[12.5px] shadow-xl pointer-events-none">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
