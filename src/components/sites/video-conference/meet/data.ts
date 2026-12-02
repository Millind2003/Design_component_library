import type { MeetSuiteData } from "./types";

export const meetData: MeetSuiteData = {
  brandName: "Meet",
  user: {
    name: "Millind Sinha",
    initials: "M",
    email: "millind@example.com",
  },
  assets: {
    logo: "/sites/meet/logo-meet.png",
    agendaEmptyLight: "/sites/meet/agenda-empty-light.svg",
    agendaEmptyDark: "/sites/meet/agenda-empty-dark.svg",
    promoIcon: "/sites/meet/google-one-icon.svg",
    securityShieldBg: "/sites/meet/security-shield-bg.svg",
    emptyChatDark: "/sites/meet/empty-chat-dark.svg",
    securityShieldPostcall: "/sites/meet/security-shield-postcall.svg",
  },
  header: {
    codePlaceholder: "Enter a code or link",
    joinLabel: "Join",
    newLabel: "New",
    notesLabel: "In-person notes",
  },
  newMenu: [
    { id: "later", label: "Create a meeting for later" },
    { id: "instant", label: "Start an instant meeting" },
    { id: "calendar", label: "Schedule in Google Calendar" },
  ],
  supportMenu: [
    { id: "help", label: "Help" },
    { id: "report", label: "Report a problem", dividerAfter: true },
    { id: "training", label: "Training" },
    { id: "tos", label: "Terms of Service" },
    { id: "privacy", label: "Privacy Policy" },
    { id: "summary", label: "Terms summary" },
  ],
  joiningInfo: {
    title: "Here's your joining info",
    subtitle:
      "Send this to people you want to meet with. Be sure to save it so you can use it later, too.",
    sampleLink: "meet.google.com/xyk-ihvy-drm",
  },
  promo: {
    title: "Unlock premium Meet features",
    description:
      "Enjoy longer group video calls, noise cancellation, and more with a Google AI Plus 2 TB plan.",
    ctaLabel: "Explore plan",
  },
  emptyState: {
    title: "No meetings scheduled for today",
    subtitle: "Schedule a meeting or enjoy the free time",
    ctaLabel: "New",
  },
  calls: {
    searchPlaceholder: "Search contacts or dial",
    historyTitle: "History",
    items: [
      {
        id: "call-1",
        name: "Aarav Mehta",
        initials: "A",
        avatarColor: "#7c8b95",
        direction: "missed",
        statusLabel: "Missed call",
        timeAgo: "6 days ago",
      },
      {
        id: "call-2",
        name: "Rohan Kapoor",
        initials: "R",
        avatarColor: "#3367d6",
        direction: "missed",
        statusLabel: "Missed call",
        timeAgo: "2 months ago",
      },
      {
        id: "call-3",
        name: "Neha Sharma",
        initials: "N",
        avatarColor: "#5e97f6",
        direction: "outgoing",
        statusLabel: "Outgoing call",
        timeAgo: "1 year ago",
      },
    ],
  },
  settings: {
    title: "Settings",
    tabs: [
      { id: "audio", label: "Audio" },
      { id: "video", label: "Video" },
      { id: "history", label: "Call history" },
      { id: "general", label: "General" },
      { id: "records", label: "Meeting records" },
    ],
    audio: {
      mics: ["Microphone Array (Realtek Audio)", "Default - System Microphone"],
      speakers: [
        "SAMSUNG (Intel(R) Display Audio)",
        "Speakers (Realtek Audio)",
      ],
    },
    video: {
      cameras: ["Integrated Webcam", "External USB Camera"],
    },
    history: {
      autodeleteOptions: ["Never", "After 30 days", "After 90 days"],
    },
    general: {
      toggles: [
        {
          id: "diagnostics",
          label: "Send additional diagnostic info to Google",
          description:
            "Uses diagnostic logs to improve video call reliability and performance.",
          defaultChecked: true,
        },
        {
          id: "notifications",
          label: "Desktop notifications",
          description:
            "Show desktop alerts for incoming video calls and quick actions.",
          defaultChecked: false,
        },
        {
          id: "leave-empty",
          label: "Leave empty calls",
          description:
            "Automatically exit a call after a few minutes when nobody else joins.",
          defaultChecked: true,
        },
        {
          id: "contacts-only",
          label: "Only contacts can call me",
          description:
            "Restrict incoming calls to saved contacts and recent interactions.",
          defaultChecked: false,
          linkLabel: "Learn more about saved contacts",
        },
      ],
    },
    records: {
      noteOptions: ["Off", "On for all meetings I host"],
    },
  },
  room: {
    code: "uwe-fxwv-fmi",
    timeLabel: "12:04 PM",
    readyTitle: "Your meeting's ready",
    readySubtitle: "Or share this meeting link with others you want in the meeting",
    securityNote:
      "People who use this meeting link must get your permission before they can join.",
    reactions: ["💖", "👍", "🎉", "👏", "😂", "😮", "😢", "🤔", "👎"],
    moreOptions: [
      {
        id: "record",
        label: "Recording unavailable",
        sublabel: "You're not allowed to record this video call",
        disabled: true,
      },
      { id: "layout", label: "Adjust view" },
      { id: "fullscreen", label: "Full screen" },
      { id: "pip", label: "Open picture-in-picture" },
      { id: "effects", label: "Backgrounds and effects", dividerAfter: true },
      { id: "problem", label: "Report a problem" },
      { id: "abuse", label: "Report abuse" },
      { id: "help", label: "Troubleshooting & help" },
      { id: "settings", label: "Settings" },
    ],
    toolsAvailable: [
      {
        id: "transcribe",
        title: "Transcribe",
        subtitle: "Capture the conversation",
        playable: true,
      },
      { id: "timer", title: "Timer", subtitle: "Show a countdown timer" },
    ],
    toolsUnavailable: [
      { id: "record", title: "Record", subtitle: "Capture the meeting" },
      {
        id: "livestream",
        title: "Live streaming",
        subtitle: "Stream to view-only users",
      },
      {
        id: "breakout",
        title: "Breakout rooms",
        subtitle: "Break into smaller groups",
      },
      { id: "polls", title: "Polls", subtitle: "Send polls to the audience" },
      { id: "qa", title: "Q&A", subtitle: "Ask and answer questions" },
    ],
  },
  postCall: {
    title: "You left the meeting",
    rejoinLabel: "Rejoin",
    returnLabel: "Return to home screen",
    feedbackLabel: "Submit feedback",
    safetyTitle: "Your meeting is safe",
    safetyBody:
      "No one can join a meeting unless invited or admitted by the host",
  },
  notes: {
    headerTitle: "Take notes",
    landingHeading: "Let Gemini take notes for in-person meetings",
    infoRows: [
      "Meet temporarily uses audio from this call to create transcripts or notes",
      "Let everyone know Gemini will be taking notes",
    ],
    activeTitle: "Gemini is taking notes",
    pausedTitle: "Gemini isn't taking notes",
    pausedSubtitle: "Notes will be available after the meeting",
    defaultTitle: "Untitled Meeting",
    saveNotice: "The notes will be emailed to you and saved in your Drive",
  },
};
