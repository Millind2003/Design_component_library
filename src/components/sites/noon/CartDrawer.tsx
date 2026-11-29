"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";
import type { NoonCartEmpty } from "./types";
import { noonAssets, noonHref } from "./primitives";

/**
 * `#cart-drawer` in its empty state: a white right-hand panel with the three
 * recommended products and the clay "Start Shopping" CTA pinned to the bottom.
 */
export function CartDrawer({ data, open, onClose }: { data: NoonCartEmpty; open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("overflow-hidden");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("overflow-hidden");
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      className={cn("nw-drawer", open && "is-open")}
      role="dialog"
      aria-modal="true"
      aria-label={data.title}
      aria-hidden={!open}
    >
      <button type="button" className="nw-drawer__backdrop" tabIndex={-1} aria-label="Close bag" onClick={onClose} />
      <div className="nw-drawer__panel">
        <div className="flex h-[70px] flex-shrink-0 items-center justify-between px-5">
          <h2 className="nw-ui text-[12px] leading-4 font-semibold">{data.title}</h2>
          <button type="button" className="w-6 opacity-80 hover:opacity-100" aria-label="Close" onClick={onClose}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={noonAssets.close} alt="" width={24} height={24} />
          </button>
        </div>
        <div className="relative flex min-h-0 flex-1 flex-col px-6">
          <div className="mt-auto">
            <p className="nw-ui mb-3 text-[12px] font-semibold text-[var(--nw-ink)]">{data.copy}</p>
            <div className="mb-5 flex gap-[14px]">
              {data.recommendations.map((r) => (
                <a key={r.href} href={noonHref(r.href)} className="flex-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={r.image.src}
                    alt={r.image.alt}
                    width={r.image.width}
                    height={r.image.height}
                    loading="lazy"
                    className="aspect-[3/4] w-full rounded-[10px] object-cover"
                  />
                </a>
              ))}
            </div>
            <a
              href={noonHref(data.cta.href)}
              className="nw-ui mb-[18px] flex w-full items-center justify-between rounded-[16px] bg-[var(--nw-clay)] px-4 py-3 text-[12px] font-semibold text-white"
            >
              {data.cta.label}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={noonAssets.arrowWhite} alt="" width={16} height={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
