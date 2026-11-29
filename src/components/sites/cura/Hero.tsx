import type { CuHero } from "./types";
import { Button, Lines } from "./primitives";

const A = "/sites/cura";
const counter = Array.from({ length: 67 }, (_, i) => String(i + 1).padStart(2, "0"));

/**
 * `.pre-loader` — the four wordmark layers drop in staggered while the
 * percentage rolls up; everything fades out at 1.5s (pure CSS, see cu-loader).
 */
export function Preloader() {
  return (
    <div className="cu-loader" aria-hidden="true">
      <div className="cu-loader-inner">
        {[4, 1, 2, 3].map((n, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={n} src={`${A}/loader/logo-${n}.svg`} alt="" width={287} height={64} className="cu-loader-logo" style={{ ["--i" as string]: i }} />
        ))}
      </div>
      <div className="cu-loader-counter">
        <div className="cu-loader-counter-inner">
          <div className="cu-loader-dot" />
          <div className="cu-loader-number">
            <div className="cu-loader-strip">
              {counter.map((n) => (
                <div key={n}>{n}</div>
              ))}
            </div>
          </div>
          <div>%</div>
        </div>
      </div>
    </div>
  );
}

/**
 * `.section_home-hero` — 100vh column: cream-to-white top with the h1 pinned
 * to its bottom, then the 45vh terracotta-to-brown bottom with the copy,
 * the bracket button and the limestone rocks hanging off the right edge.
 */
export function Hero({ data }: { data: CuHero }) {
  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[var(--cu-white-100)]">
      {/* .home-hero_top */}
      <div className="cu-hero-top relative flex flex-1 flex-col justify-end pb-10">
        <Lines invert />
        <div className="cu-pad">
          <div className="cu-container">
            <div className="max-w-[53.59rem] max-[767px]:max-w-[26rem] max-[479px]:max-w-[17.56rem]">
              <h1 className="cu-h1">
                {data.title.map((line, i) => (
                  <span key={line} className="block overflow-hidden">
                    <span className="cu-hero-line" style={{ ["--i" as string]: i }}>
                      {line}
                    </span>
                  </span>
                ))}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* .home-hero_bottom-component */}
      <div className="relative max-[479px]:z-[1]">
        <Lines invert />
        <div className="cu-hero-bottom cu-hero-bottom-in relative flex flex-col justify-end max-[767px]:z-0 max-[479px]:z-[2]">
          <Lines />
          <div className="cu-pad relative z-[2]">
            <div className="cu-container">
              <div className="cu-hero-copy-in relative z-[2] flex max-w-[30.34rem] flex-col gap-8 pb-[2.52rem] max-[479px]:max-w-[16.57rem]">
                <div className="text-[1.25rem]">{data.description}</div>
                <div className="flex flex-wrap items-center gap-4">
                  <Button link={data.cta} />
                </div>
              </div>
            </div>
          </div>
          {/* .home-hero_decor-wrapper */}
          <div className="absolute inset-y-auto right-0 bottom-0 ml-auto w-[42vw] max-[479px]:pointer-events-none max-[479px]:z-[1] max-[479px]:flex max-[479px]:items-end max-[479px]:justify-end" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.decor} alt="" width={753} height={1021} className="cu-hero-decor relative z-0 h-auto max-w-full max-[767px]:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.decorMobile} alt="" className="cu-hero-decor relative z-0 hidden h-auto max-w-full max-[767px]:inline-block" />
          </div>
        </div>
      </div>
    </section>
  );
}
