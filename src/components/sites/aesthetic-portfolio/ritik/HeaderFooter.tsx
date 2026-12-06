"use client";

import React, { useState } from "react";
import { ScrambleText } from "./effects";
import { CloseIcon, HeartIcon, MenuIcon } from "./icons";
import { CONTACT_MAILTO, LINKEDIN_URL, RESUME_URL } from "./data";
import { MuteToggle } from "./PixelScene";
import type { RitikPageId } from "./types";

interface HeaderNavProps {
  activePage: RitikPageId;
  onNavigate: (page: RitikPageId, hash?: string) => void;
}

export function HeaderNav({ activePage, onNavigate }: HeaderNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navClick = (page: RitikPageId, hash?: string) => {
    setDrawerOpen(false);
    onNavigate(page, hash);
  };

  const linkCls = (isActive: boolean) =>
    `inline-block cursor-pointer py-2 text-[1.25rem] transition-colors duration-150 ${
      isActive
        ? "text-[var(--rg-ink)] font-medium"
        : "text-[var(--rg-casebody)] hover:text-[var(--rg-ink)]"
    }`;

  return (
    <header className="relative z-40 mx-auto w-full max-w-6xl px-5 pt-6 pb-2 sm:px-8 lg:pb-0">
      <div className="flex items-center justify-between gap-x-6">
        <button
          type="button"
          onClick={() => navClick("home")}
          className="inline-block cursor-pointer py-2 text-left text-[1.25rem] text-[var(--rg-ink)]"
        >
          <ScrambleText label="Ritik Goyal" />
        </button>

        <nav aria-label="Primary" className="hidden items-baseline gap-x-9 lg:flex">
          <button
            type="button"
            onClick={() => navClick("work")}
            className={linkCls(activePage === "work")}
          >
            <ScrambleText label="Work" />
          </button>
          <button
            type="button"
            onClick={() => navClick("home", "how-i-work")}
            className={linkCls(false)}
          >
            <ScrambleText label="How I Work" />
          </button>
          <button
            type="button"
            onClick={() => navClick("ai")}
            className={linkCls(activePage === "ai")}
          >
            <ScrambleText label="AI" />
          </button>
          <button
            type="button"
            onClick={() => navClick("about")}
            className={linkCls(activePage === "about")}
          >
            <ScrambleText label="About" />
          </button>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={linkCls(false)}
          >
            <ScrambleText label="Resume" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-2 text-[1.25rem] text-[var(--rg-casebody)]"
          >
            <ScrambleText label="Resume" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-10 cursor-pointer items-center justify-center text-[var(--rg-ink)]"
          >
            {drawerOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="mt-4 border-t border-[var(--rg-hairline)] bg-[var(--rg-paper)] py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => navClick("work")}
              className="py-1.5 text-left text-[1.25rem] text-[var(--rg-ink)]"
            >
              Work
            </button>
            <button
              type="button"
              onClick={() => navClick("home", "how-i-work")}
              className="py-1.5 text-left text-[1.25rem] text-[var(--rg-ink)]"
            >
              How I Work
            </button>
            <button
              type="button"
              onClick={() => navClick("ai")}
              className="py-1.5 text-left text-[1.25rem] text-[var(--rg-ink)]"
            >
              AI
            </button>
            <button
              type="button"
              onClick={() => navClick("about")}
              className="py-1.5 text-left text-[1.25rem] text-[var(--rg-ink)]"
            >
              About
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter({ showMute = true }: { showMute?: boolean }) {
  return (
    <footer
      data-site-footer="true"
      className="mt-0 w-full border-t border-[var(--rg-hairline)]"
    >
      <div className="flex flex-col gap-3 px-5 py-5 text-[1.0625rem] text-[var(--rg-casebody)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="tracking-[0.08em] uppercase">
          Designed + coded with <HeartIcon />
          <span className="sr-only">love</span> by Ritik
        </p>
        <div className="flex items-center gap-6 sm:gap-8">
          <nav aria-label="Elsewhere" className="flex gap-6 sm:gap-8">
            <a
              href={CONTACT_MAILTO}
              className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--rg-ink)] sm:min-h-0 sm:py-1"
            >
              <ScrambleText label="Email" />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--rg-ink)] sm:min-h-0 sm:py-1"
            >
              <ScrambleText label="LinkedIn" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--rg-ink)] sm:min-h-0 sm:py-1"
            >
              <ScrambleText label="Resume" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
          {showMute && <MuteToggle />}
        </div>
      </div>
    </footer>
  );
}
