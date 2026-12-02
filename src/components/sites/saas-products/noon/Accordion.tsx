import { cn } from "@/lib/utils";
import type { NoonAccordionItem } from "./types";
import { Chevron, noonAssets } from "./primitives";

/**
 * `.accordion` — native `<details>` items. The theme animates the panel with
 * `::details-content` + `interpolate-size`, so no JS is needed; the chevron
 * flips through the `[open]` selector.
 */
export function Accordion({
  items,
  variant = "default",
  className,
  chevronSize = 24,
}: {
  items: NoonAccordionItem[];
  variant?: "default" | "faq";
  className?: string;
  chevronSize?: number;
}) {
  return (
    <div className={cn("nw-accordion", className)}>
      {items.map((item) => (
        <details
          key={item.summary}
          className={cn("nw-accordion__item", variant === "faq" && "nw-accordion__item--faq")}
          open={item.open}
        >
          <summary>
            {item.summary}
            <Chevron size={chevronSize} />
          </summary>
          <div className="nw-accordion__panel">
            {item.bullets ? (
              item.bullets.map((b) => (
                <p key={b} className="mt-[6px] flex items-center gap-4 text-[14px] leading-[18px] text-[var(--nw-rock)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={noonAssets.union} alt="" width={12} height={12} />
                  {b}
                </p>
              ))
            ) : (
              <div className="nw-rte" dangerouslySetInnerHTML={{ __html: item.html ?? "" }} />
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
