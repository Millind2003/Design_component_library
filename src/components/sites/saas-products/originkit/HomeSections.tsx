"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { AppWorkbench } from "./AppWorkbench";
import { ENGINE_NODES, GOAL_WORDS, OK_ASSETS, SHOWCASE_ROWS } from "./data";
import { AppleIcon, DiscordIcon } from "./OriginKitShell";

export function HomeSections({
  onOpenInvite,
}: {
  onOpenInvite: () => void;
}) {
  return (
    <div id="top">
      <HeroSection onOpenInvite={onOpenInvite} />
      <ShowcaseWallSection />
      <CreativeEngineSection />
      <GoalRevealSection />
      <BottomTicketCtaSection onOpenInvite={onOpenInvite} />
    </div>
  );
}

/* ── 1. Hero & Embedded Interactive Workbench ───────────────────────────────── */
function HeroSection({ onOpenInvite }: { onOpenInvite: () => void }) {
  return (
    <section className="relative pt-24 md:pt-28 overflow-hidden bg-black">
      {/* Warm Vertical-Curtain Glow backdrop */}
      <div
        aria-hidden="true"
        className="ok-curtain-bg absolute inset-0 opacity-75 pointer-events-none"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, #000 18% 58%, transparent 88%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, #000 18% 58%, transparent 88%)",
        }}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 md:px-6 pt-6 md:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.75fr)] gap-8 items-end">
          {/* Left Hero Heading */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 font-ok-sans text-[12.5px] font-medium text-[#e4e4e7] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#fd5a1e] shadow-[0_0_8px_#fd5a1e]" />
              <span>A New Era of Website Creation</span>
            </div>

            <h1 className="font-ok-sans font-medium text-[38px] sm:text-[50px] md:text-[60px] leading-[1.05] tracking-[-0.04em] text-[#f7f7f7]">
              If you can imagine it,
              <br />
              you can build it.
            </h1>
          </div>

          {/* Right Lede & macOS CTA */}
          <div className="lg:pb-1 space-y-4">
            <p className="font-ok-sans text-[16px] md:text-[17px] leading-[1.6] text-white/90 max-w-[34ch]">
              A new way to design, build and publish high-quality marketing websites with AI.
            </p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={onOpenInvite}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-[9px] bg-[#fcfcfc] hover:bg-[#e4e4e6] text-[#111112] font-ok-sans text-[14.5px] font-medium transition-colors cursor-pointer"
              >
                <AppleIcon className="w-3.5 h-3.5" />
                <span>Download for macOS</span>
              </button>
              <div className="font-ok-mono text-[12px] text-[#b7b7b8]">
                For Mac with Apple silicon
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Mac App Workbench */}
      <div className="relative z-10">
        <AppWorkbench onOpenInvite={onOpenInvite} />
      </div>

      {/* Smooth dark fade seam into Showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-24 -mt-20 relative z-20 bg-gradient-to-b from-transparent via-black/85 to-black"
      />
    </section>
  );
}

/* ── 2. Showcase Wall ("Built with OriginKit") ─────────────────────────────── */
function ShowcaseWallSection() {
  return (
    <section
      id="showcase"
      className="relative py-20 md:py-28 bg-black overflow-hidden"
    >
      {/* 3-Row Staggered Website Wall */}
      <div className="space-y-5 opacity-85">
        {SHOWCASE_ROWS.map((row, rowIdx) => {
          const isReverse = rowIdx % 2 === 1;
          const items = [...row, ...row];
          return (
            <div key={rowIdx} className="ok-marquee-row overflow-hidden">
              <div
                className={`flex gap-5 w-max ${
                  isReverse ? "ok-marquee-r" : "ok-marquee-l"
                }`}
              >
                {items.map((tile, idx) => (
                  <div
                    key={`${tile.id}-${idx}`}
                    className="w-[290px] sm:w-[390px] md:w-[460px] aspect-video rounded-[14px] overflow-hidden border border-white/10 bg-[#141416] shrink-0"
                  >
                    <img
                      src={tile.image}
                      alt={tile.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Edge Vignette Mask + Floating Headline Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(65% 58% at 50% 44%, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.88) 78%, #000000 100%)",
        }}
      />

      <div className="pointer-events-none absolute inset-x-0 top-12 md:top-20 flex flex-col items-center text-center px-5 z-10">
        <span className="font-ok-sans font-medium text-[20px] md:text-[26px] text-[#f7f7f7] tracking-[-0.02em]">
          Built with
        </span>
        <h2 className="ok-bwt-mark font-ok-sans font-semibold text-[70px] sm:text-[130px] md:text-[184px] leading-[1.02] tracking-[-0.055em]">
          OriginKit
        </h2>
        <p className="font-ok-sans text-[15px] md:text-[18px] text-[#e4e4e7]/90 mt-2">
          What once took weeks, now built with AI in hours.
        </p>
      </div>
    </section>
  );
}

/* ── 3. Interactive Creative Engine Circuit Diagram ────────────────────────── */
function CreativeEngineSection() {
  const [activeNodeId, setActiveNodeId] = useState<string>("publishing");
  const [pulseCount, setPulseCount] = useState(1);
  const [soundOn, setSoundOn] = useState(false);

  const playChime = (hue: number) => {
    if (!soundOn || typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 320 + hue * 8;
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    } catch {
      // Ignore audio errors if blocked by browser autoplay policy
    }
  };

  const triggerNode = (id: string, hue: number) => {
    setActiveNodeId(id);
    setPulseCount((c) => c + 1);
    playChime(hue);
  };

  const activeNode =
    ENGINE_NODES.find((n) => n.id === activeNodeId) ?? ENGINE_NODES[0];

  return (
    <section id="system" className="py-20 md:py-28 bg-black px-4 md:px-8">
      <div className="max-w-[1120px] mx-auto">
        <div className="text-center max-w-[42rem] mx-auto mb-12">
          <div className="font-ok-mono text-[12px] font-medium uppercase tracking-[0.18em] text-[#fd5a1e] mb-3">
            The Creative Engine
          </div>
          <h2 className="font-ok-sans font-medium text-[34px] sm:text-[46px] md:text-[56px] leading-[1.08] tracking-[-0.025em] text-[#f7f7f7]">
            We build the system.
            <br />
            You push the boundaries.
          </h2>
        </div>

        {/* Diagram Card */}
        <div className="relative rounded-[24px] bg-[#0b0a0c] border border-[#232326] overflow-hidden p-6 md:p-10">
          {/* Warm ambient diagonal streaks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(45% 45% at 78% 35%, rgba(253,90,30,0.34), transparent 70%), radial-gradient(40% 40% at 22% 72%, rgba(255,173,47,0.18), transparent 72%)",
            }}
          />

          {/* Top Sound Toggle */}
          <div className="relative z-20 flex items-center justify-between gap-4 mb-4">
            <span className="font-ok-mono text-[11px] uppercase tracking-[0.14em] text-[#8a8a90]">
              Signal active:{" "}
              <span className="text-[#ffad2f]">{activeNode.label}</span>
            </span>
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              aria-pressed={soundOn}
              className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full border border-[#2a2a2d] bg-white/[0.03] font-ok-mono text-[11px] uppercase tracking-[0.06em] text-[#b7b7b8] hover:text-white cursor-pointer"
            >
              {soundOn ? (
                <Volume2 className="w-3.5 h-3.5 text-[#ffad2f]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span>{soundOn ? "Sound on" : "Sound off"}</span>
            </button>
          </div>

          {/* Desktop Interactive SVG Traces + Node Buttons */}
          <div className="hidden lg:block relative h-[540px] w-full max-w-[1000px] mx-auto">
            <svg
              viewBox="0 0 1000 560"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {ENGINE_NODES.map((node) => {
                const isHot = node.id === activeNodeId;
                return (
                  <g key={`${node.id}-${isHot ? pulseCount : 0}`}>
                    <path
                      d={node.pathD}
                      fill="none"
                      stroke={isHot ? "rgba(255,173,47,0.55)" : "rgba(255,255,255,0.14)"}
                      strokeWidth={isHot ? 1.8 : 1.1}
                    />
                    {isHot ? (
                      <>
                        <path
                          d={node.pathD}
                          fill="none"
                          stroke="#fd5a1e"
                          strokeWidth="7"
                          strokeLinecap="round"
                          className="ok-signal-dash opacity-40"
                          style={{ filter: "blur(3px)" }}
                        />
                        <path
                          d={node.pathD}
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          className="ok-signal-dash"
                        />
                      </>
                    ) : null}
                  </g>
                );
              })}
            </svg>

            {/* Center ORIGINKIT SYSTEMS Chip */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[156px] h-[156px] rounded-[30px] bg-[#131214] border border-white/15 shadow-[0_0_50px_rgba(253,90,30,0.28)] flex flex-col items-center justify-center gap-3 z-10">
              <img
                src={OK_ASSETS.logo}
                alt="OriginKit Core"
                className="w-12 h-12 object-contain drop-shadow-[0_0_16px_rgba(253,90,30,0.65)]"
              />
              <span className="font-ok-mono text-[9.5px] uppercase tracking-[0.2em] text-[#8a8a90]">
                ORIGINKIT SYSTEMS
              </span>
            </div>

            {/* 11 Surrounding Interactive Pill Buttons */}
            {ENGINE_NODES.map((node) => {
              const isHot = node.id === activeNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => triggerNode(node.id, node.hue)}
                  style={{
                    left: `${(node.x / 1000) * 100}%`,
                    top: `${(node.y / 560) * 100}%`,
                  }}
                  className={`ok-node-pill -translate-x-1/2 -translate-y-1/2 absolute z-10 inline-flex items-center gap-2.5 h-11 px-3.5 rounded-[14px] font-ok-sans text-[13px] font-medium whitespace-nowrap transition-transform hover:scale-[1.03] cursor-pointer ${
                    isHot
                      ? "text-[#ffffff] ring-1 ring-[#ffad2f]/60"
                      : "text-[#e4e4e7]/90"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg flex items-center justify-center border text-[11px] font-ok-mono ${
                      isHot
                        ? "bg-[#fd5a1e]/20 border-[#fd5a1e] text-[#ffad2f]"
                        : "bg-white/[0.04] border-white/10 text-[#8a8a90]"
                    }`}
                  >
                    &#9671;
                  </span>
                  <span>{node.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile/Tablet Interactive Grid Fallback */}
          <div className="lg:hidden relative z-10 space-y-5 my-4">
            <div className="mx-auto w-32 h-32 rounded-[26px] bg-[#131214] border border-white/15 shadow-[0_0_40px_rgba(253,90,30,0.28)] flex flex-col items-center justify-center gap-2">
              <img src={OK_ASSETS.logo} alt="" className="w-10 h-10 object-contain" />
              <span className="font-ok-mono text-[9px] uppercase tracking-[0.16em] text-[#8a8a90]">
                ORIGINKIT SYSTEMS
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ENGINE_NODES.map((node) => {
                const isHot = node.id === activeNodeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => triggerNode(node.id, node.hue)}
                    className={`ok-node-pill h-11 px-3.5 rounded-[14px] flex items-center gap-2.5 font-ok-sans text-xs font-medium text-left cursor-pointer ${
                      isHot ? "ring-1 ring-[#ffad2f]/60 text-white" : "text-[#d4d4d8]"
                    }`}
                  >
                    <span className="text-[#ffad2f]">&#9671;</span>
                    <span>{node.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 pt-6 mt-4 border-t border-white/[0.08] text-center">
            <p className="font-ok-sans text-[15px] text-[#e4e4e7] max-w-[44ch] mx-auto leading-relaxed">
              We keep evolving the system behind your AI, giving you more freedom to explore, experiment and create.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 4. Scroll-Scrubbed Goal Manifesto ─────────────────────────────────────── */
function GoalRevealSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0.55);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    let raf = 0;

    const measure = () => {
      raf = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const raw = (vh * 0.85 - rect.top) / (vh * 0.72 + rect.height * 0.35);
      const clamped = Math.min(1, Math.max(0.15, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-36 bg-black px-5 md:px-8"
    >
      <div className="max-w-[1060px] mx-auto">
        <div className="inline-flex items-center gap-2 font-ok-mono text-[12px] font-medium uppercase tracking-[0.2em] text-[#8a8a90] mb-8">
          <span className="w-2 h-2 rounded-full bg-[#fd5a1e]" />
          <span>OUR GOAL</span>
        </div>

        <p className="font-ok-sans font-medium text-[30px] sm:text-[48px] md:text-[62px] leading-[1.18] tracking-[-0.035em] flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]">
          {GOAL_WORDS.map((item, idx) => {
            const threshold = (idx / GOAL_WORDS.length) * 0.85;
            const localQ = Math.min(1, Math.max(0.22, (progress - threshold) * 4.5));
            const colorStyle = item.accent
              ? localQ > 0.7
                ? "text-[#ff9c3b] drop-shadow-[0_0_24px_rgba(253,90,30,0.45)]"
                : "text-[#fd5a1e]/75"
              : "text-[#f7f7f7]";

            return (
              <span
                key={`${item.text}-${idx}`}
                className={`inline-block transition-all duration-200 ${colorStyle}`}
                style={{
                  opacity: localQ,
                  filter: `blur(${((1 - localQ) * 4).toFixed(1)}px)`,
                  transform: `translateY(${((1 - localQ) * 10).toFixed(1)}px)`,
                }}
              >
                {item.text}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}

/* ── 5. Bottom CTA + Warm Cream Perforated Ticket Card ─────────────────────── */
function BottomTicketCtaSection({
  onOpenInvite,
}: {
  onOpenInvite: () => void;
}) {
  return (
    <section className="relative py-20 md:py-28 px-4 md:px-8 bg-black overflow-hidden">
      <div className="relative max-w-[1260px] mx-auto rounded-[28px] overflow-hidden border border-white/10">
        {/* Diagonal warm silk gradient backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(75% 75% at 78% 38%, rgba(253,90,30,0.72), transparent 62%), radial-gradient(60% 60% at 24% 72%, rgba(180,55,15,0.45), transparent 65%), #0c0908",
          }}
        />

        <div className="relative z-10 py-16 md:py-24 px-5 md:px-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/35 border border-white/15 font-ok-sans text-[12px] text-[#fff6ef] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ffad2f]" />
            <span>Begin today</span>
          </div>

          <h2
            className="font-ok-sans font-semibold text-[42px] sm:text-[68px] md:text-[88px] leading-[0.98] tracking-[-0.055em] text-[#fff6ef] max-w-[14ch] mx-auto mb-5"
            style={{ textShadow: "0 2px 24px rgba(14,14,15,0.55)" }}
          >
            Let&apos;s build the next generation{" "}
            <em className="italic font-normal">of the web.</em>
          </h2>

          <p className="font-ok-sans text-[15px] md:text-[17px] text-[#fff6ef]/85 max-w-[44ch] mx-auto mb-12 leading-relaxed">
            Download OriginKit and join a growing community of designers,
            developers and creators exploring what&apos;s possible.
          </p>

          {/* Warm Cream Perforated Split Ticket Card */}
          <div className="relative max-w-[900px] mx-auto rounded-[20px] bg-[#f6efe9] text-[#1a1310] grid grid-cols-1 md:grid-cols-2 shadow-[0_28px_80px_rgba(0,0,0,0.55)] overflow-hidden">
            {/* Top & bottom circular ticket cutouts on desktop */}
            <span
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 -top-3.5 -translate-x-1/2 w-7 h-7 rounded-full bg-[#1a0d07]"
            />
            <span
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 -bottom-3.5 -translate-x-1/2 w-7 h-7 rounded-full bg-[#1a0d07]"
            />
            <span
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 top-5 bottom-5 border-l border-dashed border-[#1a1310]/20"
            />

            {/* Left Half: Download */}
            <div className="p-7 md:p-10 text-left flex flex-col justify-between gap-8 border-b md:border-b-0 border-dashed border-[#1a1310]/20">
              <div>
                <div className="mb-6 text-[#1a1310]">
                  <AppleIcon className="w-6 h-6" />
                </div>
                <h3 className="font-ok-sans font-semibold text-[25px] leading-[1.15] tracking-[-0.03em] mb-2">
                  Build your page
                  <br />
                  in one sitting.
                </h3>
                <p className="font-ok-sans text-[14px] text-[#5a4639]">
                  Say it in a sentence. Publish it in a click.
                </p>
              </div>

              <div className="pt-5 border-t border-[#1a1310]/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onOpenInvite}
                  className="inline-flex items-center gap-2 h-11 px-4 rounded-[8px] bg-[#1a1310] hover:bg-[#2c211c] text-[#fff6ef] font-ok-sans text-[13.5px] font-medium transition-colors cursor-pointer"
                >
                  <AppleIcon className="w-3.5 h-3.5" />
                  <span>Download for macOS</span>
                </button>
                <span className="font-ok-sans text-xs text-[#5a4639]">
                  Free &middot; Apple silicon
                </span>
              </div>
            </div>

            {/* Right Half: Discord */}
            <div className="p-7 md:p-10 text-left flex flex-col justify-between gap-8">
              <div>
                <div className="mb-6 text-[#5865f2]">
                  <DiscordIcon className="w-7 h-6" />
                </div>
                <h3 className="font-ok-sans font-semibold text-[25px] leading-[1.15] tracking-[-0.03em] mb-2">
                  Join us for
                  <br />
                  every release.
                </h3>
                <p className="font-ok-sans text-[14px] text-[#5a4639]">
                  New builds and updates, from our team.
                </p>
              </div>

              <div className="pt-5 border-t border-[#1a1310]/10 flex flex-wrap items-center justify-between gap-3">
                <a
                  href="https://discord.gg/FWd9TpWfE2"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-4 rounded-[8px] bg-[#5865f2] hover:bg-[#4752c4] text-white font-ok-sans text-[13.5px] font-medium transition-colors"
                >
                  <DiscordIcon className="w-4 h-4" />
                  <span>Join Discord</span>
                </a>
                <span className="font-ok-sans text-xs text-[#5a4639]">
                  Hear first what ships next
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
