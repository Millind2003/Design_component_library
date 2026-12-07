"use client";

import React, { useState, useSyncExternalStore } from "react";
import { HomeSections } from "./HomeSections";
import { BusinessView, LabView, NotetakerView, PricingView } from "./SubPages";
import type { WisprTabId } from "./types";
import { DownloadModal, WisprFooter, WisprHeader } from "./WisprShell";

const VALID_TABS = new Set<WisprTabId>([
  "dictation",
  "notetaker",
  "business",
  "pricing",
  "lab",
]);

function readTabFromLocation(): WisprTabId {
  if (typeof window === "undefined") return "dictation";
  const raw = new URLSearchParams(window.location.search).get("tab");
  if (raw && VALID_TABS.has(raw as WisprTabId)) {
    return raw as WisprTabId;
  }
  return "dictation";
}

function subscribeToTabChange(callback: () => void): () => void {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

export function WisprFlowApp() {
  const activeTab = useSyncExternalStore(
    subscribeToTabChange,
    readTabFromLocation,
    () => "dictation" as WisprTabId
  );
  const [downloadOpen, setDownloadOpen] = useState(false);

  const handleSelectTab = (tab: WisprTabId) => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (tab === "dictation") {
        url.searchParams.delete("tab");
      } else {
        url.searchParams.set("tab", tab);
      }
      window.history.pushState({}, "", url.toString());
      window.dispatchEvent(new PopStateEvent("popstate"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="wf-root min-h-screen flex flex-col overflow-x-clip">
      <WisprHeader
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenDownload={() => setDownloadOpen(true)}
      />

      <main className="flex-1">
        {activeTab === "dictation" ? (
          <HomeSections
            onOpenDownload={() => setDownloadOpen(true)}
            onGoPricing={() => handleSelectTab("pricing")}
          />
        ) : null}

        {activeTab === "notetaker" ? (
          <NotetakerView onOpenDownload={() => setDownloadOpen(true)} />
        ) : null}

        {activeTab === "business" ? (
          <BusinessView
            onOpenDownload={() => setDownloadOpen(true)}
            onGoPricing={() => handleSelectTab("pricing")}
          />
        ) : null}

        {activeTab === "pricing" ? (
          <PricingView onOpenDownload={() => setDownloadOpen(true)} />
        ) : null}

        {activeTab === "lab" ? (
          <LabView onOpenDownload={() => setDownloadOpen(true)} />
        ) : null}
      </main>

      <WisprFooter
        onSelectTab={handleSelectTab}
        onOpenDownload={() => setDownloadOpen(true)}
      />

      <DownloadModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
      />
    </div>
  );
}
