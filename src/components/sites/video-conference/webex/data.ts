import type { WebexSuiteData } from "./types";

export const webexData: WebexSuiteData = {
  user: {
    name: "Millind Sinha",
    initials: "MS",
    email: "millind.sinha@webex.com",
    pmrUrl: "https://meet1754432589217-7650.webex.com/meet/pr26426667028",
  },
  assets: {
    logo: "/sites/webex/cisco-webex-logo.svg",
    catEmpty: "/sites/webex/cat-empty.svg",
    desertEmpty: "/sites/webex/desert-empty.svg",
    spacesEmpty: "/sites/webex/spaces-empty.svg",
    peopleTalkingEmpty: "/sites/webex/people-talking-empty.svg",
  },
  banner: {
    infoText: "Catching up...",
    warningText: "Can't connect to Webex services. Retrying...",
  },
  nav: {
    primary: [
      { id: "messaging", label: "Messaging", screen: "messaging" },
      { id: "meetings", label: "Meetings", screen: "meetings" },
      { id: "calls", label: "Calls", screen: "calls" },
    ],
    secondary: [
      { id: "whiteboards", label: "Whiteboards", external: true },
      { id: "teams", label: "Teams", screen: "teams" },
    ],
    utility: [
      { id: "download", label: "Download Webex", accent: "mint" },
      { id: "upgrade", label: "Upgrade plan", accent: "purple", external: true },
      { id: "invite", label: "Invite people" },
    ],
    footer: [
      { id: "settings", label: "Settings", screen: "settings" },
      { id: "help", label: "Help", external: true },
    ],
  },
  activityMenu: [
    { id: "dm", label: "Send a direct message", icon: "dm" },
    { id: "space", label: "Create a space", icon: "space" },
    { id: "schedule", label: "Schedule a meeting", icon: "schedule" },
    { id: "start", label: "Start a meeting", icon: "start" },
    { id: "invite", label: "Invite to Webex", icon: "invite" },
  ],
  meetings: {
    title: "Meetings",
    onboardingTitle: "Let's get you ready for meetings",
    onboardingCards: [
      {
        id: "mic-cam",
        icon: "camera",
        title: "Check your mic and camera",
        description:
          "Start a meeting to make sure your mic, camera, and screen share work.",
        ctaLabel: "Start a meeting",
        ctaVariant: "join",
      },
      {
        id: "calendar",
        icon: "calendar",
        title: "Connect your calendar",
        description:
          "Use the Webex Desktop app to connect and manage your meetings.",
        ctaLabel: "Download Webex app",
        ctaVariant: "accent",
      },
    ],
  },
  joinModal: {
    title: "Join a meeting",
    subtitle:
      "Enter a meeting link, meeting number, or video address - or search for a name to join someone's Personal Room.",
    label: "Enter meeting information",
    emptyText: "Looking to join? Enter your meeting details or a name above.",
    suggestedRooms: [
      {
        id: "pmr-self",
        name: "Millind Sinha's Personal Room",
        roomUrl: "https://meet1754432589217-7650.webex.com/meet/pr26426667028",
      },
    ],
  },
  schedule: {
    title: "Schedule a meeting",
    notice:
      "Webex no longer sends email invites for free accounts. After scheduling, just copy and paste the meeting information to share.",
    defaultTopic: "Millind Sinha's meeting",
    defaultTemplate: "Webex Meetings Default",
    templates: [
      "Webex Meetings Default",
      "Quick Team Sync (30 min)",
      "All-Hands Presentation",
    ],
    defaultStartDate: "12/1/2026",
    defaultStartTime: "10 : 00 PM",
    defaultEndTime: "10 : 30 PM",
    defaultEndDate: "12/1/2026",
    defaultTimezone: "(UTC+08:00) Kuala Lumpur, Singapore",
    timezones: [
      "(UTC+08:00) Kuala Lumpur, Singapore",
      "(UTC+05:30) Chennai, Kolkata, Mumbai, New Delhi",
      "(UTC-08:00) Pacific Time (US & Canada)",
      "(UTC+00:00) Dublin, Edinburgh, Lisbon, London",
    ],
    invitees: [
      {
        id: "host",
        name: "Millind Sinha",
        initials: "MS",
        role: "Host",
        email: "millind.sinha@webex.com",
      },
    ],
    directory: [
      {
        id: "alex",
        name: "Alex Rivera",
        initials: "AR",
        role: "Attendee",
        email: "alex.rivera@example.com",
      },
      {
        id: "priya",
        name: "Priya Nair",
        initials: "PN",
        role: "Attendee",
        email: "priya.nair@example.com",
      },
    ],
  },
  messaging: {
    title: "Messaging",
    emptyGreeting: "Hi Millind 👋",
    emptySubtitle:
      "Start your first conversation or create a space to chat and collaborate.",
    composerPlaceholder: "Write a message to Welcome Space",
    composerHint: "Shift + Enter for a new line",
    maxLength: 5000,
    spaces: [
      {
        id: "welcome-space",
        name: "Welcome Space",
        initials: "W",
        type: "space",
        favorite: true,
        peopleCount: 1,
        messages: [
          {
            id: "welcome-1",
            sender: "You",
            initials: "M",
            time: "6:39 PM",
            body: "Welcome to Webex! In Spaces, you can chat, share files, and meet with your team. Try sending a message or GIF to get started.",
          },
        ],
      },
    ],
  },
  calls: {
    title: "Calls",
    emptyTitle: "Call on Webex",
    emptyDescription:
      "Call anyone on Webex by entering their name or email in the search bar.",
    dialerTitle: "Hi Millind, start a call anytime!",
    dialerSubtitle: "Make calls and connect with Webex users.",
    searchPlaceholder: "Search by name, email or meeting URL",
    upgradePrefix:
      "Unlock full calling access to make outbound calls to friends, family, and external contacts.",
    upgradeLinkLabel: "See upgrade plans.",
  },
  teams: {
    title: "Teams",
    createLabel: "Create new team",
    emptyDescription:
      "Find your teams here. A team is a group of people with a similar goal. It could be your department or the people you work with on a project. You can add spaces to a team for members to join and collaborate on team-related topics. Get started with ‘Create a team’.",
    archivedLabel: "Show archived teams",
    archivedEmptyText: "No archived teams yet.",
  },
  settings: {
    tabs: [
      { id: "general", label: "General" },
      { id: "notifications", label: "Notifications" },
      { id: "appearance", label: "Appearance" },
      { id: "messaging", label: "Messaging" },
      { id: "meetings", label: "Meetings" },
      { id: "devices", label: "Devices" },
      { id: "accessibility", label: "Accessibility" },
    ],
    general: {
      title: "General",
      statusHeading: "Status",
      toggles: [
        {
          id: "show-statuses",
          label: "Show statuses",
          description:
            "See when people in your organization are active and share your status with them.",
          defaultChecked: true,
        },
        {
          id: "optimize-energy",
          label: "Optimize energy use",
          description:
            "Reduce video resolution in meetings when power is coming from a high-carbon source.",
          defaultChecked: false,
        },
        {
          id: "stepped-away",
          label: "Automatically set status to 'Stepped away'",
          description:
            "Allow Webex to show others your 'Stepped away' status, mute your microphone, turn off your video and replace your video with a hot beverage icon when you're away from your camera for a while.",
          defaultChecked: false,
        },
      ],
      languageLabel: "Language",
      languages: [
        "English (USA)",
        "English (UK)",
        "Spanish (Spain)",
        "French (France)",
        "German (Germany)",
      ],
      translationLabel: "Translation language",
      translationPlaceholder: "Select a preferred language for translation",
      translationLanguages: ["English", "Spanish", "French", "German", "Japanese"],
    },
  },
  search: {
    title: "Search results",
    emptyPrompt: "Please type a few more characters to search.",
    heroTitle: "What can we help you find?",
    heroSubtitle:
      "You can search here for people, spaces, files and messages. Type what you're looking for and choose where you want us to look.",
  },
  aiAssistant: {
    title: "Cisco AI Assistant",
    greeting: "Hi. What can I help you do?",
    prompts: [
      "Schedule a meeting with @person",
      "Give me more info about [topic]",
    ],
    disclaimer: "AI can make mistakes, so check the responses.",
    placeholder: "Ask AI Assistant",
  },
};
