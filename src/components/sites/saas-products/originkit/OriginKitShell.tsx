"use client";

import React, { useState } from "react";
import { Check, X } from "lucide-react";
import { OK_ASSETS } from "./data";

export function AppleIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 17 20" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.68 10.63c-.02-2.22 1.82-3.29 1.9-3.34-1.04-1.52-2.65-1.72-3.22-1.75-1.36-.14-2.67.81-3.36.81-.7 0-1.77-.79-2.92-.77-1.49.02-2.88.88-3.65 2.22-1.57 2.71-.4 6.72 1.12 8.91.75 1.07 1.63 2.28 2.8 2.24 1.13-.05 1.56-.73 2.93-.73 1.37 0 1.75.73 2.94.71 1.21-.02 1.98-1.09 2.72-2.17.86-1.25 1.21-2.47 1.23-2.53-.03-.01-2.36-.91-2.39-3.6zM11.47 4.08c.61-.75 1.03-1.78.92-2.82-.88.04-1.97.59-2.6 1.33-.56.65-1.06 1.7-.93 2.71.99.08 2-.5 2.61-1.22z" />
    </svg>
  );
}

export function DiscordIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 18" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.32 1.5A19.6 19.6 0 0 0 15.46 0a13.7 13.7 0 0 0-.62 1.28 18.2 18.2 0 0 0-5.68 0A13.7 13.7 0 0 0 8.54 0 19.6 19.6 0 0 0 3.68 1.5C.59 6.08-.25 10.55.17 14.96a19.8 19.8 0 0 0 6.02 3.04c.49-.67.92-1.38 1.29-2.12a12.7 12.7 0 0 1-2.03-.97c.17-.12.33-.25.49-.38 3.92 1.82 8.21 1.82 12.1 0 .16.13.32.26.49.38-.65.38-1.33.71-2.04.97.37.74.8 1.45 1.29 2.12a19.7 19.7 0 0 0 6.02-3.04c.49-5.11-.84-9.54-3.48-13.46zM8.02 12.23c-1.18 0-2.15-1.08-2.15-2.4 0-1.33.95-2.41 2.15-2.41 1.21 0 2.17 1.09 2.15 2.41 0 1.32-.95 2.4-2.15 2.4zm7.96 0c-1.18 0-2.15-1.08-2.15-2.4 0-1.33.95-2.41 2.15-2.41 1.21 0 2.17 1.09 2.15 2.41 0 1.32-.94 2.4-2.15 2.4z" />
    </svg>
  );
}

