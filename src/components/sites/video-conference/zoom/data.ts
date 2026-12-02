import type {
  ZoomCalendarEvent,
  ZoomChatChannel,
  ZoomContact,
  ZoomDiscoverCategory,
  ZoomScreen,
  ZoomSearchHit,
} from "./types";

export const ZOOM_USER = {
  name: "Millind Sinha",
  initials: "MS",
  email: "millindsinha@gmail.com",
  plan: "Workplace Basic",
  pmi: "619 139 3431",
  pmiUrl: "https://us05web.zoom.us/j/6191393431",
  passcode: "BLy31u",
  instantMeetingId: "836 155 38908",
  instantMeetingUrl: "https://app.zoom.us/wc/83615538908/start?from=pwa",
};

export const ZOOM_DISCOVER_CATEGORIES: ZoomDiscoverCategory[] = [
  {
    id: "workplace",
    label: "Zoom Workplace",
    headline: "Zoom Workplace",
    subcopy: "Collaboration tools in an AI-first work platform.",
    items: [
      { title: "Meetings", targetScreen: "home" },
      { title: "Hub", targetScreen: "hub" },
      { title: "Chat", targetScreen: "chat" },
      { title: "Video Management", targetScreen: "recordings" },
      { title: "Phone", targetScreen: "home" },
      { title: "Rooms", targetScreen: "home" },
      { title: "Mail & Calendar", targetScreen: "calendar" },
      { title: "Workspace Reservation", targetScreen: "calendar" },
      { title: "Scheduler", targetScreen: "scheduler" },
      { title: "Digital Signage", targetScreen: "whiteboard" },
      { title: "Canvas", targetScreen: "canvas" },
      { title: "Visitor Management", targetScreen: "contacts" },
      { title: "Whiteboard", targetScreen: "whiteboard" },
      { title: "Workvivo", targetScreen: "chat" },
      { title: "Clips", targetScreen: "clips" },
    ],
  },
  {
    id: "business",
    label: "Zoom Business Services",
    headline: "Zoom Business Services",
    subcopy: "Elevate customer experience across marketing, sales, and support.",
    items: [
      { title: "Events & Webinars", targetScreen: "home" },
      { title: "Revenue Accelerator", targetScreen: "summaries" },
      { title: "Contact Center", targetScreen: "contacts" },
      { title: "Virtual Agent", targetScreen: "mynotes" },
    ],
  },
  {
    id: "ai",
    label: "Zoom AI",
    headline: "Zoom AI Companion",
    subcopy: "Included at no additional cost with eligible paid Zoom accounts.",
    items: [
      { title: "AI Companion Overview", targetScreen: "hub" },
      { title: "Meeting Summary", targetScreen: "summaries" },
      { title: "My Notes", targetScreen: "mynotes" },
      { title: "Smart Recordings", targetScreen: "recordings" },
    ],
  },
  {
    id: "developers",
    label: "Developers",
    headline: "Zoom Developer Platform",
    subcopy: "Build video, chat, and AI workflows with Zoom SDKs and APIs.",
    items: [
      { title: "Meeting SDK", targetScreen: "room" },
      { title: "Video SDK", targetScreen: "room" },
      { title: "Marketplace Apps", targetScreen: "hub" },
    ],
  },
  {
    id: "apps",
    label: "Apps and Integrations",
    headline: "Apps and Integrations",
    subcopy: "Connect Google Calendar, Slack, Notion, Salesforce, and more.",
    items: [
      { title: "Zoom App Marketplace", targetScreen: "hub" },
      { title: "Scheduler Integrations", targetScreen: "scheduler" },
      { title: "Calendar Sync", targetScreen: "calendar" },
    ],
  },
];

