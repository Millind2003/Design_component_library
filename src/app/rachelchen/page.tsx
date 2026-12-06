import React from "react";
import type { Metadata } from "next";
import { RachelChenApp } from "@/components/sites/aesthetic-portfolio/rachel-chen/RachelChenApp";
import type { RachelPageId } from "@/components/sites/aesthetic-portfolio/rachel-chen/types";

export const metadata: Metadata = {
  title: "Rachel Chen — Aesthetic Portfolio",
  description:
    "Product designer who builds for fun — Work, Fun, Guestbook Notes, About, RacheLLM, and Case Studies (OpenAI x Hardware, Notion, Figma).",
};

const VALID_PAGES = new Set<RachelPageId>([
  "work",
  "fun",
  "notes",
  "about",
  "openai",
  "notion",
  "figma",
]);

export default async function RachelChenPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const raw = params.page;
  const initialPage: RachelPageId =
    raw && VALID_PAGES.has(raw as RachelPageId)
      ? (raw as RachelPageId)
      : "work";

  return <RachelChenApp key={initialPage} initialPage={initialPage} />;
}
