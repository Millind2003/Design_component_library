"use client";

import { cn } from "@/lib/utils";
import type { NoonProduct } from "../types";
import { Accordion } from "../Accordion";
import { Reveal } from "../Reveal";
import { Stars, noonAssets, noonHref } from "../primitives";
import { Gallery } from "./Gallery";
import { PurchaseForm } from "./PurchaseForm";
import { IngredientsMarquee } from "./IngredientsMarquee";

/**
 * The product template: a sticky gallery column beside the buy column
 * (`.pdp__hero`, 100svh minus the chrome from 768px), then the
 * `.pdp-details` stack — intro, three photos, the "Best For" panel, four
 * effect notes, three quote cards, the science claim, the ingredient marquee
 * and the FAQ / "Goes well with" row. Each detail block reveals on scroll.
 */
export function ProductPage({ product, onAddToBag }: { product: NoonProduct; onAddToBag?: () => void }) {
  return (
    <>
      <div className="overflow-x-clip pt-6 pb-[60px] md:pt-5 md:pb-0">
        <div className="mx-4 flex flex-col md:mx-8 md:min-h-[calc(100svh-180px)] md:flex-row md:justify-center md:gap-12">
          <div
            className="relative md:sticky md:top-[144px] md:h-[calc(100svh-180px)] md:flex-none md:self-start md:[aspect-ratio:var(--hero-ar)]"
            style={{ ["--hero-ar" as string]: product.heroAspect }}
          >
            <Gallery slides={product.gallery} title={product.title} />
          </div>

          <div className="flex flex-col pt-3 md:w-[34vw] md:max-w-[500px] md:min-w-[280px] md:flex-none md:pt-0">
            <div className="mb-3 md:mb-2">
              <button type="button" className="inline-flex min-h-[21px] cursor-pointer items-center" aria-label="Read reviews">
                <Stars rating={product.rating} label={`${product.rating} stars, ${product.reviews} reviews`} />
                <span className="nw-ui pt-0.5 pl-[3px] text-[12px]">({product.reviews})</span>
              </button>
            </div>
            <h1 className="nw-ui text-[30px] leading-8 font-semibold tracking-[-0.05em] uppercase">{product.title}</h1>
            <div className="mt-4 flex flex-wrap gap-2 md:mt-3">
              {product.tags.map((t) => (
                <span
                  key={t}
                  className="nw-ui rounded-[12px] px-3 py-2 text-[10px] leading-[13px] font-semibold text-white"
                  style={{ backgroundColor: product.tagColor }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="nw-rte mt-4 text-[16px]" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
            <div className="nw-ui mt-8 border-y border-[var(--nw-titanium)] py-5 text-[12px] leading-[14px] font-semibold tracking-[-0.02em] md:my-4">
              {product.benefits}
            </div>
            <div className="md:mt-auto">
              <PurchaseForm product={product} onAdd={onAddToBag} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center md:mx-[30px] md:mt-[100px]">
        {/* intro */}
        <Reveal className="flex flex-col items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={noonAssets.snowflakeBig} alt="" width={52} height={58} loading="lazy" className="mb-6 w-[52px] md:mb-[50px]" />
          <p className="mx-4 mb-10 max-w-[45.25rem] text-center text-[16px] leading-5 tracking-[-0.01em] md:m-0 md:text-[20px] md:leading-6 md:tracking-[-0.02em]">
            {product.intro}
          </p>
        </Reveal>

        {/* images */}
        <div className="flex w-full flex-col items-center pt-16">
          <Reveal className="nw-no-scrollbar flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-4 [scroll-padding-inline:16px] md:justify-center md:overflow-visible md:px-0">
            {product.images.map((img, i) => (
              <div
                key={img.src}
                className={cn("flex-[0_0_85%] snap-start md:max-w-[35%] md:flex-1", i === 1 && "md:max-w-[27%] md:flex-[0.8]")}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  sizes="(min-width: 768px) 35vw, 85vw"
                  className="w-full rounded-[12px]"
                />
              </div>
            ))}
          </Reveal>
        </div>

        {/* best for */}
        <div className="flex w-full flex-col items-center pt-20">
          <Reveal className="mx-4 flex flex-col gap-9 rounded-[20px] bg-[var(--nw-mist)] px-7 py-10 md:mx-0 md:w-full md:flex-row md:gap-[60px] md:p-9">
            <div className="flex flex-1 flex-col gap-10">
              <div>
                <h2 className="nw-head max-w-[550px] text-[32px] leading-[34px] font-semibold text-black md:text-[40px] md:leading-[44px]">
                  {product.bestFor.title}
                </h2>
                {product.bestFor.note && (
                  <p className="nw-ui mt-8 text-[12px] font-semibold tracking-[-0.02em]">{product.bestFor.note}</p>
                )}
              </div>
            </div>
            <Accordion items={product.bestFor.items} className="flex-1 border-t border-[var(--nw-silver)]" />
          </Reveal>
        </div>

        {/* effects */}
        <div className="flex w-full flex-col items-center pt-12 pb-16">
          <Reveal className="mx-4 flex flex-wrap justify-center gap-8 md:mx-0">
            {product.effects.map((e) => (
              <div key={e.title} className="flex w-[280px] gap-8 border-b border-[var(--nw-charcoal-dark)] pb-6">
                <div className="w-[52px] flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.icon.src} alt="" width={e.icon.width} height={e.icon.height} loading="lazy" />
                </div>
                <div>
                  <p className="nw-mono text-[12px] leading-[1.2] tracking-[-0.05em] text-[var(--nw-gray-dark)]">{e.title}</p>
                  <p className="nw-ui mt-1 max-w-[210px] text-[12px] leading-[1.2] font-semibold tracking-[-0.05em] text-[var(--nw-charcoal-dark)]">
                    {e.text}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        {/* quotes */}
        {product.quotes.length > 0 && (
          <div className="flex w-full flex-col items-center py-4">
            <Reveal className="mx-4 flex w-[calc(100%-32px)] flex-col gap-5 md:mx-[30px] md:w-[calc(100%-60px)] md:flex-row md:justify-center">
              {product.quotes.map((q) => (
                <div
                  key={q.author}
                  className="nw-ui flex min-h-[228px] flex-1 flex-col justify-between gap-8 rounded-[20px] p-5 font-semibold tracking-[-0.05em] text-white"
                  style={{ backgroundColor: q.background }}
                >
                  <p className="leading-[22px]">{q.text}</p>
                  <p className="text-[12px] leading-4 font-normal tracking-[-0.02em] text-[var(--nw-mist)]">{q.author}</p>
                </div>
              ))}
            </Reveal>
          </div>
        )}

        {/* science */}
        <div className="flex w-full flex-col items-center pt-14 pb-8">
          <Reveal className="mx-3 flex flex-col items-center text-center">
            <p className="nw-ui text-[20px] leading-5 font-semibold tracking-[-0.05em] whitespace-pre-wrap">{product.science.title}</p>
            <p className="mt-5 max-w-[45.25rem] text-[16px] tracking-[-0.02em] md:text-[20px] md:leading-6">{product.science.text}</p>
          </Reveal>
        </div>

        {/* ingredients */}
        <div className="flex w-full flex-col items-center pt-16">
          <Reveal className="w-full">
            <IngredientsMarquee items={product.ingredients} cta={product.exploreScience} />
          </Reveal>
        </div>

        {/* faq + pairs */}
        <div className="flex w-full flex-col items-center py-10">
          <Reveal
            className="nw-ui flex w-full flex-col gap-20 px-4 md:flex-row md:gap-[100px] md:px-0"
            style={{ ["--nw-faq-q" as string]: "16px", ["--nw-faq-a" as string]: "14px" }}
          >
            <div className="flex-1">
              <p className="nw-ui pb-6 text-[22px] leading-[1.1] font-bold tracking-[-0.03em] text-[var(--nw-text)]">FAQS</p>
              <Accordion
                variant="faq"
                items={product.faq.map((f) => ({ summary: f.question, html: f.answer }))}
              />
            </div>
            <div className="flex-1">
              <p className="nw-ui pb-6 text-[22px] leading-[1.1] font-bold tracking-[-0.03em] text-[var(--nw-text)]">GOES WELL WITH</p>
              <div className="nw-no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto">
                {product.pairs.map((p) => (
                  <a key={p.handle} href={noonHref(p.href)} className="flex-[0_0_80%] snap-start md:flex-1" data-product-link>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image.src}
                      alt={p.image.alt}
                      width={p.image.width}
                      height={p.image.height}
                      loading="lazy"
                      className="aspect-[4/5] w-full rounded-[12px] object-cover"
                    />
                    <p className="mt-4 text-[12px] leading-4 font-semibold">{p.title}</p>
                    <p className="mt-1 text-[12px] font-semibold text-[var(--nw-disabled)]">{p.tagline}</p>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
