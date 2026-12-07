"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Menu, X } from "lucide-react";
import { FOOTER_COLUMNS, NAV_ITEMS, WISPR_PATHS } from "./data";
import { FlowWaveformMark, WavyButton } from "./effects";
import type { WisprTabId } from "./types";

interface WisprHeaderProps {
  activeTab: WisprTabId;
  onSelectTab: (tab: WisprTabId) => void;
  onOpenDownload: () => void;
}

export function WisprHeader({
  activeTab,
  onSelectTab,
  onOpenDownload,
}: WisprHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (tab: WisprTabId) => {
    setMobileMenuOpen(false);
    onSelectTab(tab);
  };

  return (
    <>
      {/* Top #034f46 Forest Announcement Strip */}
      <div className="w-full bg-[#034f46] text-[#ffffeb] px-4 py-2.5 text-center">
        <button
          type="button"
          onClick={() => handleNav("notetaker")}
          className="inline-flex items-center justify-center gap-2 font-wf-sans text-xs md:text-[13px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
        >
          <span className="px-2 py-0.5 rounded-full bg-[#ffa946] text-[#1a1a1a] font-wf-sans text-[10px] font-extrabold uppercase tracking-wider">
            New
          </span>
          <span>Get Notetaker in Flow on Mac, Windows, and iPhone</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </button>
      </div>

      {/* Centered Sticky Floating Pill Navbar (max-w-[57rem]) */}
      <header className="sticky top-4 z-50 px-4 md:px-6 pointer-events-none">
        <div className="max-w-[57rem] mx-auto pointer-events-auto">
          <nav
            aria-label="Wispr Flow primary navigation"
            className="flex items-center justify-between gap-2 md:gap-4 rounded-2xl md:rounded-[18px] bg-[#ffffeb]/95 backdrop-blur-md border-2 border-[#1a1a1a] px-3 py-2 md:px-4 md:py-2.5 shadow-[0_8px_24px_rgba(26,26,26,0.08)]"
          >
            {/* Brand mark */}
            <button
              type="button"
              onClick={() => handleNav("dictation")}
              className="flex items-center gap-2 font-wf-sans font-extrabold text-[17px] tracking-[-0.03em] text-[#1a1a1a] cursor-pointer shrink-0 pl-1"
            >
              <FlowWaveformMark color="#1a1a1a" className="w-5 h-5" />
              <span>Flow</span>
            </button>

            {/* Desktop Dictation | Notetaker Segmented Switcher + Links */}
            <div className="hidden md:flex items-center gap-1 lg:gap-2">
              <div
                role="tablist"
                aria-label="Core Flow products"
                className="inline-flex items-center rounded-xl bg-[#e4e4d0] p-1 border border-[#1a1a1a]/15"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "dictation"}
                  onClick={() => handleNav("dictation")}
                  className={`px-3 py-1.5 rounded-lg font-wf-sans text-[13px] font-semibold transition-all cursor-pointer ${
                    activeTab === "dictation"
                      ? "bg-[#ffffeb] text-[#1a1a1a] shadow-sm border border-[#1a1a1a]/15"
                      : "text-[#1a1a1a]/70 hover:text-[#1a1a1a]"
                  }`}
                >
                  Dictation
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "notetaker"}
                  onClick={() => handleNav("notetaker")}
                  className={`px-3 py-1.5 rounded-lg font-wf-sans text-[13px] font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    activeTab === "notetaker"
                      ? "bg-[#ffffeb] text-[#1a1a1a] shadow-sm border border-[#1a1a1a]/15"
                      : "text-[#1a1a1a]/70 hover:text-[#1a1a1a]"
                  }`}
                >
                  <span>Notetaker</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ffa946]" />
                </button>
              </div>

              <div className="flex items-center gap-1 pl-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`px-3 py-1.5 rounded-lg font-wf-sans text-[13px] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#1a1a1a] text-[#ffffeb]"
                          : "text-[#1a1a1a]/80 hover:bg-[#e4e4d0]/70 hover:text-[#1a1a1a]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right OS CTA + Mobile Menu Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <WavyButton
                label="Download for Mac"
                variant="lilac"
                size="sm"
                onClick={onOpenDownload}
                className="hidden sm:inline-flex"
                leadingIcon={
                  <img
                    src={WISPR_PATHS.appleDark}
                    alt=""
                    className="w-3.5 h-3.5 object-contain"
                  />
                }
              />

              <button
                type="button"
                onClick={() => setMobileMenuOpen((o) => !o)}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
                className="md:hidden w-9 h-9 rounded-lg border-2 border-[#1a1a1a] bg-[#f0d7ff] flex items-center justify-center text-[#1a1a1a] cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </nav>

          {/* Mobile dropdown drawer */}
          {mobileMenuOpen ? (
            <div className="md:hidden mt-2 rounded-2xl bg-[#ffffeb] border-2 border-[#1a1a1a] p-4 shadow-xl space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleNav("dictation")}
                  className={`py-2.5 px-3 rounded-xl font-wf-sans text-sm font-semibold border border-[#1a1a1a]/20 cursor-pointer ${
                    activeTab === "dictation"
                      ? "bg-[#1a1a1a] text-[#ffffeb]"
                      : "bg-[#e4e4d0] text-[#1a1a1a]"
                  }`}
                >
                  Dictation
                </button>
                <button
                  type="button"
                  onClick={() => handleNav("notetaker")}
                  className={`py-2.5 px-3 rounded-xl font-wf-sans text-sm font-semibold border border-[#1a1a1a]/20 cursor-pointer ${
                    activeTab === "notetaker"
                      ? "bg-[#1a1a1a] text-[#ffffeb]"
                      : "bg-[#e4e4d0] text-[#1a1a1a]"
                  }`}
                >
                  Notetaker
                </button>
              </div>
              <div className="flex flex-col gap-1 pt-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`w-full text-left py-2.5 px-3 rounded-xl font-wf-sans text-sm font-semibold cursor-pointer ${
                      activeTab === item.id
                        ? "bg-[#f0d7ff] text-[#1a1a1a] border border-[#1a1a1a]"
                        : "text-[#1a1a1a] hover:bg-[#e4e4d0]/70"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="pt-2">
                <WavyButton
                  label="Download Flow free"
                  variant="lilac"
                  size="md"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenDownload();
                  }}
                  className="w-full"
                />
              </div>
            </div>
          ) : null}
        </div>
      </header>
    </>
  );
}

