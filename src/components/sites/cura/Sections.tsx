"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { CuAbout, CuBlogs, CuCta, CuFeatures, CuFooter, CuLoop, CuPartners, CuPost } from "./types";
import { ArrowIcon, Button, Lines, ParallaxImage, Pill, Reveal, RevealHeading, ScrollProgress, Words } from "./primitives";

/**
 * `.section_home-about` — a 160vh block whose 100vh panel sticks. The pill
 * and the first statement sit centred; as you scroll, the first statement
 * leaves upward word by word and the second rises in its place while the
 * limestone (left) and the bridge (right) hold the bottom corners.
 */
export function About({ data }: { data: CuAbout }) {
  return (
    <section id="about" className="relative z-[2] bg-[var(--cu-white-200)]">
      <Lines invert />
      <ScrollProgress sticky className="relative flex min-h-[160vh] w-full items-start justify-between">
        <div className="sticky top-0 min-h-screen w-full">
          <div className="relative max-[767px]:min-h-screen">
            <div className="cu-pad relative z-[1] w-full">
              <div className="cu-container">
                <div className="mx-auto flex min-h-screen max-w-[56.13rem] flex-col items-center justify-center gap-[3.75rem] pb-10 max-[767px]:gap-8">
                  <div>
                    <Pill>{data.pill}</Pill>
                  </div>
                  <div className="cu-about-swap relative flex flex-col items-center text-center">
                    <div className="cu-xxl cu-about-out absolute inset-x-0 top-0">
                      <Words text={data.statementOut} />
                    </div>
                    <div className="cu-xxl cu-about-in">
                      <Words text={data.statementIn} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.decorLeft} alt="" className="cu-about-decor h-auto" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.decorRight} alt="" className="cu-about-decor is-right h-auto" aria-hidden="true" />
          </div>
        </div>
      </ScrollProgress>
    </section>
  );
}

/**
 * `.section_loop` — mint block, 250vh tall with a sticky 100vh stage. The
 * giant "DECARBONIZING CEMENT AT THE SOURCE." marquee runs behind; the lab
 * video starts at 40% and scales to 130% over the scroll, darkens to 80%
 * and the "Designed to decarbonize" copy fades in on top.
 */
export function Loop({ data }: { data: CuLoop }) {
  const items = Array.from({ length: 4 });
  return (
    <section id="technology" className="relative bg-[var(--cu-green-100)]">
      <Lines invert />
      <ScrollProgress sticky className="min-h-[250vh]">
        <div className="sticky top-0 overflow-hidden max-[767px]:min-h-screen">
          <div className="cu-container relative z-[1]">
            <div className="flex flex-col items-center justify-start overflow-hidden">
              {/* .loop_image */}
              <div className="relative flex min-h-screen w-full max-w-full items-center justify-center">
                <div className="cu-loop-media absolute inset-0 h-full w-full">
                  <video className="h-full w-full object-cover" src={data.video} autoPlay muted loop playsInline preload="metadata" />
                  <div className="cu-loop-overlay absolute inset-0 bg-black" />
                </div>
                {/* .home-tech_content */}
                <div className="cu-loop-copy absolute grid w-full max-w-[63.47rem] grid-cols-2 gap-10 text-[var(--cu-white-100)] max-[991px]:px-[3vw] max-[767px]:grid-cols-1 max-[767px]:items-center max-[767px]:px-5">
                  <div className="max-w-[27.97rem]">
                    <h2 className="cu-h2">{data.heading}</h2>
                  </div>
                  <div className="flex flex-col items-start gap-[3.75rem] max-[767px]:gap-10">
                    <div className="text-[1.25rem]">
                      {data.paragraphs.map((p, i) => (
                        <p key={p} className={cn(i > 0 && "mt-[1.3em]")}>
                          <Sub text={p} />
                        </p>
                      ))}
                    </div>
                    <div className="cu-btn-wrap flex flex-wrap items-center gap-4">
                      <Button link={data.cta} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* .loop_wrapper */}
          <div className="absolute inset-0 flex flex-col items-start justify-center" aria-hidden="true">
            <div className="cu-marquee">
              {items.map((_, i) => (
                <div key={i} className="cu-loop-item">
                  <div className="cu-loop-text">{data.marquee}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollProgress>
    </section>
  );
}

/** Renders "CO2" as CO<sub>2</sub> inside plain copy. */
function Sub({ text }: { text: string }) {
  const parts = text.split("CO2");
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {i > 0 ? (
            <>
              CO<sub>2</sub>
            </>
          ) : null}
          {p}
        </span>
      ))}
    </>
  );
}

