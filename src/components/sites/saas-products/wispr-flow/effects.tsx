"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroRibbonSample, TestimonialCard } from "./types";

/**
 * Character-by-character wave button matching wisprflow.ai's signature CTA hover ripple.
 * Supports solid lilac (`#f0d7ff`), dark ink (`#1a1a1a`), or ivory (`#ffffeb`) variants
 * with crisp `2px` `#1a1a1a` border and subtle press offset.
 */
interface WavyButtonProps {
  label: string;
  onClick?: () => void;
  variant?: "lilac" | "dark" | "ivory" | "teal";
  size?: "sm" | "md" | "lg";
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  className?: string;
}

export function WavyButton({
  label,
  onClick,
  variant = "lilac",
  size = "md",
  leadingIcon,
  trailingIcon,
  className = "",
}: WavyButtonProps) {
  const variantClasses: Record<NonNullable<WavyButtonProps["variant"]>, string> = {
    lilac:
      "bg-[#f0d7ff] text-[#1a1a1a] border-2 border-[#1a1a1a] hover:bg-[#e7c4ff] shadow-[0_2px_0_#1a1a1a] active:translate-y-[1px] active:shadow-none",
    dark: "bg-[#1a1a1a] text-[#ffffeb] border-2 border-[#1a1a1a] hover:bg-[#2b2b2b]",
    ivory:
      "bg-[#ffffeb] text-[#1a1a1a] border-2 border-[#1a1a1a] hover:bg-[#e4e4d0]",
    teal: "bg-[#034f46] text-[#ffffeb] border-2 border-[#1a1a1a] hover:bg-[#046458]",
  };

  const sizeClasses: Record<NonNullable<WavyButtonProps["size"]>, string> = {
    sm: "px-3.5 py-2 text-[13px] rounded-lg gap-1.5",
    md: "px-5 py-3 text-[15px] rounded-lg gap-2",
    lg: "px-6 py-3.5 text-[16px] rounded-[10px] gap-2.5",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`wf-btn-wave inline-flex items-center justify-center font-wf-sans font-semibold leading-none tracking-[-0.01em] transition-colors cursor-pointer select-none whitespace-nowrap ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {leadingIcon ? <span className="shrink-0 flex items-center">{leadingIcon}</span> : null}
      <span aria-label={label} className="inline-flex items-center">
        {Array.from(label).map((ch, idx) => (
          <span
            key={`${idx}-${ch}`}
            className="wf-char"
            style={{ "--wf-char-i": idx } as React.CSSProperties}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
      {trailingIcon ? <span className="shrink-0 flex items-center">{trailingIcon}</span> : null}
    </button>
  );
}

/**
 * Scroll-scrubbed container mimicking wisprflow.ai's signature `data-corners` attribute:
 * top and bottom corners morph smoothly from flat (`0px`) toward deeply rounded (`80px` desktop / `40px` mobile)
 * based on section position inside the viewport.
 */
interface ScrollCornerSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function ScrollCornerSection({
  children,
  className = "",
  id,
}: ScrollCornerSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [radiusPx, setRadiusPx] = useState<number>(48);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const isMobile = window.innerWidth < 768;
      const maxRadius = isMobile ? 40 : 80;
      const progress = Math.min(1, Math.max(0, 1 - Math.abs(rect.top - vh * 0.12) / (vh * 0.9)));
      const next = Math.round(maxRadius * (0.45 + progress * 0.55));
      setRadiusPx((prev) => (Math.abs(prev - next) >= 2 ? next : prev));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`relative overflow-hidden transition-[border-radius] duration-150 ${className}`}
      style={{ borderRadius: `${radiusPx}px` }}
    >
      {children}
    </section>
  );
}

/**
 * Geometric 6-bar Wispr waveform mark rendered crisp in vector SVG.
 */
export function FlowWaveformMark({
  color = "#1a1a1a",
  animated = false,
  className = "w-5 h-5",
}: {
  color?: string;
  animated?: boolean;
  className?: string;
}) {
  const bars = [
    { x: 2, y: 7, h: 10, delay: "0ms" },
    { x: 6, y: 4, h: 16, delay: "120ms" },
    { x: 10, y: 2, h: 20, delay: "240ms" },
    { x: 14, y: 5, h: 14, delay: "360ms" },
    { x: 18, y: 3, h: 18, delay: "180ms" },
    { x: 22, y: 8, h: 8, delay: "300ms" },
  ];

  return (
    <svg
      viewBox="0 0 26 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {bars.map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={bar.y}
          width="2.4"
          height={bar.h}
          rx="1.2"
          fill={color}
          className={animated ? "wf-wave-bar" : undefined}
          style={animated ? { animationDelay: bar.delay } : undefined}
        />
      ))}
    </svg>
  );
}

/**
 * Interactive Hero curved speech-to-text ribbon inspired by wisprflow.ai's `#curve2` visual.
 * Raw hesitated speech flows in on the left arch through a centered live Flow dock and exits
 * onto a crisp `#1a1a1a` ribbon as structured writing.
 */
export function HeroSpeechRibbon({
  samples,
}: {
  samples: HeroRibbonSample[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [phaseOffset, setPhaseOffset] = useState(0);
  const pathIdLeft = useId().replace(/:/g, "");
  const pathIdRight = useId().replace(/:/g, "");
  const sample = samples[activeIndex] ?? samples[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhaseOffset((prev) => (prev + 1) % 360);
    }, 80);
    return () => window.clearInterval(timer);
  }, []);

  const leftStartOffset = `${((phaseOffset * 0.08) % 14).toFixed(1)}%`;

  return (
    <div className="w-full max-w-[78rem] mx-auto px-4 md:px-10 mt-6 md:mt-10">
      {/* Sample switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
        {samples.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`px-3.5 py-1.5 rounded-full font-wf-sans text-xs font-semibold border transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#1a1a1a] text-[#ffffeb] border-[#1a1a1a]"
                  : "bg-[#e4e4d0]/70 text-[#1a1a1a]/75 border-[#1a1a1a]/20 hover:border-[#1a1a1a]/50"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Tactile curved ribbon stage */}
      <div className="relative rounded-[28px] md:rounded-[40px] border-2 border-[#1a1a1a]/15 bg-[#e4e4d0]/55 px-4 py-7 md:px-8 md:py-10 overflow-hidden">
        {/* Desktop SVG curved path showcase */}
        <div className="hidden md:block relative">
          <svg
            viewBox="0 0 1120 220"
            className="w-full h-[185px] overflow-visible"
            role="img"
            aria-label="Live spoken speech transforming into structured text"
          >
            <defs>
              <path
                id={pathIdLeft}
                d="M -20 148 C 120 40, 320 45, 520 110"
              />
              <path
                id={pathIdRight}
                d="M 628 110 C 800 170, 965 65, 1140 112"
              />
            </defs>

            {/* Left soft dotted guide */}
            <use
              href={`#${pathIdLeft}`}
              fill="none"
              stroke="#1a1a1a"
              strokeOpacity="0.16"
              strokeWidth="2"
              strokeDasharray="6 6"
            />

            {/* Right bold solid ribbon (#1a1a1a capsule background track) */}
            <use
              href={`#${pathIdRight}`}
              fill="none"
              stroke="#1a1a1a"
              strokeWidth="44"
              strokeLinecap="round"
            />

            <text
              fill="#555548"
              fontSize="16"
              fontFamily="WfFigtree, sans-serif"
              fontWeight="500"
            >
              <textPath href={`#${pathIdLeft}`} startOffset={leftStartOffset}>
                &ldquo;uh, let&apos;s move the review — actually make it Wednesday...&rdquo;
              </textPath>
            </text>

            <text
              fill="#ffffeb"
              fontSize="15.5"
              fontFamily="WfFigtree, sans-serif"
              fontWeight="600"
              dy="5"
            >
              <textPath href={`#${pathIdRight}`} startOffset="14%">
                {sample.cleanedOutput.slice(0, 50)}
              </textPath>
            </text>
          </svg>

          {/* Center floating Flow dock */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="flex items-center gap-3 px-5 py-3 rounded-full bg-[#1a1a1a] text-[#ffffeb] border-2 border-[#ffffeb]/20 shadow-xl">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#ff6c4c] animate-pulse" />
              <FlowWaveformMark color="#f0d7ff" animated className="w-6 h-5" />
              <span className="font-wf-mono text-[11px] uppercase tracking-[0.08em] text-[#e4e4d0]">
                Flow active
              </span>
            </div>
          </div>
        </div>

        {/* Synchronized structured text comparison card (visible desktop & mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 mt-2 md:mt-0">
          <div className="rounded-2xl bg-[#ffffeb] border border-[#1a1a1a]/15 p-4 md:p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="font-wf-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1a1a1a]/60">
                Raw spoken audio
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#ff6c4c]/20 text-[#7f1c34] font-wf-sans text-[11px] font-semibold">
                Fillers &amp; edits detected
              </span>
            </div>
            <p className="font-wf-sans text-[14px] md:text-[15px] leading-relaxed text-[#1a1a1a]/85">
              {sample.rawSegments.map((seg, idx) =>
                seg.kind === "plain" ? (
                  <span key={idx}>{seg.text}</span>
                ) : seg.kind === "filler" ? (
                  <span
                    key={idx}
                    className="inline px-1.5 py-0.5 mx-0.5 rounded bg-[#ff6c4c]/20 text-[#7f1c34] line-through decoration-[#ff6c4c]"
                  >
                    {seg.text.trim()}
                  </span>
                ) : (
                  <span
                    key={idx}
                    className="inline px-1.5 py-0.5 mx-0.5 rounded bg-[#f0d7ff] text-[#1a1a1a] font-medium"
                  >
                    {seg.text.trim()}
                  </span>
                )
              )}{" "}
            </p>
          </div>

          <div className="flex md:flex-col items-center justify-center gap-1.5 py-1">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#1a1a1a] text-[#ffffeb] shadow-md">
              <FlowWaveformMark color="#f0d7ff" animated className="w-5 h-4" />
              <span className="font-wf-mono text-[11px] tracking-wider">CLEANED</span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#1a1a1a] text-[#ffffeb] p-4 md:p-5 border-2 border-[#1a1a1a]">
            <div className="flex items-center justify-between mb-2">
              <span className="font-wf-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#f0d7ff]">
                Pasted in app
              </span>
              <span className="font-wf-mono text-[11px] text-[#35e095]">
                {sample.durationLabel}
              </span>
            </div>
            <p className="font-wf-sans text-[15px] md:text-[16px] font-medium leading-relaxed text-[#ffffeb]">
              {sample.cleanedOutput}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3D cylindrical testimonial carousel modeled after wisprflow.ai's `testiv2_wrap` slider.
 */
export function TestimonialsDeck({ cards }: { cards: TestimonialCard[] }) {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + cards.length) % cards.length);
  const next = () => setActive((i) => (i + 1) % cards.length);

  const getOffset = (idx: number) => {
    let diff = idx - active;
    const half = Math.floor(cards.length / 2);
    if (diff > half) diff -= cards.length;
    if (diff < -half) diff += cards.length;
    return diff;
  };

  return (
    <div className="w-full">
      {/* Desktop cylindrical perspective stage */}
      <div
        className="hidden md:flex relative h-[430px] items-center justify-center overflow-hidden"
        style={{ perspective: "1300px" }}
      >
        {cards.map((card, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const isHidden = abs > 2;
          const translateX = offset * 330;
          const translateZ = -abs * 110;
          const rotateY = offset * -14;
          const scale = abs === 0 ? 1 : abs === 1 ? 0.91 : 0.82;
          const opacity = abs === 0 ? 1 : abs === 1 ? 0.88 : 0.55;

          return (
            <article
              key={card.id}
              onClick={() => setActive(idx)}
              style={{
                backgroundColor: card.bgColor,
                color: card.textColor,
                transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity: isHidden ? 0 : opacity,
                zIndex: 20 - abs,
                pointerEvents: isHidden ? "none" : "auto",
              }}
              className="absolute w-[355px] h-[390px] rounded-[28px] p-7 flex flex-col justify-between border-2 border-[#1a1a1a]/15 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  {card.avatar ? (
                    <img
                      src={card.avatar}
                      alt={card.author}
                      className="w-14 h-14 rounded-2xl object-cover border border-[#1a1a1a]/15"
                    />
                  ) : card.badgeLogo ? (
                    <img
                      src={card.badgeLogo}
                      alt={card.author}
                      className="h-8 w-auto object-contain"
                    />
                  ) : (
                    <span className="font-wf-mono text-xs uppercase tracking-wider font-bold">
                      {card.author}
                    </span>
                  )}

                  {card.metricLeft || card.metricRight ? (
                    <div className="flex items-center gap-3 text-right">
                      {card.metricLeft ? (
                        <div>
                          <div className="font-wf-display text-2xl leading-none font-normal">
                            {card.metricLeft.value}
                          </div>
                          <div className="font-wf-sans text-[11px] opacity-75">
                            {card.metricLeft.label}
                          </div>
                        </div>
                      ) : null}
                      {card.metricRight ? (
                        <div>
                          <div className="font-wf-display text-2xl leading-none font-normal">
                            {card.metricRight.value}
                          </div>
                          <div className="font-wf-sans text-[11px] opacity-75">
                            {card.metricRight.label}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                <p className="font-wf-display text-[26px] leading-[1.14] tracking-[-0.02em]">
                  &ldquo;{card.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-current/15 flex items-center justify-between">
                <div>
                  <div className="font-wf-sans font-bold text-sm">{card.author}</div>
                  <div className="font-wf-sans text-xs opacity-75">{card.role}</div>
                </div>
                {card.badgeLogo && card.avatar ? (
                  <img
                    src={card.badgeLogo}
                    alt={`${card.author} mark`}
                    className="h-6 w-auto object-contain"
                  />
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      {/* Mobile single active card */}
      <div className="md:hidden px-4">
        {cards[active] ? (
          <article
            style={{
              backgroundColor: cards[active].bgColor,
              color: cards[active].textColor,
            }}
            className="rounded-[24px] p-6 min-h-[300px] flex flex-col justify-between border border-[#1a1a1a]/15"
          >
            <div>
              {cards[active].avatar ? (
                <img
                  src={cards[active].avatar}
                  alt={cards[active].author}
                  className="w-12 h-12 rounded-xl object-cover mb-4"
                />
              ) : null}
              <p className="font-wf-display text-[24px] leading-[1.15] tracking-[-0.02em]">
                &ldquo;{cards[active].quote}&rdquo;
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-current/15">
              <div className="font-wf-sans font-bold text-sm">{cards[active].author}</div>
              <div className="font-wf-sans text-xs opacity-75">{cards[active].role}</div>
            </div>
          </article>
        ) : null}
      </div>

      {/* Carousel controls */}
      <div className="flex items-center justify-center gap-3 mt-7">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous testimonial"
          className="w-11 h-11 rounded-full bg-[#ffffeb] text-[#1a1a1a] border-2 border-[#1a1a1a] flex items-center justify-center hover:bg-[#f0d7ff] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-1.5">
          {cards.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`View testimonial from ${c.author}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === active ? "w-7 bg-[#f0d7ff]" : "w-2 bg-[#ffffeb]/35 hover:bg-[#ffffeb]/65"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          className="w-11 h-11 rounded-full bg-[#ffffeb] text-[#1a1a1a] border-2 border-[#1a1a1a] flex items-center justify-center hover:bg-[#f0d7ff] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
