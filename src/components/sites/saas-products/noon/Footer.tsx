"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { NoonFooter } from "./types";
import { noonHref } from "./primitives";

/**
 * Two footers, as in the theme: `.footer__desktop` from 1024px (a four-column
 * link row with the chrome symbol bleeding in from the left and the full-width
 * NOON WORLD wordmark underneath) and `.footer__mobile` below it (stacked and
 * centred, with the vertical wordmark).
 */
export function Footer({ data }: { data: NoonFooter }) {
  return (
    <footer className="relative w-full overflow-hidden px-4 pt-6 pb-2 lg:px-8 lg:py-8 lg:pt-12">
      {/* .footer__desktop */}
      <div className="hidden lg:block">
        <div className="mb-16 flex justify-end">
          <button
            type="button"
            className="nw-ui flex items-center gap-1 rounded-[12px] border border-[var(--nw-earth)] px-4 py-2 text-[12px] font-semibold text-[var(--nw-earth)]"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            {data.backToTop}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 20V4M6 10l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={data.symbol.src}
          alt=""
          width={data.symbol.width}
          height={data.symbol.height}
          loading="lazy"
          className="pointer-events-none absolute top-[50px] left-[-50px] w-1/2 max-w-[330px]"
        />
        <div className="relative flex justify-between gap-8">
          <Newsletter copy={data.newsletterCopy} placeholder={data.emailPlaceholder} variant="desktop" />
          <div className="flex gap-14">
            <Col links={data.columns[0]} />
            <Col links={data.columns[1]} small={data.privacy} />
            <Col links={data.columns[2]} small={data.accessibility} />
            <div className="flex max-w-[240px] flex-col justify-between gap-4">
              <div>
                <Social social={data.social} />
                <p className="nw-ui mt-4 text-[10px] leading-3 font-normal text-[var(--nw-charcoal-dark)]">
                  {data.disclaimer}
                </p>
              </div>
              <p className="nw-ui text-[10px] font-normal whitespace-nowrap text-[var(--nw-charcoal-dark)]">
                {data.copyright}
              </p>
            </div>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={data.wordmark.src}
          alt={data.wordmark.alt}
          width={data.wordmark.width}
          height={data.wordmark.height}
          loading="lazy"
          className="pointer-events-none relative z-[1] mt-8 w-full"
        />
      </div>

      {/* .footer__mobile */}
      <div className="flex flex-col items-center lg:hidden">
        <div className="mb-8">
          <Social social={data.social} />
        </div>
        <Newsletter copy={data.newsletterCopy} placeholder={data.emailPlaceholder} variant="mobile" />
        <div className="mt-6 flex w-full justify-center gap-24">
          <Col links={data.columns[1]} />
          <Col links={data.columns[2]} />
        </div>
        <div className="relative mt-6 w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.symbol.src}
            alt=""
            width={data.symbol.width}
            height={data.symbol.height}
            loading="lazy"
            className="pointer-events-none absolute bottom-[25%] left-[-18%] w-[80%] max-w-[260px]"
          />
          <p className="nw-ui mt-4 ml-auto max-w-[270px] text-[10px] leading-3 font-normal text-[var(--nw-charcoal-dark)]">
            {data.disclaimer}
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.wordmarkVertical.src}
            alt={data.wordmarkVertical.alt}
            width={data.wordmarkVertical.width}
            height={data.wordmarkVertical.height}
            loading="lazy"
            className="pointer-events-none relative z-[1] mt-8 w-full"
          />
        </div>
        <div className="nw-ui mt-6 flex w-full items-center justify-between gap-3 text-[9px] whitespace-nowrap text-[var(--nw-charcoal-dark)]">
          <a href={noonHref(data.privacy.href)}>{data.privacy.label}</a>
          <a href={noonHref(data.accessibility.href)}>{data.accessibility.label}</a>
          <p>{data.mobileCopyright}</p>
        </div>
      </div>
    </footer>
  );
}

function Col({ links, small }: { links: { label: string; href: string }[]; small?: { label: string; href: string } }) {
  return (
    <div className={cn("flex flex-col gap-[10px]", small && "justify-between")}>
      <div className="flex flex-col gap-[10px]">
        {links.map((l) => (
          <a
            key={l.label}
            href={noonHref(l.href)}
            className="nw-ui text-[12px] font-semibold whitespace-nowrap text-[var(--nw-charcoal-dark)] hover:opacity-60"
          >
            {l.label}
          </a>
        ))}
      </div>
      {small && (
        <a
          href={noonHref(small.href)}
          className="nw-ui pt-10 text-[10px] font-normal whitespace-nowrap text-[var(--nw-charcoal-dark)] hover:opacity-60"
        >
          {small.label}
        </a>
      )}
    </div>
  );
}

function Social({ social }: { social: NoonFooter["social"] }) {
  return (
    <div className="flex gap-[10px]">
      {social.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.icon} alt="" width={18} height={18} />
        </a>
      ))}
    </div>
  );
}

function Newsletter({ copy, placeholder, variant }: { copy: string; placeholder: string; variant: "desktop" | "mobile" }) {
  const [done, setDone] = useState(false);
  const desktop = variant === "desktop";
  return (
    <div className={cn(desktop ? "relative max-w-[360px] lg:ml-[250px]" : "flex w-full flex-col items-center px-2")}>
      <p
        className={cn(
          "nw-ui text-[12px] leading-4 text-[var(--nw-charcoal-dark)]",
          desktop ? "max-w-[280px]" : "max-w-[330px] text-center",
        )}
      >
        {copy}
      </p>
      <form
        className={cn("w-full", desktop && "max-w-[360px]")}
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
      >
        <div
          className={cn(
            "mt-4 flex items-center justify-between gap-2 rounded-[16px] bg-[#e5e5e5] px-4 py-3",
            desktop && "max-w-[300px]",
          )}
        >
          <label className="sr-only" htmlFor={`nw-newsletter-${variant}`}>
            Email
          </label>
          <input
            id={`nw-newsletter-${variant}`}
            type="email"
            name="email"
            required
            placeholder={placeholder}
            autoComplete="email"
            className="nw-ui min-w-0 flex-1 border-0 bg-transparent text-[12px] text-[var(--nw-charcoal-dark)] outline-none placeholder:text-[var(--nw-disabled)]"
          />
          <button type="submit" aria-label="Subscribe" className="text-[var(--nw-disabled)]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 12h16M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        {done && (
          <p className="nw-ui mt-4 text-[12px] font-semibold">Thanks for subscribing.</p>
        )}
      </form>
    </div>
  );
}
