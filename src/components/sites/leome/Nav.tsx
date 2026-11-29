"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { LeomeSite } from "./types";
import { Chars, Signet, leomeHref } from "./primitives";

/**
 * `.nav-full` — a fixed bar (signet + wordmark left, "Menü" button right) and
 * the full-screen tile that wipes down with a clip-path when the burger is
 * pressed. Links slide up with a 5° tilt and a 50ms cascade; hovering one
 * dims the others to 15%.
 */
export function Nav({ site }: { site: LeomeSite }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav className="pointer-events-none fixed inset-0 z-[100] block" data-nav-open={open} aria-label="Navigation">
      {/* .nav-full__bar */}
      <div className="pointer-events-auto absolute z-[1] flex w-full items-center justify-between px-[2.5em] pt-[1.5em]">
        <div className="flex items-end gap-[0.75em] text-[13.5px]">
          <a href={leomeHref("/")} aria-label={`${site.name.first} ${site.name.amp} ${site.name.second}`} className="flex w-[5.75em] items-center justify-center no-underline">
            <Signet className="w-full" />
          </a>
          <div className="relative bottom-[-0.1em] text-[1.8em] leading-none tracking-[-0.02em]">
            {site.name.first} <span className="text-[0.8em]">{site.name.amp}</span>
            <br />
            {site.name.second}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="lm-chars-hover relative flex max-w-[12em] cursor-pointer items-center justify-center gap-[0.5em] py-0 pr-[0.75em] pl-[1em] text-[0.85em] leading-none text-[var(--lm-green-main)]"
        >
          <div className="lm-btn-bg" />
          <span className="relative leading-[1.3] tracking-[-0.02em] whitespace-nowrap">
            <Chars text={site.menuLabel} />
          </span>
          <div className="lm-burger relative flex h-[2.5em] w-[2.5em] items-center justify-center overflow-hidden">
            <div className="lm-burger-bar" />
            <div className="lm-burger-bar" />
            <div className="lm-burger-bar" />
          </div>
        </button>
      </div>

      {/* .nav-full__tile */}
      <div className="lm-nav-tile absolute top-0 left-0 flex h-full w-full flex-col items-start justify-center bg-[var(--lm-green-dark)] px-[var(--lm-container-padding)]">
        <div className="grid w-full grid-cols-2 items-center gap-4">
          <ul className="lm-nav-ul flex flex-col items-start justify-start p-0 m-0 list-none">
            {site.nav.map((item) => (
              <li key={item.label} className="lm-nav-li relative m-0 flex items-center justify-center overflow-hidden p-0">
                <a
                  href={leomeHref(item.href)}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "lm-nav-link lm-chars-hover inline-block px-[0.075em] text-[calc(3vw+3vh)] leading-[1.2] font-normal tracking-[-0.04em] no-underline",
                    item.current && "text-white",
                  )}
                >
                  <span className="relative block text-[calc(2.5vw+2.5vh)]">
                    <Chars text={item.label} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute bottom-0 left-0 flex w-full items-center justify-between px-[2.5em] pt-[2.25em] pb-[1.5em]">
          {site.navWords.map((w) => (
            <p key={w} className="relative m-0 text-[1em] opacity-50">
              {w}
            </p>
          ))}
        </div>
      </div>
    </nav>
  );
}
