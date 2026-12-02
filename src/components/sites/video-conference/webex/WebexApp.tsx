"use client";

import { useCallback, useEffect, useState } from "react";
import type { WebexBannerVariant, WebexScreenId, WebexSuiteData } from "./types";
import { webexData } from "./data";
import { TopHeader } from "./TopHeader";
import { StatusBanner } from "./StatusBanner";
import { Sidebar } from "./Sidebar";
import { MeetingsView } from "./MeetingsView";
import { JoinModal } from "./JoinModal";
import { ScheduleView } from "./ScheduleView";
import { MessagingView } from "./MessagingView";
import { CallsView } from "./CallsView";
import { TeamsView } from "./TeamsView";
import { SettingsView } from "./SettingsView";
import { SearchView } from "./SearchView";
import { AiSidecar } from "./AiSidecar";
import { CallsIcon, MeetingsIcon, MessagingIcon, SettingsGearIcon, TeamsIcon } from "./icons";

interface WebexAppProps {
  data?: WebexSuiteData;
  initialScreen?: WebexScreenId;
  initialMeetingsCollapsed?: boolean;
  initialJoinOpen?: boolean;
  initialAiOpen?: boolean;
  initialBanner?: WebexBannerVariant;
}

export function WebexApp({
  data = webexData,
  initialScreen = "meetings",
  initialMeetingsCollapsed = false,
  initialJoinOpen = false,
  initialAiOpen = false,
  initialBanner = "none",
}: WebexAppProps) {
  const [screen, setScreen] = useState<WebexScreenId>(initialScreen);
  const [previousScreen, setPreviousScreen] = useState<WebexScreenId>("meetings");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [meetingsCollapsed, setMeetingsCollapsed] = useState(initialMeetingsCollapsed);
  const [joinOpen, setJoinOpen] = useState(initialJoinOpen);
  const [activityOpen, setActivityOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(initialAiOpen);
  const [banner, setBanner] = useState<WebexBannerVariant>(initialBanner);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const navigateTo = useCallback(
    (next: WebexScreenId) => {
      if (screen !== "settings" && screen !== "search") {
        setPreviousScreen(screen);
      }
      setScreen(next);
    },
    [screen]
  );

  const handleSelectActivity = (id: string) => {
    setActivityOpen(false);
    if (id === "dm" || id === "space") {
      navigateTo("messaging");
    } else if (id === "schedule") {
      navigateTo("schedule");
    } else if (id === "start") {
      showToast("Starting Personal Room meeting...");
    } else if (id === "invite") {
      showToast("Copied invite link to clipboard");
    }
  };

  if (screen === "settings") {
    return (
      <div className="wx-root h-screen w-full overflow-hidden">
        <SettingsView
          data={data.settings}
          onBack={() => setScreen(previousScreen)}
          onSaved={() => showToast("Settings saved")}
        />
        {toast && (
          <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-[var(--wx-border-subtle)] bg-[var(--wx-bg-tertiary)] px-4 py-2 text-xs font-medium text-[var(--wx-text-primary)] shadow-[var(--wx-elevation-2)]">
            {toast}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="wx-root flex h-screen w-full flex-col overflow-hidden bg-[var(--wx-bg-shell)]">
      <TopHeader
        userName={data.user.name}
        userInitial={data.user.initials[0]}
        userEmail={data.user.email}
        searchActive={screen === "search"}
        searchQuery={searchQuery}
        activityOpen={activityOpen}
        profileOpen={profileOpen}
        aiOpen={aiOpen}
        activityActions={data.activityMenu}
        onOpenSearch={() => navigateTo("search")}
        onCloseSearch={() => {
          setSearchQuery("");
          setScreen(previousScreen);
        }}
        onSearchQueryChange={setSearchQuery}
        onToggleActivity={() => setActivityOpen((o) => !o)}
        onCloseActivity={() => setActivityOpen(false)}
        onSelectActivity={handleSelectActivity}
        onToggleProfile={() => setProfileOpen((o) => !o)}
        onCloseProfile={() => setProfileOpen(false)}
        onToggleAi={() => setAiOpen((o) => !o)}
        onOpenSettings={() => navigateTo("settings")}
      />

      <StatusBanner
        variant={banner}
        infoText={data.banner.infoText}
        warningText={data.banner.warningText}
        onDismiss={() => setBanner("none")}
        onRetry={() => setBanner("info")}
      />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <Sidebar
          activeScreen={screen}
          collapsed={sidebarCollapsed}
          primaryItems={data.nav.primary}
          secondaryItems={data.nav.secondary}
          utilityItems={data.nav.utility}
          footerItems={data.nav.footer}
          onSelectScreen={navigateTo}
          onActionNotice={showToast}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        />

        <main
          id="main-content"
          className="min-w-0 flex-1 overflow-hidden rounded-tl-2xl bg-[linear-gradient(180deg,#1a1a1a,#0f0f0f)]"
        >
          {screen === "meetings" && (
            <MeetingsView
              title={data.meetings.title}
              pmrUrl={data.user.pmrUrl}
              onboardingTitle={data.meetings.onboardingTitle}
              onboardingCards={data.meetings.onboardingCards}
              collapsed={meetingsCollapsed}
              onToggleCollapse={() => setMeetingsCollapsed((c) => !c)}
              onStartMeeting={() => showToast("Launching Personal Room preview...")}
              onOpenJoinModal={() => setJoinOpen(true)}
              onOpenSchedule={() => navigateTo("schedule")}
              onOpenSettings={() => navigateTo("settings")}
              onCardAction={(cardId) =>
                showToast(
                  cardId === "mic-cam"
                    ? "Opening mic & camera test meeting..."
                    : "Download Webex Desktop app"
                )
              }
            />
          )}

          {screen === "schedule" && (
            <ScheduleView
              data={data.schedule}
              onBack={() => navigateTo("meetings")}
              onScheduleSubmit={(topic) => {
                showToast(`Scheduled "${topic}"`);
                navigateTo("meetings");
              }}
            />
          )}

          {screen === "messaging" && (
            <MessagingView
              data={data.messaging}
              onStartMeet={() => showToast("Starting instant space meeting...")}
            />
          )}

          {screen === "calls" && (
            <CallsView
              data={data.calls}
              onStartCall={(target) => showToast(`Calling ${target}...`)}
            />
          )}

          {screen === "teams" && (
            <TeamsView
              data={data.teams}
              onCreateTeam={() => showToast("Create a team modal")}
            />
          )}

          {screen === "search" && (
            <SearchView
              query={searchQuery}
              data={data.search}
              assets={data.assets}
              userName={data.user.name}
              spaceNames={data.messaging.spaces.map((s) => s.name)}
            />
          )}
        </main>

        <AiSidecar
          open={aiOpen}
          title={data.aiAssistant.title}
          greeting={data.aiAssistant.greeting}
          prompts={data.aiAssistant.prompts}
          disclaimer={data.aiAssistant.disclaimer}
          placeholder={data.aiAssistant.placeholder}
          onClose={() => setAiOpen(false)}
        />
      </div>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Mobile Webex navigation"
        className="flex items-center justify-around border-t border-[#ffffff1a] bg-[var(--wx-bg-shell)] py-1.5 md:hidden"
      >
        {(
          [
            { id: "messaging", label: "Messaging", Icon: MessagingIcon },
            { id: "meetings", label: "Meetings", Icon: MeetingsIcon },
            { id: "calls", label: "Calls", Icon: CallsIcon },
            { id: "teams", label: "Teams", Icon: TeamsIcon },
            { id: "settings", label: "Settings", Icon: SettingsGearIcon },
          ] as const
        ).map(({ id, label, Icon }) => {
          const active = screen === id || (id === "meetings" && screen === "schedule");
          return (
            <button
              key={id}
              type="button"
              onClick={() => navigateTo(id)}
              className={`flex flex-col items-center gap-0.5 rounded-lg px-2.5 py-1 text-[11px] ${
                active
                  ? "text-[var(--wx-text-primary)]"
                  : "text-[var(--wx-text-secondary)]"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      <JoinModal
        open={joinOpen}
        title={data.joinModal.title}
        subtitle={data.joinModal.subtitle}
        label={data.joinModal.label}
        emptyText={data.joinModal.emptyText}
        suggestedRooms={data.joinModal.suggestedRooms}
        onClose={() => setJoinOpen(false)}
        onJoinRoom={(target) => {
          setJoinOpen(false);
          showToast(`Joining ${target}...`);
        }}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-16 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-[var(--wx-border-subtle)] bg-[var(--wx-bg-tertiary)] px-4 py-2 text-xs font-medium text-[var(--wx-text-primary)] shadow-[var(--wx-elevation-2)] md:bottom-5"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
