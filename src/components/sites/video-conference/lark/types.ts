export type LarkScreen =
  | "messenger"
  | "messenger-chat"
  | "edit-filter"
  | "chat-settings"
  | "meetings"
  | "prejoin"
  | "room"
  | "room-details"
  | "room-participants"
  | "room-chat"
  | "room-settings"
  | "calendar"
  | "docs"
  | "drive"
  | "templates"
  | "contacts"
  | "tasks"
  | "search";

export type LarkNavId =
  | "messenger"
  | "meetings"
  | "calendar"
  | "docs"
  | "contacts"
  | "email"
  | "tasks"
  | "more";

export interface LarkChatMessage {
  id: string;
  sender: string;
  isMe?: boolean;
  isBot?: boolean;
  time: string;
  content: string;
  cardTitle?: string;
  cardBullets?: string[];
  quickPrompts?: string[];
}

export interface LarkChatThread {
  id: string;
  name: string;
  subtitle: string;
  time: string;
  unreadCount?: number;
  isBot?: boolean;
  isPinned?: boolean;
  avatarBg: string;
  avatarText: string;
  iconSrc?: string;
  category: "Chats" | "Unread" | "Flags" | "@Mentions" | "Muted";
  messages: LarkChatMessage[];
}

export interface LarkFilterItem {
  id: string;
  label: string;
  enabled: boolean;
  locked?: boolean;
}

export interface LarkVcParticipant {
  id: string;
  name: string;
  isMe?: boolean;
  isHost?: boolean;
  muted: boolean;
  cameraOff: boolean;
}

export interface LarkVcChatMessage {
  id: string;
  sender: string;
  time: string;
  text: string;
}

export interface LarkVcReactionSticker {
  id: string;
  label: string;
  imgSrc: string;
  accentColor: string;
}

export interface LarkVirtualBackground {
  id: string;
  label: string;
  type: "none" | "blur" | "image";
  imgSrc?: string;
}

export type LarkVcLayoutMode = "gallery" | "side" | "speaker";
export type LarkVcSettingsTab = "general" | "effects" | "stats";

export interface LarkMeetingSummary {
  id: string;
  meetingNo: string;
  title: string;
  timeRange: string;
  dateLabel: string;
  organizer: string;
  joinUrl: string;
  status: "Ongoing" | "Upcoming" | "Ended";
}

export interface LarkCalendarEvent {
  id: string;
  title: string;
  dayIndex: number; // 0 = Sun .. 6 = Sat
  startHour: number;
  durationHours: number;
  color: string;
  bgColor: string;
  location?: string;
  organizer?: string;
}

export interface LarkDocItem {
  id: string;
  name: string;
  type: "Doc" | "Sheet" | "Folder" | "Bitable" | "Slides";
  owner: string;
  updatedAt: string;
  location: string;
  starred?: boolean;
}

export interface LarkDocTemplate {
  id: string;
  title: string;
  category: "Meeting Notes" | "Project" | "Product" | "HR & Team";
  description: string;
  accent: string;
}

export interface LarkContactMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  isPrimaryAdmin?: boolean;
  status: "Active" | "Invited";
}

export interface LarkTaskItem {
  id: string;
  title: string;
  dueLabel: string;
  assignee: string;
  priority: "Urgent" | "High" | "Normal";
  group: "Default Group" | "Meeting Follow-ups";
  completed: boolean;
}

export interface LarkSearchHit {
  id: string;
  category: "Messages" | "Contacts" | "Docs" | "Meetings";
  title: string;
  subtitle: string;
  meta: string;
  targetScreen: LarkScreen;
}
