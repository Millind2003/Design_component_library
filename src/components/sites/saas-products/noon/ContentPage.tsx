import { cn } from "@/lib/utils";
import type { NoonContentBlock, NoonContentPage } from "./types";
import { Accordion } from "./Accordion";
import { Reveal } from "./Reveal";

/**
 * `.content-page.content-builder` — the Science and Ethos pages are a stack of
 * five block types with a 50px (100px from 1024px) rhythm and a 112px desktop
 * gutter. Every block reveals on scroll.
 */
export function ContentPage({ page }: { page: NoonContentPage }) {
  return (
    <section className="flex flex-col gap-[50px] px-[18px] pb-20 lg:gap-[100px] lg:px-28 lg:pt-[47px] lg:pb-28">
      {page.blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </section>
  );
}

function Block({ block }: { block: NoonContentBlock }) {
  switch (block.kind) {
    case "text-image":
      return <TextImage block={block} />;
    case "hero-image":
      return (
        <Reveal>
          <picture>
            { }
            <img
              src={block.image.src}
              alt={block.image.alt}
              width={block.image.width}
              height={block.image.height}
              loading="lazy"
              sizes="100vw"
              className="w-full rounded-[20px]"
            />
          </picture>
        </Reveal>
      );
    case "science-cards":
      return (
        <Reveal className="flex flex-col gap-5 min-[640px]:flex-row min-[640px]:gap-[14px]">
          {block.items.map((item) => (
            <div key={item.title} className="relative flex-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image.src}
                alt=""
                width={item.image.width}
                height={item.image.height}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[20px] object-cover md:aspect-[2/3]"
              />
              <p className="nw-ui absolute top-[3%] left-[8%] text-[20px] leading-[22px] tracking-[-0.05em] text-[var(--nw-mist)]">
                {item.title}
              </p>
            </div>
          ))}
        </Reveal>
      );
    case "scientists":
      return (
        <Reveal className="border-y border-[var(--nw-disabled)] py-10">
          <p className="nw-ui mb-10 max-w-[778px] text-[20px] leading-6 font-semibold tracking-[-0.05em]">{block.intro}</p>
          <div className="flex flex-col gap-5 lg:flex-row lg:flex-wrap lg:gap-10">
            {block.people.map((p) => (
              <div key={p.name} className="flex flex-col gap-5 md:flex-row lg:min-w-0 lg:flex-[0_1_calc(50%-20px)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.width}
                  height={p.image.height}
                  loading="lazy"
                  className="h-[230px] w-[230px] flex-shrink-0 object-cover"
                />
                <div className="flex flex-col justify-end">
                  <p className="nw-ui mb-4 text-[20px] leading-5 font-semibold tracking-[-0.05em] text-[var(--nw-charcoal-dark)]">
                    {p.name}
                  </p>
                  <p className="text-[14px] text-[var(--nw-charcoal-dark)]">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      );
    case "faq-split":
      return (
        <Reveal className="flex flex-col gap-[50px] lg:flex-row lg:justify-between lg:gap-16">
          <div className="max-w-[35rem] flex-1">
            <h2 className={cn(titleClass, "mb-6 md:mb-[100px]")}>{block.title}</h2>
            <p className={cn(bodyClass, "mb-[60px] md:hidden")}>{block.description}</p>
            {block.figures && (
              <div className="flex gap-8">
                {block.figures.map((f, i) => (
                  <figure key={i} className="m-0 flex flex-col items-center justify-between gap-6">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.image.src} alt={f.image.alt} width={150} height={150} loading="lazy" />
                    <figcaption className="nw-ui text-center text-[14px] leading-[14px] font-semibold">{f.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
          <div className="flex-1">
            <p className={cn(bodyClass, "hidden md:mb-[60px] md:block")}>{block.description}</p>
            <Accordion
              items={block.items}
              chevronSize={12}
              className="border-t border-[var(--nw-silver)] md:rounded-[20px] md:border-t-0 md:bg-[var(--nw-mist)] md:px-[30px] md:py-8 md:[&>details:first-child]:border-t md:[&>details:first-child]:border-[var(--nw-silver)]"
            />
          </div>
        </Reveal>
      );
  }
}

const titleClass =
  "nw-head mb-[30px] text-[32px] leading-[1.06] font-semibold text-black lg:text-[40px] lg:leading-[1.1]";
const bodyClass = "text-[20px] leading-6 tracking-[-0.02em]";

function TextImage({ block }: { block: Extract<NoonContentBlock, { kind: "text-image" }> }) {
  const Heading = block.heading;
  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={block.image.src}
      alt={block.image.alt}
      width={block.image.width}
      height={block.image.height}
      loading={block.heading === "h1" ? "eager" : "lazy"}
      sizes="(min-width: 1024px) 45vw, 100vw"
      className={cn(
        "w-full min-w-0 flex-1 rounded-[20px]",
        block.variant === "flip" && "order-first",
        block.variant === "hero" && "order-first lg:order-none",
      )}
    />
  );
  return (
    <Reveal className="flex flex-col gap-[27px] lg:flex-row lg:justify-between lg:gap-16">
      <div className="max-w-[35rem] flex-1 lg:max-w-none lg:[&>*]:max-w-[35rem]">
        <Heading className={titleClass}>{block.title}</Heading>
        <p className={bodyClass} dangerouslySetInnerHTML={{ __html: block.bodyHtml }} />
      </div>
      {image}
    </Reveal>
  );
}
