"use client";

import React, { useCallback, useRef, useSyncExternalStore } from "react";
import { ClickSparkLayer, HoverCursor, TldrProvider } from "./effects";
import { HeaderNav, SiteFooter } from "./HeaderFooter";
import { HomeView } from "./HomeView";
import { PixelSceneBand } from "./PixelScene";
import { AboutView, AiView, CaseStudyView, WorkView } from "./SubViews";
import type { RitikPageId, WorkCategoryFilter } from "./types";

const VALID_PAGES = new Set<RitikPageId>([
  "home",
  "work",
  "ai",
  "about",
  "photon-pulse",
  "sana",
  "shifu-ventures-site",
  "shifu-foundation-site",
  "map-rig",
  "copy-agent",
  "deck-skill",
  "consistency-guard",
  "shaping-3d",
  "novo-cinemas",
  "pitch-decks",
  "shifu-den",
  "youngun",
  "shifu-office-and-brand",
]);

function readPageFromSearch(): RitikPageId {
  if (typeof window === "undefined") return "home";
  const p = new URLSearchParams(window.location.search).get("page");
  if (p && VALID_PAGES.has(p as RitikPageId)) return p as RitikPageId;
  return "home";
}

function readFilterFromSearch(): WorkCategoryFilter {
  if (typeof window === "undefined") return "all";
  const f = new URLSearchParams(window.location.search).get("filter");
  if (
    f === "all" ||
    f === "product-design" ||
    f === "website-design" ||
    f === "others"
  ) {
    return f;
  }
  return "all";
}

const SERVER_HOME: RitikPageId = "home";
const SERVER_ALL: WorkCategoryFilter = "all";

const navListeners = new Set<() => void>();

function subscribeNav(listener: () => void): () => void {
  navListeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    navListeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

function notifyNav(): void {
  for (const fn of navListeners) fn();
}

export function RitikApp() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const page = useSyncExternalStore(
    subscribeNav,
    readPageFromSearch,
    () => SERVER_HOME
  );
  const workFilter = useSyncExternalStore(
    subscribeNav,
    readFilterFromSearch,
    () => SERVER_ALL
  );

  const syncUrl = useCallback(
    (nextPage: RitikPageId, nextFilter: WorkCategoryFilter) => {
      if (typeof window === "undefined") return;
      const url = new URL(window.location.href);
      if (nextPage === "home") url.searchParams.delete("page");
      else url.searchParams.set("page", nextPage);
      if (nextPage === "work" && nextFilter !== "all") {
        url.searchParams.set("filter", nextFilter);
      } else {
        url.searchParams.delete("filter");
      }
      window.history.pushState({}, "", url.toString());
      notifyNav();
    },
    []
  );

  const navigate = useCallback(
    (nextPage: RitikPageId, hash?: string) => {
      syncUrl(nextPage, workFilter);
      requestAnimationFrame(() => {
        if (hash) {
          const id = hash.startsWith("#") ? hash.slice(1) : hash;
          const el =
            document.getElementById(id) || document.getElementById(`rg-${id}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    },
    [syncUrl, workFilter]
  );

  const handleFilterChange = useCallback(
    (f: WorkCategoryFilter) => {
      syncUrl("work", f);
    },
    [syncUrl]
  );

  const isPixelBandVisible = page === "home" || page === "ai";

  return (
    <div
      ref={rootRef}
      className="rg-root min-h-screen overflow-x-clip bg-[var(--rg-paper)] text-[var(--rg-ink)] font-rg-body antialiased selection:bg-[var(--rg-accent)] selection:text-[var(--rg-paper)]"
    >
      <ClickSparkLayer />
      <HoverCursor containerRef={rootRef} />

      <TldrProvider>
        <div className="flex min-h-screen flex-col">
          <HeaderNav activePage={page} onNavigate={navigate} />

          <main className="flex-1">
            {page === "home" && <HomeView onNavigate={navigate} />}
            {page === "work" && (
              <WorkView
                activeFilter={workFilter}
                onFilterChange={handleFilterChange}
                onNavigate={navigate}
              />
            )}
            {page === "ai" && <AiView onNavigate={navigate} />}
            {page === "about" && <AboutView />}
            {page !== "home" &&
              page !== "work" &&
              page !== "ai" &&
              page !== "about" && (
                <CaseStudyView pageId={page} onNavigate={navigate} />
              )}
          </main>

          {page === "home" && <PixelSceneBand variant="birds" />}
          {page === "ai" && <PixelSceneBand variant="future" />}

          <SiteFooter showMute={isPixelBandVisible} />
        </div>
      </TldrProvider>
    </div>
  );
}
