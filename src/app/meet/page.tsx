import type { Metadata } from "next";
import { MeetApp, type MeetWorkspaceMode } from "@/components/sites/video-conference/meet/MeetApp";
import type {
  MeetRoomPanelId,
  MeetSettingsTabId,
  MeetTabId,
} from "@/components/sites/video-conference/meet/types";
import type { NotesState } from "@/components/sites/video-conference/meet/InPersonNotesView";

export const metadata: Metadata = {
  title: "Google Meet",
  description:
    "Google Meet web workspace clone with Meetings Home, Instant Meeting Room, Post-Call Screen, In-Person Notes with Gemini, Calls History, and 5-tab Settings.",
};

interface MeetPageProps {
  searchParams: Promise<{ screen?: string }>;
}

export default async function MeetPage({ searchParams }: MeetPageProps) {
  const params = await searchParams;
  const s = params.screen;

  let initialMode: MeetWorkspaceMode = "home";
  let initialTab: MeetTabId = "meetings";
  let initialNewMenuOpen = false;
  let initialJoiningOpen = false;
  let initialCalendarOpen = false;
  let initialSupportOpen = false;
  let initialSettingsOpen = false;
  let initialSettingsTab: MeetSettingsTabId = "audio";
  let initialMobileDrawerOpen = false;
  let initialRoomMuted = false;
  let initialRoomPanel: MeetRoomPanelId | null = null;
  let initialNotesState: NotesState = "landing";
  let initialNotesSettingsOpen = false;
  let initialNotesSaveOpen = false;

  if (s === "calls") {
    initialTab = "calls";
  } else if (s === "new-menu") {
    initialNewMenuOpen = true;
  } else if (s === "joining-info") {
    initialJoiningOpen = true;
  } else if (s === "calendar") {
    initialCalendarOpen = true;
  } else if (s === "support") {
    initialSupportOpen = true;
  } else if (s === "mobile-drawer") {
    initialMobileDrawerOpen = true;
  } else if (s === "settings-audio") {
    initialSettingsOpen = true;
    initialSettingsTab = "audio";
  } else if (s === "settings-video") {
    initialSettingsOpen = true;
    initialSettingsTab = "video";
  } else if (s === "settings-history") {
    initialSettingsOpen = true;
    initialSettingsTab = "history";
  } else if (s === "settings-general") {
    initialSettingsOpen = true;
    initialSettingsTab = "general";
  } else if (s === "settings-records") {
    initialSettingsOpen = true;
    initialSettingsTab = "records";
  } else if (s === "room") {
    initialMode = "room";
  } else if (s === "room-muted") {
    initialMode = "room";
    initialRoomMuted = true;
  } else if (s === "room-details") {
    initialMode = "room";
    initialRoomMuted = true;
    initialRoomPanel = "details";
  } else if (s === "room-people") {
    initialMode = "room";
    initialRoomMuted = true;
    initialRoomPanel = "people";
  } else if (s === "room-chat") {
    initialMode = "room";
    initialRoomMuted = true;
    initialRoomPanel = "chat";
  } else if (s === "room-tools") {
    initialMode = "room";
    initialRoomMuted = true;
    initialRoomPanel = "tools";
  } else if (s === "post-call") {
    initialMode = "post-call";
  } else if (s === "notes") {
    initialMode = "notes";
  } else if (s === "notes-active") {
    initialMode = "notes";
    initialNotesState = "active";
  } else if (s === "notes-settings") {
    initialMode = "notes";
    initialNotesSettingsOpen = true;
  } else if (s === "notes-save") {
    initialMode = "notes";
    initialNotesState = "paused";
    initialNotesSaveOpen = true;
  }

  return (
    <MeetApp
      initialMode={initialMode}
      initialTab={initialTab}
      initialNewMenuOpen={initialNewMenuOpen}
      initialJoiningOpen={initialJoiningOpen}
      initialCalendarOpen={initialCalendarOpen}
      initialSupportOpen={initialSupportOpen}
      initialSettingsOpen={initialSettingsOpen}
      initialSettingsTab={initialSettingsTab}
      initialMobileDrawerOpen={initialMobileDrawerOpen}
      initialRoomMuted={initialRoomMuted}
      initialRoomPanel={initialRoomPanel}
      initialNotesState={initialNotesState}
      initialNotesSettingsOpen={initialNotesSettingsOpen}
      initialNotesSaveOpen={initialNotesSaveOpen}
    />
  );
}
