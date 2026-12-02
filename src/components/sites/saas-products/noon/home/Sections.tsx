import { cn } from "@/lib/utils";
import type { NoonHome, NoonHomeCard } from "../types";
import { Btn, Stars, Wrap, noonHref } from "../primitives";
import { Reveal } from "../Reveal";

/** `.statement`: the dotted gummy icon beside a one-line claim. */
export function Statement({ data }: { data: NoonHome["statement"] }) {
  return (
    <Wrap>
      <Reveal className="flex flex-col items-center justify-center gap-5 px-4 pt-8 pb-20 text-center md:flex-row md:gap-8 md:py-16 md:text-left">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={data.icon.src}
          alt=""
          width={100}
          height={50}
          className="h-[50px] w-[100px] object-contain md:h-20 md:w-auto"
        />
        <p className="nw-head max-w-[650px] text-[32px] leading-[34px] font-semibold text-[var(--nw-ink)] md:text-[38px] md:leading-10">
          {data.text}
        </p>
      </Reveal>
    </Wrap>
  );
}

/** `.home-products`: the three gummy tiles. Image fills the card; copy overlays the bottom. */
export function HomeProducts({ products }: { products: NoonHomeCard[] }) {
  return (
    <Wrap>
      <Reveal className="flex flex-col gap-5 md:flex-row md:gap-4">
        {products.map((p) => (
          <div key={p.handle} className="md:flex-1">
            <a
              href={noonHref(p.href)}
              className="group relative flex aspect-[1/1.33] w-full overflow-hidden rounded-[20px] bg-[var(--nw-mist)] md:aspect-[6/7]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.image.src}
                alt={p.image.alt}
                width={p.image.width}
                height={p.image.height}
                loading="lazy"
                sizes="(min-width: 768px) 33vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--nw-ease-out)] group-hover:scale-[1.03]"
              />
              <div className="absolute right-0 bottom-0 left-0 flex flex-col p-4 md:p-5">
                <Stars rating={p.rating} label={`${p.rating} stars, ${p.reviews} reviews`} />
                <div className="flex items-start justify-between gap-3">
                  <p className="nw-ui text-[12px] leading-4 font-semibold text-[var(--nw-ink)]">{p.title}</p>
                  <p className="nw-ui text-[12px] leading-4 font-semibold whitespace-nowrap text-[var(--nw-ink)]">
                    {p.price}
                  </p>
                </div>
                <span className="nw-ui mt-1 block text-[12px] leading-[14px] text-[var(--nw-disabled)]">{p.tagline}</span>
              </div>
            </a>
          </div>
        ))}
      </Reveal>
    </Wrap>
  );
}

/** `.big-statement`: the centred display line, 32px → 60px. */
export function BigStatement({ narrow, children }: { narrow?: boolean; children: React.ReactNode }) {
  return (
    <Wrap>
      <Reveal className="my-[50px] flex justify-center md:my-[90px]">
        <p
          className={cn(
            "nw-head text-center text-[32px] leading-9 font-semibold text-balance text-black md:text-[60px] md:leading-[65px] md:text-[var(--nw-charcoal-dark)]",
            narrow ? "max-w-[330px] md:max-w-[680px]" : "max-w-[360px] md:max-w-[1200px]",
          )}
        >
          {children}
        </p>
      </Reveal>
    </Wrap>
  );
}

/** `.science`: copy right-aligned beside a 60%-wide rounded photo. */
export function ScienceTeaser({ data }: { data: NoonHome["science"] }) {
  return (
    <Wrap>
      <Reveal className="flex flex-col gap-[30px] md:mx-auto md:mt-16 md:max-w-[1367px] md:flex-row md:items-stretch md:gap-[49px]">
        <div className="flex flex-col items-center md:w-[30%] md:items-end md:justify-center">
          <p className="nw-head mb-[17px] max-w-[350px] text-center text-[20px] leading-6 font-semibold tracking-[-0.05em] text-[var(--nw-text)] md:mb-10 md:text-right">
            {data.text}
          </p>
          <Btn href={data.cta.href} variant="dark">
            {data.cta.label}
          </Btn>
        </div>
        <div className="order-first flex md:order-none md:w-[60%] md:justify-end">
          <picture className="contents">
            <source media="(min-width: 768px)" srcSet={data.desktopImage} />
            { }
            <img
              src={data.image.src}
              alt={data.image.alt}
              width={data.image.width}
              height={data.image.height}
              loading="lazy"
              className="aspect-[1/1.3] w-full rounded-[20px] object-cover md:aspect-[820/680] md:max-w-[820px]"
            />
          </picture>
        </div>
      </Reveal>
    </Wrap>
  );
}

/** `.ethos`: two square photos, the Ethos button floating over the second. */
export function EthosTeaser({ data }: { data: NoonHome["ethos"] }) {
  return (
    <Wrap>
      <Reveal className="mt-14 flex flex-col-reverse gap-5 md:mt-[90px] md:flex-row md:gap-4">
        <div className="relative flex-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.splash.src}
            alt={data.splash.alt}
            width={data.splash.width}
            height={data.splash.height}
            loading="lazy"
            className="h-[460px] w-full rounded-[20px] object-cover md:aspect-square md:h-auto"
          />
        </div>
        <div className="relative flex-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.gummy.src}
            alt={data.gummy.alt}
            width={data.gummy.width}
            height={data.gummy.height}
            loading="lazy"
            className="aspect-[1/1.1] w-full rounded-[20px] object-cover md:aspect-square"
          />
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 md:top-6 md:right-6 md:bottom-auto md:left-auto md:translate-x-0">
            <Btn href={data.cta.href} variant="dark">
              {data.cta.label}
            </Btn>
          </div>
        </div>
      </Reveal>
    </Wrap>
  );
}

/** `.promo`: the sleeping-woman banner with a 30% shade and the subscription CTA. */
export function Promo({ data }: { data: NoonHome["promo"] }) {
  return (
    <Wrap>
      <Reveal className="relative flex overflow-hidden rounded-[20px]">
        <picture className="contents">
          { }
          <img
            src={data.image.src}
            alt={data.image.alt}
            width={data.image.width}
            height={data.image.height}
            loading="lazy"
            sizes="100vw"
            className="aspect-[7/9] w-full object-cover object-[center_20%] md:aspect-auto md:h-[460px]"
          />
        </picture>
        <div className="pointer-events-none absolute inset-0 bg-[#0000004d]" />
        <div className="absolute bottom-5 left-5 md:bottom-10 md:left-10">
          <p className="nw-ui mb-3 hidden text-[20px] leading-[22px] font-medium text-[var(--nw-mist)] md:block">
            {data.sub}
          </p>
          <Btn
            href={data.cta.href}
            style={{ backgroundColor: "#eeeeea", borderColor: "#eeeeea", color: "#161616" }}
          >
            {data.cta.label}
          </Btn>
        </div>
      </Reveal>
    </Wrap>
  );
}

/** `.press`: the magazine logos, 40px tall, inverted to 60% grey, scrolling. */
export function Press({ logos }: { logos: NoonHome["press"] }) {
  return (
    <div className="my-14 flex overflow-hidden md:my-[90px]">
      {[0, 1, 2].map((copy) => (
        <div key={copy} className="nw-marquee" aria-hidden={copy > 0}>
          {logos.map((l) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={l.src}
              src={l.src}
              alt={l.alt || l.src.split("/").pop()?.replace(".png", "") || ""}
              width={l.displayWidth}
              height={40}
              loading="lazy"
              className="mx-10 h-10 flex-none object-contain invert-[.6]"
              style={{ width: l.displayWidth }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
