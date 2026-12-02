"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  MeetRoomPanelId,
  MeetSettingsTabId,
  MeetSuiteData,
  MeetTabId,
} from "./types";
import { meetData } from "./data";
import { MeetHeader } from "./MeetHeader";
import { MeetRail } from "./MeetRail";
import { MeetingsHome } from "./MeetingsHome";
import { CallsView } from "./CallsView";
import { JoiningInfoModal } from "./JoiningInfoModal";
import { SettingsModal } from "./SettingsModal";
import { MeetingRoomView } from "./MeetingRoomView";
import { PostCallView } from "./PostCallView";
import { InPersonNotesView, type NotesState } from "./InPersonNotesView";

export type MeetWorkspaceMode = "home" | "room" | "post-call" | "notes";

interface MeetAppProps {
  data?: MeetSuiteData;
  initialMode?: MeetWorkspaceMode;
  initialTab?: MeetTabId;
  initialNewMenuOpen?: boolean;
  initialJoiningOpen?: boolean;
  initialCalendarOpen?: boolean;
  initialSupportOpen?: boolean;
  initialSettingsOpen?: boolean;
  initialSettingsTab?: MeetSettingsTabId;
  initialMobileDrawerOpen?: boolean;
  initialRoomMuted?: boolean;
  initialRoomPanel?: MeetRoomPanelId | null;
  initialNotesState?: NotesState;
  initialNotesSettingsOpen?: boolean;
  initialNotesSaveOpen?: boolean;
}

