import type { Metadata } from "next";
import { WebexApp } from "@/components/sites/video-conference/webex/WebexApp";
import type { WebexBannerVariant, WebexScreenId } from "@/components/sites/video-conference/webex/types";

export const metadata: Metadata = {
  title: "Meetings · Webex",
  description:
    "Webex web client workspace clone featuring Meetings, Unified Web Scheduler, Messaging, Calls, Teams, Search, Settings, and Cisco AI Assistant.",
};

interface WebexPageProps {
  searchParams: Promise<{ screen?: string }>;
}

export default async function WebexPage({ searchParams }: WebexPageProps) {
  const params = await searchParams;
  const s = params.screen;

  let initialScreen: WebexScreenId = "meetings";
  let initialMeetingsCollapsed = false;
  let initialJoinOpen = false;
  let initialAiOpen = false;
  let initialBanner: WebexBannerVariant = "none";

  if (s === "collapsed") {
    initialMeetingsCollapsed = true;
  } else if (s === "join") {
    initialJoinOpen = true;
  } else if (s === "ai") {
    initialAiOpen = true;
  } else if (s === "banner") {
    initialBanner = "info";
  } else if (
    s === "meetings" ||
    s === "schedule" ||
    s === "messaging" ||
    s === "calls" ||
    s === "teams" ||
    s === "settings" ||
    s === "search"
  ) {
    initialScreen = s;
  }

  return (
    <WebexApp
      initialScreen={initialScreen}
      initialMeetingsCollapsed={initialMeetingsCollapsed}
      initialJoinOpen={initialJoinOpen}
      initialAiOpen={initialAiOpen}
      initialBanner={initialBanner}
    />
  );
}
