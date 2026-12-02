import type { NoonProductCard } from "../types";
import { Badge, Stars, noonHref } from "../primitives";

/**
 * `.product-card` — rounded 24px media with the badge in the corner, then a
 * title row ("Name  •  price", struck-through when on sale) with the Junip
 * stars pushed to the right.
 */
export function ProductCard({ card }: { card: NoonProductCard }) {
  return (
    <a href={noonHref(card.href)} className="group block w-full" data-product-link>
      <div className="relative overflow-hidden rounded-[24px]" style={{ ["--card-ar" as string]: card.aspect }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={card.image.src}
          alt={card.image.alt}
          width={card.image.width}
          height={card.image.height}
          loading="lazy"
          sizes="(min-width: 768px) 40vw, 100vw"
          className="aspect-[var(--card-ar)] w-full rounded-[24px] object-cover transition-transform duration-700 ease-[var(--nw-ease-out)] group-hover:scale-[1.03]"
        />
        {card.badge && <Badge>{card.badge}</Badge>}
      </div>
      <div className="flex flex-wrap items-start justify-between gap-1 pt-4 pl-4 lg:flex-nowrap lg:pt-5 lg:pl-8">
        <div>
          <p className="nw-ui text-[12px] font-semibold text-[var(--nw-ink)]">
            {card.title}
            &nbsp;&nbsp;•&nbsp;&nbsp;
            <span className="whitespace-nowrap">
              {card.wasPrice ? (
                <>
                  <s className="mr-0.5 opacity-45">{card.wasPrice}</s> <span className="text-[var(--nw-berry)]">{card.price}</span>
                </>
              ) : (
                card.price
              )}
            </span>
          </p>
          <p className="nw-ui mt-1 text-[12px] font-semibold text-[var(--nw-disabled)]">{card.tagline}</p>
        </div>
        {card.rating ? (
          <span className="inline-flex min-h-[21px] items-center">
            <Stars rating={card.rating} label={`${card.rating} stars, ${card.reviews} reviews`} />
            <span className="nw-ui pt-0.5 pl-[3px] text-[12px]">({card.rating})</span>
          </span>
        ) : (
          <span className="inline-flex min-h-[21px]" />
        )}
      </div>
    </a>
  );
}
