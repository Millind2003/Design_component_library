"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { NoonBanner, NoonLink } from "./types";
import { noonAssets, noonHref } from "./primitives";

type Props = {
  banner: NoonBanner;
  menu: NoonLink[];
  mobileMenu: NoonLink[];
  accountLabel: string;
  bagLabel: string;
  onOpenBag?: () => void;
};

/**
 * The fixed shipping banner + the fixed header (critical.css). The header is
 * a 2-column grid (3 at ≥1024px) so the CTAs always sit in the last column;
 * both nav pills only appear from 720px. The logo and burger are SVG masks so
 * the hero can recolour them on mobile through
 * `--nw-header-icon-color-home-mobile`.
 */
export function Header({ banner, menu, mobileMenu, accountLabel, bagLabel, onOpenBag }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("overflow-hidden", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.classList.remove("overflow-hidden");
    };
  }, [open]);

  const highlight = menu.find((m) => m.highlight);
  const rest = menu.filter((m) => !m.highlight);

  return (
    <>
      {/* .banner */}
      <div
        className="fixed inset-x-0 top-0 z-20 flex h-[var(--nw-banner-h)] items-center overflow-hidden"
        style={{
          backgroundColor: banner.background,
          color: banner.color,
          ["--nw-banner-speed" as string]: banner.speed,
        }}
      >
        {[0, 1, 2, 3].map((i) => (
          <p key={i} className="nw-banner-text" aria-hidden={i > 0}>
            {banner.text}
          </p>
        ))}
      </div>

      {/* .header */}
      <header className="fixed top-[var(--nw-header-top)] left-0 z-[15] grid h-[var(--nw-header-h)] w-full grid-cols-2 items-center gap-[10px] px-5 md:px-[30px] lg:grid-cols-3">
        <div className="flex items-center gap-[23px]">
          <a href={noonHref("/")} aria-label="NOON">
            <span
              role="img"
              aria-label="NOON WORLD"
              className="nw-header-icon h-[18px] w-[155px] min-w-[120px] md:h-[22px] md:w-[189px] md:min-w-[189px]"
              style={{ maskImage: `url(${noonAssets.logo})`, WebkitMaskImage: `url(${noonAssets.logo})` }}
            />
          </a>
          <div className="flex items-center gap-2">
            {highlight && (
              <nav
                aria-label="Featured"
                className="hidden h-[30px] items-center rounded-[14px] bg-[#472020] px-[14px] min-[720px]:flex"
              >
                <a
                  href={noonHref(highlight.href)}
                  className="nw-ui inline-flex items-center gap-[6px] text-[11px] leading-[14px] font-semibold whitespace-nowrap text-white transition-opacity hover:opacity-60"
                >
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 flex-none bg-current"
                    style={{
                      maskImage: `url(${noonAssets.snowflake})`,
                      WebkitMaskImage: `url(${noonAssets.snowflake})`,
                      maskSize: "contain",
                      maskRepeat: "no-repeat",
                      maskPosition: "center",
                    }}
                  />
                  {highlight.label}
                </a>
              </nav>
            )}
            <nav
              aria-label="Main"
              className="hidden h-8 items-center gap-4 rounded-[12px] bg-[var(--nw-gray-light-60)] px-4 py-[3px] min-[720px]:flex"
            >
              {rest.map((m) => (
                <a
                  key={m.href}
                  href={noonHref(m.href)}
                  className="nw-ui text-[12px] leading-[14px] font-semibold whitespace-nowrap text-[var(--nw-charcoal-dark)] transition-opacity hover:opacity-60"
                >
                  {m.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <nav aria-label="Account and bag" className="col-[-2] flex items-center justify-end">
          <button
            type="button"
            className="flex items-center md:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <span
              className="nw-header-icon h-6 w-6"
              style={{ maskImage: `url(${noonAssets.menu})`, WebkitMaskImage: `url(${noonAssets.menu})` }}
            />
          </button>
          <a href={noonHref("/account")} className="nw-pill mr-2 hidden md:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={noonAssets.snowflake} alt="" width={14} height={14} />
            {accountLabel}
          </a>
          <button
            type="button"
            className="nw-pill nw-header-bag bg-transparent md:bg-[var(--nw-gray-light-60)]"
            onClick={onOpenBag}
          >
            <span>
              {bagLabel} (<span>0</span>)
            </span>
          </button>
        </nav>
      </header>

      {/* #mobile-menu — the glass drawer */}
      <div
        className={cn("nw-drawer nw-drawer--glass", open && "is-open")}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
      >
        <button
          type="button"
          className="nw-drawer__backdrop"
          tabIndex={-1}
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
        <div className="nw-drawer__panel">
          <div className="flex h-[70px] flex-shrink-0 items-center justify-between px-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={noonAssets.logo} alt="NOON" width={155} height={18} className="h-[18px] w-[155px]" />
            <button
              type="button"
              className="w-6 opacity-80 hover:opacity-100"
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={noonAssets.close} alt="" width={24} height={24} />
            </button>
          </div>
          <nav className="flex flex-col pt-10">
            {mobileMenu.map((m) => (
              <a
                key={m.label}
                href={noonHref(m.href)}
                className={cn(
                  "nw-ui ml-5 text-[20px] leading-[50px] font-semibold tracking-[-0.05em] text-[var(--nw-text)]",
                  m.highlight && "inline-flex items-center gap-[6px]",
                )}
                onClick={() => setOpen(false)}
              >
                {m.highlight && (
                  <span
                    aria-hidden="true"
                    className="h-[18px] w-[18px] flex-none bg-current"
                    style={{
                      maskImage: `url(${noonAssets.snowflake})`,
                      WebkitMaskImage: `url(${noonAssets.snowflake})`,
                      maskSize: "contain",
                      maskRepeat: "no-repeat",
                      maskPosition: "center",
                    }}
                  />
                )}
                {m.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
