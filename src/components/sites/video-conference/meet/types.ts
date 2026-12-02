export type MeetTabId = "meetings" | "calls";

export type MeetScreenParam =
  | "meetings"
  | "calls"
  | "new-menu"
  | "joining-info"
  | "calendar"
  | "support"
  | "settings-audio"
  | "settings-video"
  | "settings-history"
  | "settings-general"
  | "settings-records"
  | "mobile-drawer"
  | "room"
  | "room-muted"
  | "room-details"
  | "room-people"
  | "room-chat"
  | "room-tools"
  | "post-call"
  | "notes"
  | "notes-active"
  | "notes-settings"
  | "notes-save";

export type MeetRoomPanelId = "details" | "people" | "chat" | "tools" | "host";

export type MeetSettingsTabId =
  | "audio"
  | "video"
  | "history"
  | "general"
  | "records";

export interface MeetDaySlot {
  id: string;
  weekday: string;
  dayNumber: number;
  fullLabel: string;
}

export interface MeetCallHistoryItem {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  direction: "missed" | "outgoing";
  statusLabel: string;
  timeAgo: string;
}

export interface MeetSettingsToggle {
  id: string;
  label: string;
  description: string;
  defaultChecked: boolean;
  linkLabel?: string;
}

export interface MeetSuiteData {
  brandName: string;
  user: {
    name: string;
    initials: string;
    email: string;
  };
  assets: {
    logo: string;
    agendaEmptyLight: string;
    agendaEmptyDark: string;
    promoIcon: string;
    securityShieldBg: string;
    emptyChatDark: string;
    securityShieldPostcall: string;
  };
  header: {
    codePlaceholder: string;
    joinLabel: string;
    newLabel: string;
    notesLabel: string;
  };
  newMenu: {
    id: "later" | "instant" | "calendar";
    label: string;
  }[];
  supportMenu: {
    id: string;
    label: string;
    dividerAfter?: boolean;
  }[];
  joiningInfo: {
    title: string;
    subtitle: string;
    sampleLink: string;
  };
  promo: {
    title: string;
    description: string;
    ctaLabel: string;
  };
  emptyState: {
    title: string;
    subtitle: string;
    ctaLabel: string;
  };
  calls: {
    searchPlaceholder: string;
    historyTitle: string;
    items: MeetCallHistoryItem[];
  };
  settings: {
    title: string;
    tabs: { id: MeetSettingsTabId; label: string }[];
    audio: {
      mics: string[];
      speakers: string[];
    };
    video: {
      cameras: string[];
    };
    history: {
      autodeleteOptions: string[];
    };
    general: {
      toggles: MeetSettingsToggle[];
    };
    records: {
      noteOptions: string[];
    };
  };
  room: {
    code: string;
    timeLabel: string;
    readyTitle: string;
    readySubtitle: string;
    securityNote: string;
    reactions: string[];
    moreOptions: {
      id: string;
      label: string;
      sublabel?: string;
      disabled?: boolean;
      dividerAfter?: boolean;
    }[];
    toolsAvailable: { id: string; title: string; subtitle: string; playable?: boolean }[];
    toolsUnavailable: { id: string; title: string; subtitle: string }[];
  };
  postCall: {
    title: string;
    rejoinLabel: string;
    returnLabel: string;
    feedbackLabel: string;
    safetyTitle: string;
    safetyBody: string;
  };
  notes: {
    headerTitle: string;
    landingHeading: string;
    infoRows: string[];
    activeTitle: string;
    pausedTitle: string;
    pausedSubtitle: string;
    defaultTitle: string;
    saveNotice: string;
  };
}
