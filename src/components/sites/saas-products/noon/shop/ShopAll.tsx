"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import type { NoonCollection, NoonShopCell, NoonShopRow } from "../types";
import { Reveal } from "../Reveal";
import { Wrap } from "../primitives";
import { ProductCard } from "./ProductCard";

/**
 * `.shop-all.shop-all--in-collection` — the editorial product grid. Five row
 * layouts mix product cards with full-bleed photos and promo tiles; the
 * photos/tiles are JS-fitted to the height of the first card in their row
 * (`fitAll` in noon.js) so their bottom edge lines up with the card copy.
 */
export function ShopAll({ collection }: { collection: NoonCollection }) {
  return (
    <>
      {collection.banner && (
        <Wrap>
          <Reveal className="relative flex overflow-hidden rounded-[20px]">
            <picture className="contents">
              <source media="(max-width: 767px)" srcSet={collection.banner.mobileImage} />
              { }
              <img
                src={collection.banner.image.src}
                alt=""
                width={collection.banner.image.width}
                height={collection.banner.image.height}
                sizes="100vw"
                className="h-[400px] w-full object-cover object-[center_20%] md:h-[460px]"
              />
            </picture>
          </Reveal>
        </Wrap>
      )}
      <div className="px-[18px] min-[421px]:px-8">
        <h1 className="sr-only">{collection.title}</h1>
        <div className="flex flex-col gap-[50px] md:gap-16">
          {collection.rows.map((row, i) => (
            <Row key={i} row={row} />
          ))}
        </div>
      </div>
    </>
  );
}

const rowClass: Record<NoonShopRow["layout"], string> = {
  cards: "flex flex-col gap-[50px] lg:flex-row lg:gap-4",
  v4: "flex flex-col gap-4 lg:flex-row",
  v2: "flex flex-col gap-[50px] md:flex-row md:gap-4",
  v3: "flex flex-col gap-[50px] md:flex-row md:gap-4",
  promo: "grid grid-cols-1 gap-x-4 gap-y-[50px] md:grid-cols-2 lg:grid-cols-[repeat(var(--promo-cols),1fr)]",
};

function Row({ row }: { row: NoonShopRow }) {
  const ref = useRef<HTMLDivElement>(null);

  // fitRow(): targets that start on the same line as the first card take its height.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const card = el.querySelector<HTMLElement>("[data-product-link]");
      const targets = el.querySelectorAll<HTMLElement>("[data-fit]");
      if (!card || !targets.length) return;
      const h = card.offsetHeight;
      const top = (n: HTMLElement) => {
        let cur: HTMLElement | null = n;
        while (cur && cur.parentElement !== el) cur = cur.parentElement;
        return cur ? cur.offsetTop : NaN;
      };
      targets.forEach((t) => {
        if (Math.abs(top(t) - top(card)) < 4 && h > 120) t.style.height = `${h}px`;
        else t.style.height = "";
      });
    };
    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(fit);
    };
    schedule();
    const ro = new ResizeObserver(schedule);
    el.querySelectorAll("[data-product-link]").forEach((c) => ro.observe(c));
    window.addEventListener("resize", schedule);
    el.querySelectorAll("img").forEach((img) => img.addEventListener("load", schedule));
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div>
      <Reveal className={cn("items-start", rowClass[row.layout])} style={{ ["--promo-cols" as string]: 3 }}>
        <div ref={ref} className="contents">
          {row.cells.map((cell, i) => (
            <Cell key={i} cell={cell} layout={row.layout} />
          ))}
        </div>
      </Reveal>
    </div>
  );
}

function Cell({ cell, layout }: { cell: NoonShopCell; layout: NoonShopRow["layout"] }) {
  if (cell.kind === "card") {
    return (
      <div
        className={cn(
          "min-w-0 flex-1",
          layout === "v2" && "md:w-[40%] md:flex-none",
        )}
      >
        <ProductCard card={cell} />
      </div>
    );
  }
  if (cell.kind === "image") {
    return (
      <div
        data-fit
        className={cn(
          "min-w-0",
          layout === "v2" && "md:w-[60%]",
          layout === "v3" && "md:flex-[1.44]",
          layout === "v4" && "lg:flex-1",
        )}
      >
        <picture className="block h-full w-full">
          { }
          <img
            src={cell.image.src}
            alt=""
            width={cell.image.width}
            height={cell.image.height}
            loading="lazy"
            sizes="(min-width: 768px) 60vw, 100vw"
            className="h-full w-full rounded-[24px] object-cover"
          />
        </picture>
      </div>
    );
  }
  return (
    <div data-fit className="min-h-[420px]">
      <div
        className="relative flex h-full min-h-[420px] w-full overflow-hidden rounded-[24px] text-white"
        style={{ background: cell.background }}
      >
        <div className="relative flex w-full flex-col justify-end gap-[10px] p-7">
          <p className="nw-mono text-[11px] tracking-[0.08em] uppercase">{cell.eyebrow}</p>
          <h2 className="nw-ui text-[30px] leading-[1.05] font-semibold tracking-[-0.04em] uppercase">{cell.title}</h2>
        </div>
      </div>
    </div>
  );
}
