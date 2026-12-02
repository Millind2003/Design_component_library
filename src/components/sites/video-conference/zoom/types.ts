export type ZoomScreen =
  | "home"
  | "join"
  | "schedule"
  | "pmi-settings"
  | "chat"
  | "calendar"
  | "contacts"
  | "settings"
  | "search"
  | "upgrade"
  | "checkout"
  | "prejoin"
  | "room"
  | "room-participants"
  | "room-chat"
  | "room-host-tools"
  | "room-settings"
  | "hub"
  | "recordings"
  | "summaries"
  | "scheduler"
  | "canvas"
  | "whiteboard"
  | "clips"
  | "tasks"
  | "mynotes";

export type ZoomNavId =
  | "home"
  | "chat"
  | "calendar"
  | "contacts"
  | "more";

export interface ZoomCalendarEvent {
  id: string;
  title: string;
  dayIndex: number; // 0 = Mon .. 4 = Fri
  startHour: number;
  durationHours: number;
  color: string;
  bgColor: string;
  meetLink?: string;
}

export interface ZoomChatChannel {
  id: string;
  name: string;
  group: "Apps" | "Chats & Channels" | "Starred" | "Shared spaces";
  unread?: number;
  isBot?: boolean;
  lastMessage: string;
  time: string;
  messages: {
    id: string;
    sender: string;
    time: string;
    text: string;
    isMe?: boolean;
  }[];
}

export interface ZoomContact {
  id: string;
  name: string;
  email: string;
  title: string;
  company: string;
  status: "Available" | "Away" | "In a meeting";
  isStarred?: boolean;
}

export interface ZoomSearchHit {
  id: string;
  category: "Contacts" | "Messages" | "Chats and channels" | "Files" | "Canvas" | "Whiteboards";
  title: string;
  subtitle: string;
  targetScreen: ZoomScreen;
}

export interface ZoomDiscoverCategory {
  id: string;
  label: string;
  headline: string;
  subcopy: string;
  items: { title: string; targetScreen: ZoomScreen }[];
}