export function OriginKitHeader({
  onOpenInvite,
}: {
  onOpenInvite: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 bg-black/78 backdrop-blur-md border-b border-white/[0.06]">
      <div className="max-w-[1320px] h-full mx-auto px-5 md:px-8 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-ok-sans font-medium text-[15px] text-[#f7f7f7] tracking-[-0.02em] hover:opacity-90"
        >
          <img src={OK_ASSETS.logo} alt="OriginKit logo" className="w-6 h-6 object-contain" />
          <span>OriginKit</span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="OriginKit navigation"
          className="hidden md:flex items-center gap-7"
        >
          <a
            href="#showcase"
            className="font-ok-sans text-[14.5px] text-[#b7b7b8] hover:text-[#f7f7f7] transition-colors"
          >
            Showcase
          </a>
          <a
            href="#system"
            className="font-ok-sans text-[14.5px] text-[#b7b7b8] hover:text-[#f7f7f7] transition-colors"
          >
            Our system
          </a>
          <a
            href="https://discord.gg/kgGCR5b6gC"
            target="_blank"
            rel="noreferrer"
            className="font-ok-sans text-[14.5px] text-[#b7b7b8] hover:text-[#f7f7f7] transition-colors"
          >
            Join Discord
          </a>
          <button
            type="button"
            onClick={onOpenInvite}
            className="inline-flex items-center gap-2 h-[34px] px-3.5 rounded-[8px] bg-[#fcfcfc] hover:bg-[#e4e4e6] text-[#111112] font-ok-sans text-[14px] font-medium transition-colors cursor-pointer"
          >
            <AppleIcon className="w-3.5 h-3.5" />
            <span>Download for Mac</span>
          </button>
        </nav>

        {/* Mobile Two-Bar Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="md:hidden w-10 h-9 rounded-[10px] border border-[#2a2a2d] bg-[#141414] flex flex-col items-center justify-center gap-1.5 text-[#f7f7f7] cursor-pointer"
        >
          {menuOpen ? (
            <X className="w-4 h-4" />
          ) : (
            <>
              <span className="w-4 h-[1.5px] bg-[#f7f7f7] rounded-full" />
              <span className="w-4 h-[1.5px] bg-[#f7f7f7] rounded-full" />
            </>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen ? (
        <div className="md:hidden bg-[#0e0e10]/95 backdrop-blur-xl border-b border-[#2a2a2d] px-5 py-4 space-y-2">
          <a
            href="#showcase"
            onClick={() => setMenuOpen(false)}
            className="block py-2 font-ok-sans text-[15px] text-[#b7b7b8] hover:text-[#f7f7f7]"
          >
            Showcase
          </a>
          <a
            href="#system"
            onClick={() => setMenuOpen(false)}
            className="block py-2 font-ok-sans text-[15px] text-[#b7b7b8] hover:text-[#f7f7f7]"
          >
            Our system
          </a>
          <a
            href="https://discord.gg/kgGCR5b6gC"
            target="_blank"
            rel="noreferrer"
            className="block py-2 font-ok-sans text-[15px] text-[#b7b7b8] hover:text-[#f7f7f7]"
          >
            Join Discord
          </a>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenInvite();
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 h-10 rounded-[8px] bg-[#fcfcfc] text-[#111112] font-ok-sans text-[14px] font-medium cursor-pointer"
          >
            <AppleIcon className="w-3.5 h-3.5" />
            <span>Download for Mac</span>
          </button>
        </div>
      ) : null}
    </header>
  );
}

export function OriginKitFooter() {
  return (
    <footer className="bg-black border-t border-white/[0.06] py-6 px-5 md:px-8">
      <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-ok-sans text-[13px] tracking-[-0.005em] text-[#8a8a90]">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-[#b7b7b8]">OriginKit &copy; 2026</span>
          <span className="opacity-40">|</span>
          <span>Designed, built and published with OriginKit.</span>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://x.com/originkit"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#f7f7f7] transition-colors"
          >
            X
          </a>
          <a
            href="https://discord.gg/FWd9TpWfE2"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#f7f7f7] transition-colors"
          >
            Discord
          </a>
          <span className="opacity-30">|</span>
          <a
            href="mailto:support@originkit.dev"
            className="hover:text-[#f7f7f7] transition-colors"
          >
            support@originkit.dev
          </a>
        </div>
      </div>
    </footer>
  );
}

export function InviteModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = code.trim().toUpperCase();
    if (cleaned.length < 6) {
      setStatus("error");
      return;
    }
    setStatus("success");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ok-invite-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="ok-dialog-in w-full max-w-[480px] rounded-[20px] bg-[#161618] border border-[#2a2a2d] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
      >
        {/* Top vertical light beam header with centered app emblem */}
        <div className="relative h-36 flex items-center justify-center bg-[#0d0704] overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(90deg, rgba(255,173,47,0.08) 0px, rgba(253,90,30,0.42) 14px, rgba(255,220,160,0.55) 18px, rgba(20,10,5,0.85) 36px)",
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close invite modal"
            className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-lg bg-black/45 border border-white/15 text-[#f7f7f7] flex items-center justify-center hover:bg-black/75 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="relative z-10 w-16 h-16 rounded-2xl bg-[#18181b] border border-white/15 shadow-2xl flex items-center justify-center">
            <img src={OK_ASSETS.logo} alt="" className="w-8 h-8 object-contain" />
          </div>
        </div>

        {/* Overlapping Invite Badge */}
        <div className="flex justify-center -mt-3.5 relative z-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1a1a1c] border border-[#2e2e32] font-ok-sans text-[12px] font-medium text-[#e4e4e7]">
            <span className="w-2 h-2 rounded-full bg-[#fd5a1e]" />
            <span>Invite-only beta</span>
          </span>
        </div>

        {/* Body */}
        <div className="px-7 pt-5 pb-7 text-center">
          <h2
            id="ok-invite-title"
            className="font-ok-sans font-semibold text-[23px] tracking-[-0.02em] text-[#f7f7f7] mb-1.5"
          >
            OriginKit is invite only, for now.
          </h2>
          <p className="font-ok-sans text-[14px] text-[#8a8a90] leading-relaxed max-w-[30ch] mx-auto mb-5">
            Paste your invite code to start downloading the app.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.toUpperCase());
                setStatus("idle");
              }}
              placeholder="OK-XXXX-XXXX"
              aria-label="Invite code"
              className="w-full h-12 rounded-[10px] bg-[#101012] border border-[#3c3d3e] focus:border-[#ffad2f] focus:ring-2 focus:ring-[#ffad2f]/20 focus:outline-none text-center font-ok-mono text-[16px] tracking-[0.16em] uppercase text-[#f7f7f7] placeholder:text-[#55555d]"
            />

            {status === "error" ? (
              <p className="font-ok-sans text-xs text-[#fd5a1e]">
                Enter a valid invite code (e.g. OK-BETA-2026) to continue.
              </p>
            ) : null}

            {status === "success" ? (
              <div className="rounded-xl bg-[#0f2618] border border-[#22c55e]/35 p-3 flex items-center justify-center gap-2 font-ok-sans text-xs text-[#86efac]">
                <Check className="w-4 h-4 shrink-0" />
                <span>Code accepted — OriginKit-arm64.dmg queued for download.</span>
              </div>
            ) : null}

            <button
              type="submit"
              className="w-full h-11 rounded-[10px] bg-[#fcfcfc] hover:bg-[#e4e4e6] text-[#111112] font-ok-sans text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <AppleIcon className="w-3.5 h-3.5" />
              <span>Download for macOS</span>
            </button>
          </form>

          <p className="font-ok-mono text-[11px] text-[#8a8a90] mt-3">
            Needs a Mac with Apple silicon (M1 or later)
          </p>

          <div className="mt-6 pt-5 border-t border-[#2a2a2d] space-y-3">
            <p className="font-ok-sans text-[12px] text-[#8a8a90] leading-relaxed">
              <strong className="text-[#d4d4d8] font-medium">
                Don&apos;t have a code?
              </strong>{" "}
              Ask a friend who&apos;s already in the beta, or join our Discord,
              where we share new codes first.
            </p>
            <a
              href="https://discord.gg/FWd9TpWfE2"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[9px] bg-[#232327] hover:bg-[#2d2d32] border border-[#343438] font-ok-sans text-[13px] font-medium text-[#f7f7f7] transition-colors"
            >
              <DiscordIcon className="w-4 h-4 text-[#8ea1e1]" />
              <span>Join our Discord</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
