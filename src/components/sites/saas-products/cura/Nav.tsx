"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { CuNav } from "./types";
import { Button, Logo } from "./primitives";

/**
 * `.nav_fixed > .navbar_component` — absolute over the hero, drops in at
 * 1.64s of the load timeline. Logo left; a white strip of links (the current
 * one carries the orange square) and the orange "Speak with us" button right.
 * Below 992px the strip becomes the fixed orange panel behind a hamburger.
 */
export function Nav({ data, animate = true }: { data: CuNav; animate?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="absolute inset-x-0 top-0 z-[50] min-h-[4.4rem]">
      <div className={cn("cu-pad flex min-h-[4.4rem] w-full items-center pt-[1.04rem] max-[767px]:min-h-16", animate && "cu-nav-in")}>
        <div className="mx-auto flex h-full w-full items-center justify-between">
          <a href="/cura" className="block w-full max-w-[5.63rem] text-black transition-colors max-[991px]:max-w-[4.95rem]" aria-label="CURA home">
            <Logo className="h-auto w-full" />
          </a>

          <nav className={cn("cu-nav-menu", open && "is-open")}>
            <div className="cu-nav-links">
              {data.links.map((l) => (
                <a key={l.label} href={l.href} className={cn("cu-nav-link", l.current && "is-current")}>
                  <span>{l.label}</span>
                </a>
              ))}
            </div>
            <div className="flex items-center gap-4 max-[991px]:mt-10 max-[991px]:flex-col max-[991px]:items-stretch">
              <Button link={data.cta} orange nav className="max-[991px]:[&_.cu-btn-border]:hidden max-[991px]:[&_.cu-btn-icon]:bg-[var(--cu-orange-200)] max-[991px]:[&_.cu-btn-inner]:bg-white max-[991px]:[&_.cu-btn-inner]:text-black" />
            </div>
            <div className="mt-11 hidden w-full items-start justify-between text-white max-[991px]:flex">
              <div className="text-[0.875rem] uppercase opacity-50">{data.connect.label}</div>
              <div className="flex flex-col gap-4">
                {data.connect.links.map((l) => (
                  <a key={l.label} href={l.href} className="cu-footer-link">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </nav>

          <button type="button" className={cn("cu-nav-burger", open && "is-open")} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </div>
  );
}
