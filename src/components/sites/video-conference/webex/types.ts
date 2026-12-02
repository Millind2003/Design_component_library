export type WebexScreenId =
  | "meetings"
  | "schedule"
  | "messaging"
  | "calls"
  | "teams"
  | "settings"
  | "search";

export type WebexNavId =
  | "messaging"
  | "meetings"
  | "calls"
  | "whiteboards"
  | "teams"
  | "download"
  | "upgrade"
  | "invite"
  | "settings"
  | "help";

export type WebexBannerVariant = "none" | "info" | "warning";

export type WebexSettingsTabId =
  | "general"
  | "notifications"
  | "appearance"
  | "messaging"
  | "meetings"
  | "devices"
  | "accessibility";

export type WebexSpaceFilter = "all" | "direct" | "spaces";
export type WebexSpaceSubTab = "messages" | "people" | "content" | "meetings";
export type WebexCallsTab = "all" | "missed";
export type WebexSearchTab = "people" | "spaces" | "messages" | "files";

export interface WebexNavItem {
  id: WebexNavId;
  label: string;
  screen?: WebexScreenId;
  external?: boolean;
  accent?: "mint" | "purple";
}

export interface WebexOnboardingCardData {
  id: string;
  icon: "camera" | "calendar";
  title: string;
  description: string;
  ctaLabel: string;
  ctaVariant: "join" | "accent";
}

export interface WebexActivityAction {
  id: string;
  label: string;
  icon: "dm" | "space" | "schedule" | "start" | "invite";
}

export interface WebexMessage {
  id: string;
  sender: string;
  initials: string;
  time: string;
  body: string;
}

export interface WebexSpaceItem {
  id: string;
  name: string;
  initials: string;
  type: "direct" | "space";
  favorite: boolean;
  peopleCount: number;
  messages: WebexMessage[];
}

export interface WebexInvitee {
  id: string;
  name: string;
  initials: string;
  role: string;
  email: string;
}

export interface WebexSettingsToggle {
  id: string;
  label: string;
  description: string;
  defaultChecked: boolean;
}

export interface WebexSuiteData {
  user: {
    name: string;
    initials: string;
    email: string;
    pmrUrl: string;
  };
  assets: {
    logo: string;
    catEmpty: string;
    desertEmpty: string;
    spacesEmpty: string;
    peopleTalkingEmpty: string;
  };
  banner: {
    infoText: string;
    warningText: string;
  };
  nav: {
    primary: WebexNavItem[];
    secondary: WebexNavItem[];
    utility: WebexNavItem[];
    footer: WebexNavItem[];
  };
  activityMenu: WebexActivityAction[];
  meetings: {
    title: string;
    onboardingTitle: string;
    onboardingCards: WebexOnboardingCardData[];
  };
  joinModal: {
    title: string;
    subtitle: string;
    label: string;
    emptyText: string;
    suggestedRooms: { id: string; name: string; roomUrl: string }[];
  };
  schedule: {
    title: string;
    notice: string;
    defaultTopic: string;
    defaultTemplate: string;
    templates: string[];
    defaultStartDate: string;
    defaultStartTime: string;
    defaultEndTime: string;
    defaultEndDate: string;
    defaultTimezone: string;
    timezones: string[];
    invitees: WebexInvitee[];
    directory: WebexInvitee[];
  };
  messaging: {
    title: string;
    spaces: WebexSpaceItem[];
    emptyGreeting: string;
    emptySubtitle: string;
    composerPlaceholder: string;
    composerHint: string;
    maxLength: number;
  };
  calls: {
    title: string;
    emptyTitle: string;
    emptyDescription: string;
    dialerTitle: string;
    dialerSubtitle: string;
    searchPlaceholder: string;
    upgradePrefix: string;
    upgradeLinkLabel: string;
  };
  teams: {
    title: string;
    createLabel: string;
    emptyDescription: string;
    archivedLabel: string;
    archivedEmptyText: string;
  };
  settings: {
    tabs: { id: WebexSettingsTabId; label: string }[];
    general: {
      title: string;
      statusHeading: string;
      toggles: WebexSettingsToggle[];
      languageLabel: string;
      languages: string[];
      translationLabel: string;
      translationPlaceholder: string;
      translationLanguages: string[];
    };
  };
  search: {
    title: string;
    emptyPrompt: string;
    heroTitle: string;
    heroSubtitle: string;
  };
  aiAssistant: {
    title: string;
    greeting: string;
    prompts: string[];
    disclaimer: string;
    placeholder: string;
  };
}
