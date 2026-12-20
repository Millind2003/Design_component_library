"use client";

import React, { useState, useSyncExternalStore } from "react";
import { HomeSections } from "./HomeSections";
import {
  AboutView,
  GiftCardView,
  HeadspaView,
  LocationView,
  PolicyView,
  ServicesDrinksView,
} from "./SubPages";
import type { VenetianPageId } from "./types";
import {
  BookingModal,
  VenetianFooter,
  VenetianHeader,
} from "./VenetianShell";

const VALID_PAGES = new Set<VenetianPageId>([
  "home",
  "about",
  "services",
  "headspa",
  "location",
  "gift-card",
  "policy",
]);

function readPageFromLocation(): VenetianPageId {
  if (typeof window === "undefined") return "home";
  const raw = new URLSearchParams(window.location.search).get("page");
  if (raw && VALID_PAGES.has(raw as VenetianPageId)) {
    return raw as VenetianPageId;
  }
  return "home";
}

function subscribePageChange(cb: () => void): () => void {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
}

export function VenetianSpaApp() {
  const activePage = useSyncExternalStore(
    subscribePageChange,
    readPageFromLocation,
    () => "home" as VenetianPageId
  );
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleSelectPage = (page: VenetianPageId) => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (page === "home") {
        url.searchParams.delete("page");
      } else {
        url.searchParams.set("page", page);
      }
      window.history.pushState({}, "", url.toString());
      window.dispatchEvent(new PopStateEvent("popstate"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="vs-root min-h-screen flex flex-col overflow-x-clip">
      <VenetianHeader
        activePage={activePage}
        onSelectPage={handleSelectPage}
        onOpenBooking={() => setBookingOpen(true)}
      />

      <main className="flex-1">
        {activePage === "home" ? (
          <HomeSections
            onSelectPage={handleSelectPage}
            onOpenBooking={() => setBookingOpen(true)}
          />
        ) : null}

        {activePage === "about" ? (
          <AboutView onOpenBooking={() => setBookingOpen(true)} />
        ) : null}

        {activePage === "services" ? (
          <ServicesDrinksView
            onSelectPage={handleSelectPage}
            onOpenBooking={() => setBookingOpen(true)}
          />
        ) : null}

        {activePage === "headspa" ? (
          <HeadspaView onOpenBooking={() => setBookingOpen(true)} />
        ) : null}

        {activePage === "location" ? (
          <LocationView onOpenBooking={() => setBookingOpen(true)} />
        ) : null}

        {activePage === "gift-card" ? (
          <GiftCardView onOpenBooking={() => setBookingOpen(true)} />
        ) : null}

        {activePage === "policy" ? <PolicyView /> : null}
      </main>

      <VenetianFooter onSelectPage={handleSelectPage} />

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
