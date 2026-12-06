"use client";

import React, { useState, useSyncExternalStore } from "react";
import { AboutView } from "./AboutView";
import { PROJECT_DETAILS, PROJECTS } from "./data";
import { HomeView } from "./HomeView";
import { PhotographyView } from "./PhotographyView";
import { ProjectDetailView } from "./ProjectDetailView";
import { SpaceDotsView } from "./SpaceDotsView";
import { gahanSound } from "./sound";
import type { CarouselEffectId, GahanPageId } from "./types";

interface GahanAppProps {
  initialPage?: GahanPageId;
  initialEffect?: CarouselEffectId;
}

const subscribeSound = (cb: () => void) => gahanSound.subscribe(cb);
const getSoundSnapshot = () => gahanSound.isEnabled();
const getServerSoundSnapshot = () => false;

export function GahanApp({
  initialPage = "home",
  initialEffect = "stretch",
}: GahanAppProps) {
  const [page, setPage] = useState<GahanPageId>(initialPage);
  const [effect, setEffect] = useState<CarouselEffectId>(initialEffect);
  const soundOn = useSyncExternalStore(
    subscribeSound,
    getSoundSnapshot,
    getServerSoundSnapshot
  );
  const [returningSlug, setReturningSlug] = useState<string | null>(null);

  const toggleSound = () => {
    const next = !gahanSound.isEnabled();
    gahanSound.setEnabled(next);
    if (next) gahanSound.play("tab-select");
  };

  const handleNavigate = (nextPage: GahanPageId, fromSlug?: string) => {
    if (nextPage === "home" && page !== "home") {
      setReturningSlug(page);
    } else if (fromSlug) {
      setReturningSlug(fromSlug);
    }
    setPage(nextPage);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0 });
      const url = new URL(window.location.href);
      if (nextPage === "home") url.searchParams.delete("page");
      else url.searchParams.set("page", nextPage);
      window.history.replaceState({}, "", url.toString());
    }
  };

  const handleEffectChange = (nextEffect: CarouselEffectId) => {
    setEffect(nextEffect);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (nextEffect === "stretch") url.searchParams.delete("effect");
      else url.searchParams.set("effect", nextEffect);
      window.history.replaceState({}, "", url.toString());
    }
  };

  if (page === "about") {
    return (
      <AboutView
        soundOn={soundOn}
        onToggleSound={toggleSound}
        onNavigate={(next) => handleNavigate(next)}
      />
    );
  }

  if (page === "photography") {
    return (
      <PhotographyView
        soundOn={soundOn}
        onToggleSound={toggleSound}
        onNavigate={(next) => handleNavigate(next)}
      />
    );
  }

  if (page === "spacedots") {
    return <SpaceDotsView onNavigate={(next) => handleNavigate(next)} />;
  }

  if (page === "arkade" || page === "audioviz" || page === "polls" || page === "circles") {
    return (
      <ProjectDetailView
        project={PROJECT_DETAILS[page]}
        soundOn={soundOn}
        onToggleSound={toggleSound}
        onNavigate={(next) => handleNavigate(next)}
      />
    );
  }

  const returnIdx = returningSlug
    ? Math.max(
        0,
        PROJECTS.findIndex((p) => p.slug === returningSlug)
      )
    : 0;

  return (
    <HomeView
      effect={effect}
      onEffectChange={handleEffectChange}
      initialCardIndex={returnIdx}
      returning={returningSlug !== null}
      soundOn={soundOn}
      onToggleSound={toggleSound}
      onNavigate={handleNavigate}
    />
  );
}
