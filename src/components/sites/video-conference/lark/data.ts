import type {
  LarkCalendarEvent,
  LarkChatThread,
  LarkContactMember,
  LarkDocItem,
  LarkDocTemplate,
  LarkFilterItem,
  LarkMeetingSummary,
  LarkSearchHit,
  LarkTaskItem,
  LarkVcLayoutMode,
  LarkVcParticipant,
  LarkVcReactionSticker,
  LarkVcSettingsTab,
  LarkScreen,
  LarkVirtualBackground,
} from "./types";

export const LARK_DEFAULT_USER = {
  name: "Millind Sinha",
  email: "millind.sinha@workspace.jp",
  tenant: "Millind's Workspace",
  avatarSrc: "/sites/lark/vc/default-avatar-dark.svg",
};

export const LARK_INITIAL_FILTERS: LarkFilterItem[] = [
  { id: "chats", label: "Chats", enabled: true, locked: true },
  { id: "unread", label: "Unread", enabled: true },
  { id: "flags", label: "Flags", enabled: true },
  { id: "mentions", label: "@Mentions", enabled: true },
  { id: "muted", label: "Muted", enabled: true },
  { id: "threads", label: "Threads", enabled: false },
  { id: "bots", label: "Bots", enabled: true },
  { id: "done", label: "Done", enabled: true },
];

export const LARK_CHAT_THREADS: LarkChatThread[] = [
  {
    id: "ai-consultant",
    name: "Lark Solution Consultant - AI Agent",
    subtitle: "Hi Millind! Ask me anything about Messenger, Docs, or Video Meetings.",
    time: "15:18",
    unreadCount: 1,
    isBot: true,
    isPinned: true,
    avatarBg: "bg-[#3370eb]",
    avatarText: "AI",
    category: "Chats",
    messages: [
      {
        id: "m-1",
        sender: "Lark Solution Consultant - AI Agent",
        isBot: true,
        time: "15:18",
        content:
          "Welcome to Lark! I am your AI Solution Consultant. I can help you set up automated workflows, summarize meetings, or configure Bitable templates.",
        cardTitle: "Get started with your Japanese workspace",
        cardBullets: [
          "Launch instant video meetings with HD screen sharing & live reactions",
          "Collaborate asynchronously with Lark Docs and real-time Bitable views",
          "Customize Messenger filter tabs to prioritize @Mentions and unread threads",
        ],
        quickPrompts: [
          "How do I start a Lark video meeting?",
          "Show me Docs template ideas",
          "Set up an approval workflow",
        ],
      },
    ],
  },
  {
    id: "workflow-bot",
    name: "AnyCross Workflow Assistant",
    subtitle: "New automation rule ready: Sync meeting notes to Docs",
    time: "14:42",
    isBot: true,
    avatarBg: "bg-[#292929]",
    avatarText: "WF",
    iconSrc: "/sites/lark/workflow-icon.png",
    category: "Chats",
    messages: [
      {
        id: "wf-1",
        sender: "AnyCross Workflow Assistant",
        isBot: true,
        time: "14:42",
        content:
          "Automated trigger active: Whenever a Lark Meeting ends, meeting summary notes are saved inside My Space.",
      },
    ],
  },
  {
    id: "design-sync",
    name: "Product & UI Engineering Sync",
    subtitle: "Millind Sinha: Shared VC design tokens and layout specs",
    time: "11:05",
    avatarBg: "bg-[#6e40c9]",
    avatarText: "PU",
    category: "@Mentions",
    messages: [
      {
        id: "ds-1",
        sender: "Millind Sinha",
        isMe: true,
        time: "11:05",
        content:
          "Shared VC design tokens and layout specs from our live room test (#279 856 839).",
      },
    ],
  },
  {
    id: "vc-assistant",
    name: "Lark Meetings Helper",
    subtitle: "Millind Meet (ID: 279 856 839) is active · 2 participants",
    time: "Yesterday",
    isBot: true,
    avatarBg: "bg-[#1f56d9]",
    avatarText: "VC",
    category: "Muted",
    messages: [
      {
        id: "vh-1",
        sender: "Lark Meetings Helper",
        isBot: true,
        time: "Yesterday",
        content:
          "Joining info ready for Millind Meet — https://vc-jp.larksuite.com/j/279856839",
      },
    ],
  },
];

export const LARK_ACTIVE_MEETING: LarkMeetingSummary = {
  id: "millind-meet",
  meetingNo: "279 856 839",
  title: "Millind Meet",
  timeRange: "15:35 – 16:35",
  dateLabel: "Today, Dec 2",
  organizer: "Millind Sinha",
  joinUrl: "https://vc-jp.larksuite.com/j/279856839",
  status: "Ongoing",
};