export function MeetApp({
  data = meetData,
  initialMode = "home",
  initialTab = "meetings",
  initialNewMenuOpen = false,
  initialJoiningOpen = false,
  initialCalendarOpen = false,
  initialSupportOpen = false,
  initialSettingsOpen = false,
  initialSettingsTab = "audio",
  initialMobileDrawerOpen = false,
  initialRoomMuted = false,
  initialRoomPanel = null,
  initialNotesState = "landing",
  initialNotesSettingsOpen = false,
  initialNotesSaveOpen = false,
}: MeetAppProps) {
  const [mode, setMode] = useState<MeetWorkspaceMode>(initialMode);
  const [activeTab, setActiveTab] = useState<MeetTabId>(initialTab);
  const [codeValue, setCodeValue] = useState("");
  const [selectedDate, setSelectedDate] = useState(() => new Date(2026, 11, 2));
  const [newMenuOpen, setNewMenuOpen] = useState(initialNewMenuOpen);
  const [emptyNewMenuOpen, setEmptyNewMenuOpen] = useState(false);
  const [joiningOpen, setJoiningOpen] = useState(initialJoiningOpen);
  const [calendarOpen, setCalendarOpen] = useState(initialCalendarOpen);
  const [supportOpen, setSupportOpen] = useState(initialSupportOpen);
  const [settingsOpen, setSettingsOpen] = useState(initialSettingsOpen);
  const [settingsKey, setSettingsKey] = useState(0);
  const [settingsTab, setSettingsTab] = useState<MeetSettingsTabId>(initialSettingsTab);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(initialMobileDrawerOpen);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleSelectNewAction = (id: "later" | "instant" | "calendar") => {
    setNewMenuOpen(false);
    setEmptyNewMenuOpen(false);
    if (id === "later") {
      setJoiningOpen(true);
    } else if (id === "instant") {
      setMode("room");
    } else {
      showToast("Opening Google Calendar scheduler...");
    }
  };

  const handleOpenSettings = () => {
    setSettingsTab("audio");
    setSettingsKey((k) => k + 1);
    setSettingsOpen(true);
  };

  const toastBanner = toast ? (
    <div
      role="status"
      className="fixed bottom-5 left-6 z-50 rounded-lg bg-[#303134] px-4 py-2.5 text-xs font-medium text-white shadow-lg"
    >
      {toast}
    </div>
  ) : null;

  if (mode === "room") {
    return (
      <>
        <MeetingRoomView
          data={data}
          initialMuted={initialRoomMuted}
          initialPanel={initialRoomPanel}
          onLeave={() => setMode("post-call")}
          onOpenSettings={handleOpenSettings}
          onNotice={showToast}
        />
        <SettingsModal
          key={settingsKey}
          open={settingsOpen}
          initialTab={settingsTab}
          data={data.settings}
          onClose={() => setSettingsOpen(false)}
          onNotice={showToast}
        />
        {toastBanner}
      </>
    );
  }

  if (mode === "post-call") {
    return (
      <>
        <PostCallView
          data={data.postCall}
          shieldIconSrc={data.assets.securityShieldPostcall}
          onRejoin={() => setMode("room")}
          onReturnHome={() => setMode("home")}
          onNotice={showToast}
        />
        {toastBanner}
      </>
    );
  }

  if (mode === "notes") {
    return (
      <>
        <InPersonNotesView
          data={data.notes}
          userName={data.user.name}
          initialState={initialNotesState}
          initialSettingsOpen={initialNotesSettingsOpen}
          initialSaveOpen={initialNotesSaveOpen}
          onExit={() => setMode("home")}
          onNotice={showToast}
        />
        {toastBanner}
      </>
    );
  }

  return (
    <div className="gm-root min-h-screen w-full bg-[var(--gm-bg)] text-[var(--gm-ink)]">
      <MeetHeader
        brandName={data.brandName}
        logoSrc={data.assets.logo}
        userInitial={data.user.initials}
        activeTab={activeTab}
        codeValue={codeValue}
        newMenuOpen={newMenuOpen}
        supportOpen={supportOpen}
        newMenuItems={data.newMenu}
        supportItems={data.supportMenu}
        headerCopy={data.header}
        onCodeChange={setCodeValue}
        onJoinCode={() => {
          setCodeValue("");
          setMode("room");
        }}
        onToggleNewMenu={() => setNewMenuOpen((o) => !o)}
        onCloseNewMenu={() => setNewMenuOpen(false)}
        onSelectNewAction={handleSelectNewAction}
        onClickNotes={() => setMode("notes")}
        onToggleSupport={() => setSupportOpen((o) => !o)}
        onCloseSupport={() => setSupportOpen(false)}
        onSelectSupportItem={(label) => {
          setSupportOpen(false);
          showToast(label);
        }}
        onOpenSettings={handleOpenSettings}
        onToggleMobileDrawer={() => setMobileDrawerOpen((o) => !o)}
        onNotice={showToast}
      />

      <MeetRail
        activeTab={activeTab}
        mobileOpen={mobileDrawerOpen}
        onSelectTab={setActiveTab}
        onCloseMobile={() => setMobileDrawerOpen(false)}
      />

      <main
        className={`min-h-screen transition-[padding] md:pl-[104px] md:pt-16 ${
          activeTab === "meetings" ? "pt-[118px]" : "pt-16"
        }`}
      >
        {activeTab === "meetings" ? (
          <MeetingsHome
            data={data}
            selectedDate={selectedDate}
            calendarOpen={calendarOpen}
            emptyNewMenuOpen={emptyNewMenuOpen}
            onSelectDate={setSelectedDate}
            onToggleCalendar={() => setCalendarOpen((o) => !o)}
            onCloseCalendar={() => setCalendarOpen(false)}
            onToggleEmptyNewMenu={() => setEmptyNewMenuOpen((o) => !o)}
            onSelectNewAction={handleSelectNewAction}
            onExplorePlan={() => showToast("Google AI Plus 2 TB plan")}
          />
        ) : (
          <CallsView
            data={data.calls}
            onDial={(target) => showToast(`Calling ${target}...`)}
            onNotice={showToast}
          />
        )}
      </main>

      <JoiningInfoModal
        open={joiningOpen}
        title={data.joiningInfo.title}
        subtitle={data.joiningInfo.subtitle}
        link={data.joiningInfo.sampleLink}
        onClose={() => setJoiningOpen(false)}
      />

      <SettingsModal
        key={settingsKey}
        open={settingsOpen}
        initialTab={settingsTab}
        data={data.settings}
        onClose={() => setSettingsOpen(false)}
        onNotice={showToast}
      />

      {toastBanner}
    </div>
  );
}
