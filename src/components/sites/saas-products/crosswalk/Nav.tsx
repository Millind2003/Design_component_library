"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { CwSite } from "./types";
import { Logo, crosswalkHref } from "./primitives";

/** `.navbar` — fixed, drops in from -5em at ~4s in the load sequence. Logo, Eng/Esp switch, Contact pill. */
export function Nav({ data, dark }: { data: CwSite["nav"]; dark?: boolean }) {
  return (
    <div className={cn("cw-nav-in fixed top-0 left-0 z-[40] flex w-screen flex-col items-center pt-[var(--cw-xs)]", dark && "text-[var(--cw-dark)]")}>
      <div className="cw-container">
        <div className="flex items-start justify-between">
          <a href={crosswalkHref("#top")} className="block w-[7.9em] max-[479px]:w-[10.5em]" style={{ color: "var(--cw-nav, var(--cw-bright))" }}>
            <Logo className="w-full" />
          </a>
          <div className="flex items-center gap-[var(--cw-xxs)]">
            <div className="flex items-center" style={{ color: "var(--cw-nav, var(--cw-bright))" }}>
              <a href={crosswalkHref("#top")} className="cw-small font-medium underline underline-offset-[0.15em]">
                {data.eng}
              </a>
              <div className="cw-small font-medium">/</div>
              <a href="https://crosswalk.cl" className="cw-small font-medium no-underline">
                {data.esp}
              </a>
            </div>
            <a href={crosswalkHref("#Footer")} className="cw-btn">
              <div className="cw-small font-medium">{data.contact}</div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

const KEY = "cw:consent";

/** `#cw-cookie-banner` — fades in at 4.6s; dismissed into localStorage. */
export function CookieBanner({ data }: { data: CwSite["cookie"] }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let seen = false;
    try {
      seen = !!localStorage.getItem(KEY);
    } catch {
      /* private mode */
    }
    const t = setTimeout(() => setShow(!seen), 0);
    return () => clearTimeout(t);
  }, []);
  const close = (v: string) => {
    try {
      localStorage.setItem(KEY, v);
    } catch {
      /* ignore */
    }
    setShow(false);
  };
  if (!show) return null;
  return (
    <div className="cw-cookie-in absolute right-0 bottom-[var(--cw-xs)] z-10 mr-[3em] max-w-[31.3em] border border-[var(--cw-green)] bg-[var(--cw-bright)] p-[2em] text-[var(--cw-green)] drop-shadow-[0_0.7em_0.7em_#26231b66] max-[767px]:ml-[3em] max-[767px]:max-w-full max-[479px]:p-[var(--cw-small)]">
      <div className="flex flex-col gap-[0.4em]">
        <h3 className="cw-small text-[1.2em] font-medium">{data.title}</h3>
        <p className="cw-small">{data.text}</p>
      </div>
      <div className="mt-[1em] flex w-full items-stretch justify-between gap-[1em] max-[479px]:flex-col">
        <button type="button" onClick={() => close("rejected")} className="cw-small min-w-[8em] border border-[var(--cw-green)] p-[0.7em] text-center font-medium transition-colors hover:bg-[var(--cw-green)] hover:text-white">
          {data.reject}
        </button>
        <button type="button" onClick={() => close("accepted")} className="cw-small min-w-[8em] bg-[var(--cw-green)] p-[1em] text-center font-medium text-white transition-colors hover:bg-[var(--cw-dark)]">
          {data.accept}
        </button>
        <button type="button" onClick={() => close("custom")} className="cw-small min-w-[8em] border border-[var(--cw-green)] p-[0.7em] text-center font-medium transition-colors hover:bg-[var(--cw-green)] hover:text-white">
          {data.choose}
        </button>
      </div>
    </div>
  );
}