export const LARK_UPCOMING_MEETINGS: LarkMeetingSummary[] = [
  LARK_ACTIVE_MEETING,
  {
    id: "design-review",
    meetingNo: "482 119 640",
    title: "Universe Design Token Sync",
    timeRange: "17:00 – 17:45",
    dateLabel: "Today, Dec 2",
    organizer: "Millind Sinha",
    joinUrl: "https://vc-jp.larksuite.com/j/482119640",
    status: "Upcoming",
  },
  {
    id: "sprint-planning",
    meetingNo: "903 442 108",
    title: "Q4 Frontend Architecture Review",
    timeRange: "10:00 – 11:00",
    dateLabel: "Tomorrow, Dec 3",
    organizer: "Lark Solution Consultant",
    joinUrl: "https://vc-jp.larksuite.com/j/903442108",
    status: "Upcoming",
  },
];

export const LARK_VC_PARTICIPANTS: LarkVcParticipant[] = [
  {
    id: "p-me",
    name: "Millind Sinha (Me)",
    isMe: true,
    isHost: false,
    muted: true,
    cameraOff: true,
  },
  {
    id: "p-host",
    name: "Millind Sinha",
    isMe: false,
    isHost: true,
    muted: true,
    cameraOff: true,
  },
];

export const LARK_VC_QUICK_REACTIONS = [
  { id: "like", label: "Like", display: "👍", isTextBadge: false },
  { id: "ok", label: "OK", display: "OK", isTextBadge: true },
  { id: "plus1", label: "+1", display: "+1", isTextBadge: true },
];

export const LARK_VC_DEFAULT_EMOJIS = [
  "OK",
  "👍",
  "🙏",
  "💪",
  "🫰",
  "👏",
  "🎉",
  "+1",
  "😄",
  "😂",
  "😅",
  "🤩",
  "😍",
  "🥳",
  "🤔",
  "👀",
  "❤️",
  "🔥",
  "🚀",
  "💯",
  "☕",
];

export const LARK_VC_STICKERS: LarkVcReactionSticker[] = [
  {
    id: "sounds-clear",
    label: "Sounds clear",
    imgSrc: "/sites/lark/vc/reactions/sounds-clear.png",
    accentColor: "#4c88ff",
  },
  {
    id: "no-sound",
    label: "No sound",
    imgSrc: "/sites/lark/vc/reactions/no-sound.png",
    accentColor: "#f0883e",
  },
  {
    id: "looks-good",
    label: "Looks good",
    imgSrc: "/sites/lark/vc/reactions/looks-good.png",
    accentColor: "#4c88ff",
  },
  {
    id: "cant-see",
    label: "Can't see",
    imgSrc: "/sites/lark/vc/reactions/cant-see.png",
    accentColor: "#f0883e",
  },
];

export const LARK_VC_BACKGROUNDS: LarkVirtualBackground[] = [
  { id: "none", label: "None", type: "none" },
  {
    id: "blur",
    label: "Blur",
    type: "blur",
    imgSrc: "/sites/lark/vc/backgrounds/blur.png",
  },
  {
    id: "coffee-time",
    label: "Coffee Time",
    type: "image",
    imgSrc: "/sites/lark/vc/backgrounds/coffee-time.jpg",
  },
  {
    id: "office-dusk",
    label: "Office Dusk",
    type: "image",
    imgSrc: "/sites/lark/vc/backgrounds/office-dusk.jpg",
  },
  {
    id: "warm-wall",
    label: "Warm Studio",
    type: "image",
    imgSrc: "/sites/lark/vc/backgrounds/warm-wall.jpg",
  },
  {
    id: "3d-blue",
    label: "3D Blue",
    type: "image",
    imgSrc: "/sites/lark/vc/backgrounds/3d-blue.jpg",
  },
  {
    id: "office",
    label: "Modern Office",
    type: "image",
    imgSrc: "/sites/lark/vc/backgrounds/office.jpg",
  },
  {
    id: "mountains",
    label: "Alpine Peaks",
    type: "image",
    imgSrc: "/sites/lark/vc/backgrounds/mountains.jpg",
  },
  {
    id: "sunset",
    label: "Harbor Sunset",
    type: "image",
    imgSrc: "/sites/lark/vc/backgrounds/sunset.jpg",
  },
];

export const LARK_CALENDAR_EVENTS: LarkCalendarEvent[] = [
  {
    id: "ev-1",
    title: "Millind Meet",
    dayIndex: 3, // Wed Dec 2
    startHour: 15.5,
    durationHours: 1,
    color: "#336df4",
    bgColor: "#eef3ff",
    location: "Lark Meetings (279 856 839)",
    organizer: "Millind Sinha",
  },
  {
    id: "ev-2",
    title: "Universe Design Token Sync",
    dayIndex: 3,
    startHour: 17,
    durationHours: 1,
    color: "#0b875b",
    bgColor: "#e8f8f2",
    location: "Lark Meetings",
    organizer: "Millind Sinha",
  },
  {
    id: "ev-3",
    title: "Frontend Architecture Review",
    dayIndex: 4, // Thu Dec 3
    startHour: 10,
    durationHours: 1.5,
    color: "#7c3aed",
    bgColor: "#f3efff",
    location: "Tokyo / Remote VC",
    organizer: "Lark Solution Consultant",
  },
  {
    id: "ev-4",
    title: "Weekly Sprint Retrospective",
    dayIndex: 5, // Fri Dec 4
    startHour: 14,
    durationHours: 1,
    color: "#d97706",
    bgColor: "#fef6e7",
    location: "Lark Meetings",
    organizer: "Millind Sinha",
  },
];