export function WisprFooter({
  onSelectTab,
  onOpenDownload,
}: {
  onSelectTab: (tab: WisprTabId) => void;
  onOpenDownload: () => void;
}) {
  return (
    <footer className="bg-[#ffffeb] text-[#1a1a1a] pt-16 pb-10 md:pt-20 md:pb-12 border-t border-[#1a1a1a]/10">
      <div className="max-w-[78rem] mx-auto px-5 md:px-10">
        {/* Top PRODUCTS 2-card showcase */}
        <div className="mb-14">
          <div className="font-wf-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1a1a1a]/60 mb-4">
            PRODUCTS
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <button
              type="button"
              onClick={() => onSelectTab("dictation")}
              className="group text-left rounded-[24px] bg-[#e4e4d0] border-2 border-[#1a1a1a]/15 hover:border-[#1a1a1a] p-6 md:p-7 flex items-center justify-between gap-4 transition-all cursor-pointer"
            >
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#1a1a1a] text-[#ffffeb] font-wf-mono text-[10px] font-bold uppercase tracking-wider mb-3">
                  Core App
                </span>
                <h3 className="font-wf-display text-3xl leading-none mb-2">
                  Flow Dictation
                </h3>
                <p className="font-wf-sans text-sm text-[#1a1a1a]/75 max-w-[26ch]">
                  Write 4x faster in every desktop and mobile app with natural speech.
                </p>
              </div>
              <img
                src={WISPR_PATHS.wdBorder}
                alt="Flow Dictation interface"
                className="w-24 h-24 object-contain shrink-0 group-hover:scale-105 transition-transform"
              />
            </button>

            <button
              type="button"
              onClick={() => onSelectTab("notetaker")}
              className="group text-left rounded-[24px] bg-[#e4e4d0] border-2 border-[#1a1a1a]/15 hover:border-[#1a1a1a] p-6 md:p-7 flex items-center justify-between gap-4 transition-all cursor-pointer"
            >
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#ffa946] text-[#1a1a1a] font-wf-mono text-[10px] font-bold uppercase tracking-wider mb-3">
                  New
                </span>
                <h3 className="font-wf-display text-3xl leading-none mb-2">
                  Flow Notetaker
                </h3>
                <p className="font-wf-sans text-sm text-[#1a1a1a]/75 max-w-[26ch]">
                  Bot-free meeting capture, speaker transcripts, and instant Ask AI recaps.
                </p>
              </div>
              <img
                src={WISPR_PATHS.notetakerCard}
                alt="Flow Notetaker card"
                className="w-24 h-24 rounded-xl object-cover shrink-0 border border-[#1a1a1a]/15 group-hover:scale-105 transition-transform"
              />
            </button>
          </div>
        </div>

        {/* 4-column Sitemap */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-b border-[#1a1a1a]/15">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <div className="font-wf-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1a1a1a]/55 mb-4">
                {col.heading}
              </div>
              <ul className="space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => {
                        if (item.label.startsWith("Download")) {
                          onOpenDownload();
                        } else {
                          onSelectTab(item.tab);
                        }
                      }}
                      className="font-wf-sans text-[14px] font-medium text-[#1a1a1a]/85 hover:text-[#1a1a1a] hover:underline text-left cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Edge-to-Edge Signature Flow Wordmark */}
        <div className="py-10 md:py-14">
          <img
            src={WISPR_PATHS.footerWordmark}
            alt="Flow"
            className="w-full h-auto max-h-[210px] object-contain"
          />
        </div>

        {/* Bottom Copyright & Compliance Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-xs font-wf-sans text-[#1a1a1a]/65">
          <p>© 2026 Wispr AI Inc. Voice-to-text built for natural writing.</p>
          <div className="flex items-center gap-4">
            <span>SOC 2 Type II</span>
            <span>·</span>
            <span>ISO 27001</span>
            <span>·</span>
            <span>HIPAA Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function DownloadModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [selectedOs, setSelectedOs] = useState<"Mac" | "Windows" | "iPhone" | "Android">("Mac");
  const [confirmed, setConfirmed] = useState(false);

  if (!open) return null;

  const platforms: Array<{
    id: "Mac" | "Windows" | "iPhone" | "Android";
    spec: string;
    icon: string;
  }> = [
    { id: "Mac", spec: "Apple Silicon & Intel · macOS 13+", icon: WISPR_PATHS.appleDark },
    { id: "Windows", spec: "Windows 10 & 11 (x64)", icon: WISPR_PATHS.windowsIcon },
    { id: "iPhone", spec: "iOS 17+ System Keyboard", icon: WISPR_PATHS.appleDark },
    { id: "Android", spec: "Android 12+ Voice Keyboard", icon: WISPR_PATHS.androidIcon },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wf-download-title"
      className="fixed inset-0 z-[100] bg-[#1a1a1a]/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[28px] bg-[#ffffeb] text-[#1a1a1a] border-2 border-[#1a1a1a] p-6 md:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f0d7ff] border border-[#1a1a1a] font-wf-mono text-[11px] font-bold uppercase mb-2">
              Free 2,000 words / week
            </span>
            <h2 id="wf-download-title" className="font-wf-display text-4xl leading-none">
              Get Wispr Flow
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download modal"
            className="w-9 h-9 rounded-full border-2 border-[#1a1a1a] flex items-center justify-center hover:bg-[#e4e4d0] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mb-6">
          {platforms.map((os) => (
            <button
              key={os.id}
              type="button"
              onClick={() => {
                setSelectedOs(os.id);
                setConfirmed(false);
              }}
              className={`rounded-2xl p-3.5 text-left border-2 transition-all cursor-pointer ${
                selectedOs === os.id
                  ? "bg-[#e4e4d0] border-[#1a1a1a]"
                  : "bg-white/60 border-[#1a1a1a]/15 hover:border-[#1a1a1a]/40"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <img src={os.icon} alt="" className="w-4 h-4 object-contain" />
                <span className="font-wf-sans font-bold text-sm">{os.id}</span>
              </div>
              <div className="font-wf-sans text-[11px] text-[#1a1a1a]/70">
                {os.spec}
              </div>
            </button>
          ))}
        </div>

        {confirmed ? (
          <div className="rounded-2xl bg-[#034f46] text-[#ffffeb] p-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#35e095] text-[#1a1a1a] flex items-center justify-center shrink-0">
              <Check className="w-4 h-4" />
            </span>
            <div>
              <div className="font-wf-sans font-bold text-sm">
                Installer package queued for {selectedOs}
              </div>
              <div className="font-wf-sans text-xs text-[#ffffeb]/80">
                Sign in after install to sync your custom dictionary and snippets across devices.
              </div>
            </div>
          </div>
        ) : (
          <WavyButton
            label={`Download Flow for ${selectedOs}`}
            variant="lilac"
            size="lg"
            onClick={() => setConfirmed(true)}
            className="w-full"
          />
        )}
      </div>
    </div>
  );
}