/**
 * `.section_feature` — maroon block: pill + centred headline, then the fade
 * slider (`.swiper2`, no autoplay): a 671.5/850 image on the left, the
 * putty card on the right with the icon, the headline (slides up on change),
 * the copy and the four-bar pagination; round orange arrows bottom-right.
 */
export function Features({ data }: { data: CuFeatures }) {
  const [i, setI] = useState(0);
  const n = data.items.length;
  return (
    <section className="relative z-[2] overflow-hidden bg-[var(--cu-red-200)]">
      <Lines invert />
      <div className="cu-pad cu-section">
        <div className="cu-container">
          <div className="flex flex-col items-center gap-[7.5rem] max-[767px]:gap-[3.75rem]">
            <div className="flex max-w-[41.69rem] flex-col items-center gap-10 text-center text-[var(--cu-white-100)]">
              <Reveal className="cu-fade">
                <Pill>{data.pill}</Pill>
              </Reveal>
              <RevealHeading text={data.heading} />
            </div>

            <div className="relative z-[1] w-full overflow-hidden">
              <div className="relative flex w-full flex-col items-center justify-center overflow-hidden max-[767px]:bg-[var(--cu-white-300)]">
                <div className="relative w-full">
                  {data.items.map((f, k) => (
                    <div key={f.title} className={cn("cu-slide w-full", k === i && "is-active")} aria-hidden={k !== i}>
                      <div className="grid w-full grid-cols-2 gap-[1.06rem] text-center max-[991px]:grid-cols-1 max-[991px]:gap-0 max-[767px]:bg-[var(--cu-white-300)]">
                        <div className="relative aspect-[671.5/850] overflow-hidden max-[991px]:aspect-[353/268]">
                          <ParallaxImage src={f.image} alt={f.title} />
                        </div>
                        <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[var(--cu-white-300)] px-4 pt-4 pb-[2.88rem] max-[991px]:pt-10 max-[991px]:pb-32 max-[767px]:min-h-[33.4rem] max-[767px]:px-5 max-[767px]:pb-[10.5rem]">
                          <div className="relative flex max-w-[471.5px] flex-col items-center justify-between gap-10 max-[767px]:px-5">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={f.icon} alt="" className="h-auto w-16" />
                            <div className="overflow-hidden">
                              <h4 className="cu-h3">{f.title}</h4>
                            </div>
                            <div className="text-[1.25rem] text-[var(--cu-black-600)]">
                              <p>
                                <Sub text={f.body} />
                              </p>
                            </div>
                            <div className="relative z-[2] flex w-full max-w-[27.25rem] items-center justify-center gap-5">
                              {Array.from({ length: 4 }).map((_, b) => (
                                <button key={b} type="button" aria-label={`Slide ${b + 1}`} className={cn("cu-bullet", b === i && "is-active")} onClick={() => setI(Math.min(b, n - 1))} />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute right-6 bottom-[1.88rem] flex items-center justify-center gap-4 max-[991px]:inset-x-0 max-[991px]:right-0 max-[991px]:bottom-8 max-[767px]:bottom-5">
                <button type="button" className="cu-arrow" aria-label="Previous" onClick={() => setI((v) => (v - 1 + n) % n)}>
                  <ArrowIcon dir="prev" />
                </button>
                <button type="button" className="cu-arrow" aria-label="Next" onClick={() => setI((v) => (v + 1) % n)}>
                  <ArrowIcon dir="next" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * `.section_partners` — putty block: pill, two-line headline and copy on
 * the left, a 4-column grid of 210/260 cream cards on the right (black logo
 * top-left, name bottom-left; the partner photo and white logo on hover).
 */
export function Partners({ data }: { data: CuPartners }) {
  return (
    <section className="relative overflow-hidden bg-[var(--cu-white-300)]">
      <Lines invert />
      <div className="cu-pad cu-section relative z-[1]">
        <div className="cu-container">
          <div className="grid grid-cols-[auto_auto] items-start justify-between gap-10 max-[991px]:grid-cols-1 max-[767px]:flex max-[767px]:flex-col max-[767px]:gap-11">
            <div className="flex max-w-[27.5rem] flex-col items-start gap-10">
              <Reveal className="cu-fade">
                <Pill>{data.pill}</Pill>
              </Reveal>
              <RevealHeading text={data.heading} />
              <Reveal className="cu-fade max-w-[24.29rem] text-[var(--cu-black-500)]" style={{ ["--d" as string]: "0.15s" }}>
                <div className="leading-[1.4]">
                  {data.paragraphs.map((p, i) => (
                    <p key={p} className={cn(i > 0 && "mt-[1.4em]")}>
                      {p}
                    </p>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="max-[767px]:w-full">
              <div className="grid grid-cols-4 gap-5 max-[767px]:grid-cols-2 max-[767px]:gap-3">
                {data.items.map((p) => (
                  <a key={p.name} href={p.href} target="_blank" rel="noreferrer" className="cu-partner relative flex flex-col items-start justify-between gap-8 bg-[var(--cu-white-200)] px-5 py-[1.88rem] text-[var(--cu-white-100)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.photo} alt="" className="cu-partner-photo absolute inset-0 h-full w-full object-cover max-[991px]:hidden" />
                    <div className="cu-partner-overlay absolute inset-0 bg-black max-[767px]:hidden" />
                    <div className="relative flex h-full flex-col items-start justify-between gap-8">
                      <div className="relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.logoWhite} alt="" className="cu-logo-white max-h-[3.13rem] w-auto max-[767px]:hidden" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.logoBlack} alt={p.name} className="cu-logo-black absolute top-0 left-0 max-h-[3.13rem] w-auto max-[767px]:static" />
                      </div>
                      <div className="cu-partner-name text-[0.875rem]">{p.name}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PostCard({ post, cta }: { post: CuPost; cta: string }) {
  return (
    <Reveal className="cu-fade relative flex w-full flex-col justify-between gap-6 bg-[var(--cu-white-100)] p-5 max-[767px]:gap-[3.75rem]">
      <div className="grid grid-cols-1 gap-8 max-[767px]:gap-5">
        <div className="relative min-h-[19rem] w-full overflow-hidden">
          <ParallaxImage src={post.image} alt="" />
        </div>
        <div className="flex max-w-[46.56rem] flex-col items-start gap-5">
          <Pill>{post.category}</Pill>
          <h3 className="cu-h3">{post.title}</h3>
          <div className="cu-2lines text-[var(--cu-black-600)]">{post.excerpt}</div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button link={{ label: cta, href: post.href }} orange bare />
      </div>
    </Reveal>
  );
}

/**
 * `.section_blogs` — two rows of white cards on the putty ground, the first
 * row 1fr/.65fr and the second inverted so the wide card alternates sides.
 */
export function Blogs({ data }: { data: CuBlogs }) {
  return (
    <section id="press" className="relative overflow-hidden bg-[var(--cu-white-300)] pt-[9.38rem] pb-[7.5rem] max-[767px]:pt-[6.25rem] max-[767px]:pb-10">
      <Lines invert />
      <div className="cu-pad relative z-[1]">
        <div className="cu-container">
          <div className="flex flex-col gap-[7.5rem] max-[767px]:gap-10">
            <div className="flex max-w-[47.16rem] flex-col items-start gap-10 max-[767px]:gap-6">
              <Reveal className="cu-fade">
                <Pill>{data.pill}</Pill>
              </Reveal>
              <RevealHeading text={data.heading} />
            </div>
            <div className="grid grid-cols-1 gap-5 max-[767px]:gap-4">
              {data.rows.map((row, r) => (
                <div key={r} className={cn("grid gap-5 max-[767px]:grid-cols-1 max-[767px]:gap-4", r % 2 === 0 ? "grid-cols-[1fr_.65fr]" : "grid-cols-[.65fr_1fr]")}>
                  {row.map((p) => (
                    <PostCard key={p.title} post={p} cta={data.cta} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * `.section_cta` — maroon panel with the centred headline, copy and orange
 * button; a column of rocks pinned to the left edge, the large rock bottom-
 * right, and the 2px rule with its thicker centre tick along the bottom.
 */
export function Cta({ data }: { data: CuCta }) {
  return (
    <section id="contact" className="relative overflow-hidden pb-20 text-[var(--cu-white-100)]">
      <div className="cu-pad relative z-[1]">
        <div className="cu-container">
          <div className="relative flex min-h-[34.63rem] flex-col items-center bg-[var(--cu-red-200)] pt-[7.5rem] text-center max-[767px]:min-h-0 max-[767px]:gap-[4.25rem] max-[767px]:pt-20">
            <div className="relative z-[2] flex max-w-[62.75rem] flex-col gap-[3.19rem] max-[767px]:gap-10">
              <div className="flex flex-col items-center gap-10 max-[767px]:px-3">
                <RevealHeading text={data.heading} />
                <Reveal className="cu-fade max-w-[33.25rem]" style={{ ["--d" as string]: "0.2s" }}>
                  <div>{data.description}</div>
                </Reveal>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button link={data.cta} orange bare />
              </div>
            </div>
            <div className="absolute inset-y-0 left-0 h-full overflow-hidden max-[767px]:top-[8%] max-[767px]:bottom-auto max-[767px]:h-auto max-[767px]:w-[24%]" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.imageLeft} alt="" width={314} height={554} className="h-full w-full max-[767px]:h-auto" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.imageRight} alt="" width={668} height={912} className="absolute right-0 bottom-[-7%] h-[85%] w-auto max-[767px]:h-auto max-[767px]:max-w-[40%]" aria-hidden="true" />
            <div className="relative mt-auto mb-16 flex h-0.5 w-full flex-col items-center justify-center bg-[#663332]">
              <div className="absolute z-[1] mt-[5px] h-[5px] w-[5.19rem] bg-[#663332]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * `.footer_component` — terracotta top with the two link columns and the
 * coordinates mark hanging off the bottom-right; the four-layer CURA
 * wordmark dropping in on the mint ground; legal row underneath.
 */
export function Footer({ data }: { data: CuFooter }) {
  return (
    <footer className="bg-[var(--cu-green-100)]">
      <div className="relative bg-[#e07652] pt-20 pb-[7.88rem] leading-[1.5] text-[var(--cu-white-200)] max-[767px]:py-[3.75rem]">
        <div className="cu-pad">
          <div className="cu-container">
            <div className="relative grid grid-cols-[.75fr_auto] items-start gap-x-[8vw] gap-y-4 max-[991px]:grid-cols-1 max-[991px]:gap-y-16 max-[767px]:gap-y-20">
              <div className="flex max-w-[31.25rem] flex-col gap-[1.88rem] pl-5 max-[767px]:pl-2" />
              <div className="grid grid-cols-2 items-start gap-x-8 gap-y-4 max-[991px]:pl-5 max-[767px]:grid-cols-1 max-[767px]:gap-y-10 max-[767px]:pl-2">
                {data.columns.map((c) => (
                  <div key={c.label} className="flex flex-col gap-4">
                    <div className="uppercase opacity-50">{c.label}</div>
                    <div className="flex flex-col items-start gap-4">
                      {c.links.map((l) => (
                        <a key={l.label} href={l.href} className="cu-footer-link">
                          {l.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.decor} alt="" width={36} height={58} className="cu-footer-decor" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      <div className="px-[1.5vw] pt-10">
        <Reveal as="div" threshold={0.1}>
          <a href="/cura" className="relative block w-full overflow-hidden" aria-label="CURA">
            {data.logoLayers.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" width={1401} height={312} className={cn("cu-footer-logo", i > 0 && "absolute inset-0")} style={{ ["--i" as string]: i }} />
            ))}
          </a>
        </Reveal>
      </div>

      <div className="pt-4 pb-5 max-[767px]:pt-10">
        <div className="cu-pad">
          <div className="cu-container">
            <div className="flex items-center justify-between max-[767px]:flex-col max-[767px]:items-start max-[767px]:gap-6 max-[767px]:pb-4">
              <div className="text-[0.875rem] leading-[1.5] opacity-50 max-[767px]:mt-6">{data.credit}</div>
              <a href={data.agency.href} className="cu-legal-link no-underline" target="_blank" rel="noreferrer">
                {data.agency.label}
              </a>
              <div className="flex items-center gap-6 max-[767px]:flex-col max-[767px]:items-start max-[767px]:gap-4">
                {data.legal.map((l) => (
                  <a key={l.label} href={l.href} className="cu-legal-link">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