export const LARK_DOCS_ITEMS: LarkDocItem[] = [
  {
    id: "doc-1",
    name: "Lark UI Inspection & Token Notes",
    type: "Doc",
    owner: "Millind Sinha",
    updatedAt: "Today 15:24",
    location: "My Space",
    starred: true,
  },
  {
    id: "doc-2",
    name: "Product Launch Tracker Q4",
    type: "Bitable",
    owner: "Millind Sinha",
    updatedAt: "Today 12:10",
    location: "My Space",
    starred: true,
  },
  {
    id: "doc-3",
    name: "Design Assets & Media",
    type: "Folder",
    owner: "Millind Sinha",
    updatedAt: "Yesterday",
    location: "My Space",
  },
  {
    id: "doc-4",
    name: "Quarterly Budget Model",
    type: "Sheet",
    owner: "Lark Solution Consultant",
    updatedAt: "Nov 29",
    location: "Shared with me",
  },
  {
    id: "doc-5",
    name: "Onboarding Deck — Lark Suite",
    type: "Slides",
    owner: "Millind Sinha",
    updatedAt: "Nov 27",
    location: "My Space",
  },
];

export const LARK_DOC_TEMPLATES: LarkDocTemplate[] = [
  {
    id: "tpl-1",
    title: "Weekly Team Meeting Notes",
    category: "Meeting Notes",
    description: "Structured agenda, attendees, action items, and auto-linked Lark Tasks.",
    accent: "#3370eb",
  },
  {
    id: "tpl-2",
    title: "Product Requirements Document (PRD)",
    category: "Product",
    description: "Problem statement, user flows, technical architecture, and release checklist.",
    accent: "#0b875b",
  },
  {
    id: "tpl-3",
    title: "Sprint Roadmap & Milestones",
    category: "Project",
    description: "Kanban & timeline starter layout for cross-functional delivery teams.",
    accent: "#7c3aed",
  },
  {
    id: "tpl-4",
    title: "1-on-1 Check-in Guide",
    category: "HR & Team",
    description: "Running reflection prompts, blockers log, and career growth goals.",
    accent: "#d97706",
  },
];

export const LARK_CONTACTS: LarkContactMember[] = [
  {
    id: "c-1",
    name: "Millind Sinha",
    email: "millind.sinha@workspace.jp",
    role: "Workspace Owner",
    department: "Engineering & Design",
    isPrimaryAdmin: true,
    status: "Active",
  },
  {
    id: "c-2",
    name: "Lark Solution Consultant",
    email: "consultant-bot@larksuite.com",
    role: "AI Agent",
    department: "Bots & Automation",
    status: "Active",
  },
];

export const LARK_INITIAL_TASKS: LarkTaskItem[] = [
  {
    id: "t-1",
    title: "Verify Universe Design CSS tokens across Messenger & VC",
    dueLabel: "Today 18:00",
    assignee: "Millind Sinha",
    priority: "High",
    group: "Default Group",
    completed: false,
  },
  {
    id: "t-2",
    title: "Publish Lark Meeting Room joining guide (#279 856 839)",
    dueLabel: "Tomorrow",
    assignee: "Millind Sinha",
    priority: "Normal",
    group: "Default Group",
    completed: false,
  },
  {
    id: "t-3",
    title: "Review Docs template permissions for My Space",
    dueLabel: "Dec 4",
    assignee: "Millind Sinha",
    priority: "Urgent",
    group: "Meeting Follow-ups",
    completed: true,
  },
];

export const LARK_SEARCH_HITS: LarkSearchHit[] = [
  {
    id: "s-1",
    category: "Messages",
    title: "Lark Solution Consultant - AI Agent",
    subtitle: "Get started with your Japanese workspace · Messenger Bot",
    meta: "15:18",
    targetScreen: "messenger-chat",
  },
  {
    id: "s-2",
    category: "Meetings",
    title: "Millind Meet (ID: 279 856 839)",
    subtitle: "https://vc-jp.larksuite.com/j/279856839 · Ongoing (2 participants)",
    meta: "Live VC",
    targetScreen: "room",
  },
  {
    id: "s-3",
    category: "Docs",
    title: "Lark UI Inspection & Token Notes",
    subtitle: "My Space · Owned by Millind Sinha",
    meta: "Today 15:24",
    targetScreen: "docs",
  },
  {
    id: "s-4",
    category: "Contacts",
    title: "Millind Sinha",
    subtitle: "Primary administrator · Engineering & Design",
    meta: "Workspace",
    targetScreen: "contacts",
  },
];

export function resolveVcLayoutFromScreen(screen: LarkScreen): {
  mode: LarkVcLayoutMode;
  showDetails: boolean;
  showParticipants: boolean;
  showChat: boolean;
  showSettings: boolean;
  settingsTab: LarkVcSettingsTab;
} {
  return {
    mode: "gallery",
    showDetails: screen === "room-details",
    showParticipants: screen === "room-participants",
    showChat: screen === "room-chat",
    showSettings: screen === "room-settings",
    settingsTab: "general",
  };
}
