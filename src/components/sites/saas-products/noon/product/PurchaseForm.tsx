"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { NoonProduct } from "../types";
import { noonAssets } from "../primitives";

/**
 * `#ProductForm` — pack-size tiles, the Subscribe & Save / Single Purchase
 * radio cards (the subscription card expands a delivery-frequency dropdown and
 * its perks), and the dark "Add to Bag" bar. On mobile the bar floats at the
 * bottom of the viewport until its dock scrolls into view.
 */
export function PurchaseForm({
  product,
  onAdd,
}: {
  product: NoonProduct;
  onAdd?: () => void;
}) {
  const { purchase, options } = product;
  const sub = purchase.subscription;
  const [option, setOption] = useState(0);
  const [subscribe, setSubscribe] = useState(!!sub);
  const [plan, setPlan] = useState(sub?.defaultPlan ?? 0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [docked, setDocked] = useState(true);
  const dockRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dockRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setDocked(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (!selectRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [menuOpen]);

  const price = subscribe && sub ? sub.price : purchase.price;

  return (
    <form
      className="relative mt-6 flex flex-col pb-[52px] md:mt-4"
      style={{ ["--atc-radius" as string]: "10px" }}
      onSubmit={(e) => {
        e.preventDefault();
        onAdd?.();
      }}
    >
      {options.length > 0 && (
        <fieldset className="mb-1 grid grid-cols-3 items-end gap-[10px] border-0 p-0">
          <legend className="sr-only">Select Quantity</legend>
          {options.map((label, i) => (
            <label
              key={label}
              className={cn(
                "nw-ui relative flex cursor-pointer flex-col items-center rounded-[10px] border px-2 pt-1 pb-2 text-[12px] font-semibold tracking-[-0.02em] transition-colors",
                i === option
                  ? "border-[var(--nw-moss)] text-[var(--nw-ink)]"
                  : "border-[var(--nw-silver)] text-[var(--nw-gray-dark)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[10px] after:bg-[#fff6]",
              )}
            >
              <input
                type="radio"
                name="option-1"
                value={label}
                checked={i === option}
                onChange={() => setOption(i)}
                className="sr-only"
              />
              {/* The theme trims per-pack PNGs client-side into data URIs; the
                  bottle render stands in for them here. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.gallery[0].image.src}
                alt={label}
                width={300}
                height={300}
                className="mb-1 h-16 w-auto object-contain pt-1"
              />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      )}

      {sub && (
        <div className="my-4 mb-[10px] flex flex-col gap-[10px]">
          {/* Subscribe & Save */}
          <div
            className={cn(
              "rounded-[10px] border bg-white transition-colors",
              subscribe ? "border-[var(--nw-clay)]" : "border-[var(--nw-silver)]",
            )}
          >
            <label
              className={cn(
                "flex h-10 cursor-pointer items-center gap-3 px-4 text-[14px] select-none",
                subscribe ? "text-[var(--nw-ink)]" : "text-[var(--nw-silver)]",
              )}
            >
              <input
                type="radio"
                name="purchase-type"
                value="subscribe"
                checked={subscribe}
                onChange={() => setSubscribe(true)}
                className="sr-only"
              />
              <Radio active={subscribe} />
              <span className="whitespace-nowrap">{sub.label}</span>
              {subscribe && (
                <span className="inline-flex items-center rounded-full bg-[var(--nw-lichen)] px-3 py-[6px] text-[10px] leading-none font-bold whitespace-nowrap text-white">
                  {sub.save}
                </span>
              )}
              <span className="ml-auto flex items-center gap-[6px]">
                {subscribe && <s className="text-[0.9em] text-[var(--nw-disabled)]">{purchase.price}</s>}
                <span>{sub.price}</span>
              </span>
            </label>
            <div className={cn("nw-purchase-details", subscribe && "is-active")}>
              <div className={cn("overflow-hidden px-4", subscribe && "pb-[14px]", menuOpen && "overflow-visible")}>
                <div ref={selectRef} className="relative mt-1">
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((o) => !o)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-[6px] border border-[var(--nw-moss)] bg-white px-4 py-2 text-left text-[14px] text-[var(--nw-earth)] hover:bg-[#f9fafb]"
                  >
                    <span>{sub.plans[plan]}</span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={noonAssets.chevronDown}
                      alt=""
                      width={15}
                      height={8}
                      className={cn("flex-shrink-0 transition-transform duration-200", menuOpen && "rotate-180")}
                    />
                  </button>
                  {menuOpen && (
                    <ul
                      role="listbox"
                      aria-label="Delivery frequency"
                      className="absolute top-[calc(100%+8px)] right-0 left-0 z-20 rounded-[6px] border border-[rgba(0,0,0,0.05)] bg-white py-1 shadow-[0_10px_15px_-3px_#0000001a,0_4px_6px_-4px_#0000001a]"
                    >
                      {sub.plans.map((p, i) => (
                        <li
                          key={p}
                          role="option"
                          aria-selected={i === plan}
                          tabIndex={-1}
                          onClick={() => {
                            setPlan(i);
                            setMenuOpen(false);
                          }}
                          className="cursor-pointer px-4 py-2 text-[14px] text-[var(--nw-text)] hover:bg-[#f3f4f6]"
                        >
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <ul className="mt-2 flex flex-col gap-2 text-[14px] text-[var(--nw-ink)]">
                  {sub.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={noonAssets.union} alt="" width={12} height={12} />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          {/* Single purchase */}
          <label
            className={cn(
              "flex h-10 cursor-pointer items-center gap-3 rounded-[10px] border bg-white px-4 text-[14px] select-none transition-colors",
              !subscribe ? "border-[var(--nw-clay)] text-[var(--nw-ink)]" : "border-[var(--nw-silver)] text-[var(--nw-silver)]",
            )}
          >
            <input
              type="radio"
              name="purchase-type"
              value="single"
              checked={!subscribe}
              onChange={() => setSubscribe(false)}
              className="sr-only"
            />
            <Radio active={!subscribe} />
            <span className="whitespace-nowrap">{sub.singleLabel}</span>
            <span className="ml-auto flex items-center gap-[6px]">
              <span>{purchase.price}</span>
            </span>
          </label>
        </div>
      )}

      <div ref={dockRef} aria-hidden="true" />
      <button
        type="submit"
        className={cn(
          "nw-ui absolute bottom-0 left-0 flex w-full items-center justify-between rounded-[10px] bg-[var(--nw-rock)] p-4 text-[12px] leading-5 font-semibold text-white transition-[transform,opacity] duration-200 ease-[var(--nw-ease-out)] active:scale-[0.99]",
          !docked && "max-md:fixed max-md:bottom-4 max-md:left-4 max-md:z-30 max-md:w-[calc(100%-32px)]",
        )}
      >
        <span>{purchase.addToBag}</span>
        <span>
          {purchase.wasPrice && !subscribe ? (
            <>
              <s className="opacity-60">{purchase.wasPrice}</s> {price}
            </>
          ) : (
            price
          )}
        </span>
      </button>
    </form>
  );
}

function Radio({ active }: { active: boolean }) {
  return (
    <span
      className={cn(
        "relative h-4 w-4 flex-shrink-0 rounded-full border after:absolute after:inset-[3px] after:rounded-full after:bg-[var(--nw-clay)] after:transition-opacity after:duration-200",
        active ? "border-[var(--nw-clay)] after:opacity-100" : "border-[var(--nw-silver)] after:opacity-0",
      )}
    />
  );
}