export const ZOOM_MORE_APPS: {
  id: string;
  label: string;
  badge?: string;
  screen: ZoomScreen;
  color: string;
}[] = [
  { id: "scheduler", label: "Scheduler", screen: "scheduler", color: "#0e71eb" },
  { id: "hub", label: "Hub", badge: "New", screen: "hub", color: "#5b6cf9" },
  { id: "canvas", label: "Canvas", screen: "canvas", color: "#0b5cff" },
  { id: "paper", label: "Paper", screen: "canvas", color: "#3b82f6" },
  { id: "sheets", label: "Sheets", screen: "canvas", color: "#247f40" },
  { id: "slides", label: "Slides", screen: "canvas", color: "#e63973" },
  { id: "whiteboards", label: "Whiteboards", screen: "whiteboard", color: "#7c3aed" },
  { id: "clips", label: "Clips", screen: "clips", color: "#ec4899" },
  { id: "tasks", label: "Tasks", screen: "tasks", color: "#0e71eb" },
  { id: "notes", label: "Notes", screen: "mynotes", color: "#6366f1" },
];

export const ZOOM_INITIAL_EVENTS: ZoomCalendarEvent[] = [
  {
    id: "ev-demo",
    title: "Millind Sinha's Zoom Meeting",
    dayIndex: 2, // Wed 2
    startHour: 17,
    durationHours: 0.5,
    color: "#6b46c1",
    bgColor: "#e9dff8",
    meetLink: ZOOM_USER.pmiUrl,
  },
];

export const ZOOM_CHAT_CHANNELS: ZoomChatChannel[] = [
  {
    id: "zoom-ai",
    name: "Zoom AI Companion",
    group: "Apps",
    isBot: true,
    lastMessage: "Ready to summarize meetings and draft messages.",
    time: "4:40 PM",
    messages: [
      {
        id: "m1",
        sender: "Zoom AI Companion",
        time: "4:40 PM",
        text: "Hi Millind! Click New meeting or ask me to summarize any recorded meeting or Canvas doc.",
      },
    ],
  },
  {
    id: "meeting-chat",
    name: "Millind Sinha's Zoom Meeting",
    group: "Chats & Channels",
    lastMessage: "Meeting group chat linked with #836 155 38908",
    time: "5:02 PM",
    messages: [
      {
        id: "m2",
        sender: "System",
        time: "5:02 PM",
        text: "There's now a meeting group chat named after this meeting in Team Chat.",
      },
    ],
  },
];

export const ZOOM_CONTACTS: ZoomContact[] = [
  {
    id: "ct-1",
    name: "Millind Sinha (You)",
    email: "millindsinha@gmail.com",
    title: "Account Owner · Zoom Workplace Basic",
    company: "Personal Workspace",
    status: "Available",
    isStarred: true,
  },
  {
    id: "ct-2",
    name: "Zoom AI Companion",
    email: "ai-companion@zoom.us",
    title: "Workspace AI Assistant",
    company: "Zoom",
    status: "Available",
  },
];

export const ZOOM_SEARCH_HITS: ZoomSearchHit[] = [
  {
    id: "sh-1",
    category: "Contacts",
    title: "Millind Sinha",
    subtitle: "millindsinha@gmail.com · Personal Meeting ID: 619 139 3431",
    targetScreen: "contacts",
  },
  {
    id: "sh-2",
    category: "Canvas",
    title: "Welcome to Zoom Docs, Millind Sinha!",
    subtitle: "Modified 8 months ago · My files",
    targetScreen: "canvas",
  },
  {
    id: "sh-3",
    category: "Chats and channels",
    title: "Millind Sinha's Zoom Meeting",
    subtitle: "Meeting group chat · Linked to room 836 155 38908",
    targetScreen: "chat",
  },
  {
    id: "sh-4",
    category: "Whiteboards",
    title: "All whiteboards (0 of 3 used)",
    subtitle: "Import from Miro, Mural, or Visio · Start fresh",
    targetScreen: "whiteboard",
  },
];

export const ZOOM_MEETING_HISTORY = [
  "619 139 3431 (Millind Sinha's PMI)",
  "836 155 38908 (Instant Meeting)",
];
