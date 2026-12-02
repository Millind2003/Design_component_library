import React from "react";
import type { Metadata } from "next";
import { LarkApp } from "@/components/sites/video-conference/lark/LarkApp";
import type { LarkScreen } from "@/components/sites/video-conference/lark/types";

export const metadata: Metadata = {
  title: "Lark — Messenger, Meetings, Docs & Calendar",
  description:
    "Pixel-faithful Universe Design clone of Lark Web workspace and live Video Conferencing room.",
};

const VALID_SCREENS = new Set<LarkScreen>([
  "messenger",
  "messenger-chat",
  "edit-filter",
  "chat-settings",
  "meetings",
  "prejoin",
  "room",
  "room-details",
  "room-participants",
  "room-chat",
  "room-settings",
  "calendar",
  "docs",
  "drive",
  "templates",
  "contacts",
  "tasks",
  "search",
]);

export default async function LarkPage({
  searchParams,
}: {
  searchParams: Promise<{ screen?: string }>;
}) {
  const params = await searchParams;
  const raw = params.screen;
  const initialScreen: LarkScreen =
    raw && VALID_SCREENS.has(raw as LarkScreen)
      ? (raw as LarkScreen)
      : "messenger-chat";

  return <LarkApp initialScreen={initialScreen} />;
}
