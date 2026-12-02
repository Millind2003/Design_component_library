import React from "react";
import type { Metadata } from "next";
import { ZoomApp } from "@/components/sites/video-conference/zoom/ZoomApp";
import type { ZoomScreen } from "@/components/sites/video-conference/zoom/types";

export const metadata: Metadata = {
  title: "Zoom Workplace — Meetings, Chat, AI Companion & CTA Flows",
  description:
    "Pixel-faithful Zoom Web Workplace clone including live Meeting Room, Scheduler, Hub, Canvas, Whiteboards, Clips, Tasks, My Notes, and Pricing/Checkout CTAs.",
};

const VALID_SCREENS = new Set<ZoomScreen>([
  "home",
  "join",
  "schedule",
  "pmi-settings",
  "chat",
  "calendar",
  "contacts",
  "settings",
  "search",
  "upgrade",
  "checkout",
  "prejoin",
  "room",
  "room-participants",
  "room-chat",
  "room-host-tools",
  "room-settings",
  "hub",
  "recordings",
  "summaries",
  "scheduler",
  "canvas",
  "whiteboard",
  "clips",
  "tasks",
  "mynotes",
]);

export default async function ZoomPage({
  searchParams,
}: {
  searchParams: Promise<{ screen?: string }>;
}) {
  const params = await searchParams;
  const raw = params.screen;
  const initialScreen: ZoomScreen =
    raw && VALID_SCREENS.has(raw as ZoomScreen)
      ? (raw as ZoomScreen)
      : "home";

  return <ZoomApp key={initialScreen} initialScreen={initialScreen} />;
}
