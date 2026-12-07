"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Maximize2, Minimize2, Plus, Sparkles } from "lucide-react";
import {
  CANTO_BENCHMARKS,
  ENTERPRISE_LOGOS,
  FAQ_ITEMS,
  FEATURE_ITEMS,
  HERO_RIBBON_SAMPLES,
  HOW_IT_WORKS_STEPS,
  LANGUAGE_DEMOS,
  SECURITY_SEALS,
  SPEED_COMPARISON,
  TESTIMONIALS,
  TONE_DEMOS,
  WISPR_PATHS,
} from "./data";
import {
  FlowWaveformMark,
  HeroSpeechRibbon,
  ScrollCornerSection,
  TestimonialsDeck,
  WavyButton,
} from "./effects";
import type { FeatureKey, TonePresetKey } from "./types";

interface HomeSectionsProps {
  onOpenDownload: () => void;
  onGoPricing: () => void;
}

export function HomeSections({
  onOpenDownload,
  onGoPricing,
}: HomeSectionsProps) {
  return (
    <div>
      <HeroSection onOpenDownload={onOpenDownload} onGoPricing={onGoPricing} />
      <LogoWallSection />
      <SpeedComparisonSection />
      <HowItWorksSection />
      <FeatureShowcaseSection />
      <SecurityAndCantoSection />
      <TestimonialsSection />
      <SplitFaqSection />
      <FinalRunnerCtaSection onOpenDownload={onOpenDownload} />
    </div>
  );
}

/* ── 1. Hero Section ────────────────────────────────────────────────────────── */
function HeroSection({
  onOpenDownload,
  onGoPricing,
}: {
  onOpenDownload: () => void;
  onGoPricing: () => void;
}) {
  return (
    <section className="pt-10 pb-14 md:pt-14 md:pb-20 text-center">
      <div className="max-w-[66rem] mx-auto px-5 md:px-10">
        <h1 className="font-wf-display text-[56px] sm:text-[82px] md:text-[116px] leading-[0.86] tracking-[-0.04em] font-normal text-[#1a1a1a] mb-5 md:mb-7">
          Don&rsquo;t type,
          <br />
          just speak.
        </h1>

        <p className="font-wf-sans text-[17px] md:text-[21px] leading-[1.4] tracking-[-0.01em] text-[#1a1a1a]/80 max-w-[34ch] mx-auto mb-7 md:mb-8">
          The voice-to-text AI that turns speech into clear, polished writing in every app.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-3">
          <WavyButton
            label="Download for Mac"
            variant="lilac"
            size="lg"
            onClick={onOpenDownload}
            leadingIcon={
              <img
                src={WISPR_PATHS.appleDark}
                alt=""
                className="w-4 h-4 object-contain"
              />
            }
          />
          <WavyButton
            label="See plans"
            variant="ivory"
            size="lg"
            onClick={onGoPricing}
          />
        </div>

        <p className="font-wf-sans text-xs text-[#1a1a1a]/60">
          Available on Mac, Windows, iOS and Android
        </p>
      </div>

      <HeroSpeechRibbon samples={HERO_RIBBON_SAMPLES} />
    </section>
  );
}

/* ── 2. Enterprise Logo Wall (#1a1a1a ScrollCornerSection) ──────────────────── */
function LogoWallSection() {
  return (
    <div className="px-2 md:px-4">
      <ScrollCornerSection className="bg-[#1a1a1a] text-[#ffffeb] py-10 md:py-14">
        <div className="max-w-[78rem] mx-auto px-5 md:px-10">
          <p className="text-center font-wf-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#ffffeb]/65 mb-7 md:mb-9">
            USED BY PROFESSIONALS AT
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 items-center justify-items-center gap-y-7 gap-x-6">
            {ENTERPRISE_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center justify-center h-8 opacity-90 hover:opacity-100 transition-opacity"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  style={{ width: `${logo.width}px` }}
                  className="h-6 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </ScrollCornerSection>
    </div>
  );
}

/* ── 3. Speed Comparison Band (#034f46 ScrollCornerSection) ─────────────────── */
function SpeedComparisonSection() {
  const [expandedFlow, setExpandedFlow] = useState(false);

  return (
    <div className="px-2 md:px-4 mt-4 md:mt-6">
      <ScrollCornerSection className="bg-[#034f46] text-[#ffffeb] py-16 md:py-24">
        <div className="max-w-[78rem] mx-auto px-5 md:px-10">
          <div className="text-center max-w-[44rem] mx-auto mb-12 md:mb-16">
            <h2 className="font-wf-display text-[44px] sm:text-[64px] md:text-[76px] leading-[0.92] tracking-[-0.03em] mb-4">
              4x faster than typing
            </h2>
            <p className="font-wf-sans text-[16px] md:text-[18px] text-[#ffffeb]/80">
              Speak naturally at full conversational speed — Flow formats as you go.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Left: Keyboard 45 wpm card */}
            <div className="rounded-[28px] bg-[#ffffeb] text-[#1a1a1a] p-6 md:p-8 flex flex-col justify-between min-h-[340px] border-2 border-[#1a1a1a]/15">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-wf-sans font-bold text-lg">Keyboard</span>
                  <span className="px-3 py-1 rounded-full bg-[#e4e4d0] font-wf-mono text-xs font-bold">
                    45 wpm avg
                  </span>
                </div>
                <p className="font-wf-sans text-[17px] md:text-[19px] leading-relaxed text-[#1a1a1a]/70">
                  {SPEED_COMPARISON.keyboardSample}
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#1a1a1a]/15 flex items-center justify-between text-xs font-wf-sans text-[#1a1a1a]/65">
                <span>Keystrokes + manual backspace + punctuation</span>
                <span className="font-wf-mono font-bold text-[#1a1a1a]">
                  {SPEED_COMPARISON.keyboardWpm} wpm
                </span>
              </div>
            </div>

            {/* Right: Flow 220 wpm photographic card */}
            <div className="relative rounded-[28px] overflow-hidden border-2 border-[#ffffeb]/25 min-h-[340px] flex flex-col justify-between p-6 md:p-8 text-[#ffffeb]">
              <img
                src={WISPR_PATHS.flowCardPhoto}
                alt="Professional using Wispr Flow voice dictation"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/92 via-[#1a1a1a]/55 to-[#1a1a1a]/35" />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f0d7ff] text-[#1a1a1a] font-wf-sans font-bold text-sm">
                  <FlowWaveformMark color="#1a1a1a" animated className="w-4 h-4" />
                  <span>Flow</span>
                </span>
                <button
                  type="button"
                  onClick={() => setExpandedFlow((prev) => !prev)}
                  aria-label="Toggle expanded Flow transcript preview"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a1a1a]/80 text-[#ffffeb] border border-[#ffffeb]/25 font-wf-sans text-xs font-semibold hover:bg-[#1a1a1a] cursor-pointer"
                >
                  {expandedFlow ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" />
                      <span>Compact</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Expand view</span>
                    </>
                  )}
                </button>
              </div>

              <div className="relative z-10 mt-8">
                <div className="rounded-2xl bg-[#1a1a1a]/85 backdrop-blur-md border border-[#ffffeb]/20 p-4 md:p-5">
                  <p className="font-wf-sans text-[16px] md:text-[18px] leading-relaxed text-[#ffffeb]">
                    {SPEED_COMPARISON.flowSample}
                  </p>
                  {expandedFlow ? (
                    <p className="mt-3 pt-3 border-t border-[#ffffeb]/15 font-wf-sans text-sm text-[#f0d7ff]">
                      Formatting matched for Slack · Fillers removed · 0 manual edits needed
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center justify-between pt-4 mt-4 text-xs font-wf-sans text-[#ffffeb]/85">
                  <span>Instant speak-to-prose streaming</span>
                  <span className="font-wf-mono text-base font-bold text-[#35e095]">
                    {SPEED_COMPARISON.flowWpm} wpm
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollCornerSection>
    </div>
  );
}

/* ── 4. How It Works Interactive 3-Column Stage ─────────────────────────────── */
function HowItWorksSection() {
  const [stepIdx, setStepIdx] = useState(0);
  const current = HOW_IT_WORKS_STEPS[stepIdx] ?? HOW_IT_WORKS_STEPS[0];

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[78rem] mx-auto px-5 md:px-10">
        <div className="mb-10 md:mb-14 max-w-[38rem]">
          <div className="font-wf-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1a1a1a]/60 mb-3">
            HOW IT WORKS
          </div>
          <h2 className="font-wf-display text-[42px] sm:text-[56px] md:text-[64px] leading-[0.95] tracking-[-0.03em]">
            Natural speech in.
            <br />
            Final draft out.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[14rem_1fr_18rem] gap-6 lg:gap-8 items-start">
          {/* Left Rail Selector */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto pb-1 lg:pb-0">
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const active = idx === stepIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  className={`relative shrink-0 text-left rounded-2xl px-4 py-3.5 border transition-all cursor-pointer ${
                    active
                      ? "bg-[#e4e4d0] border-[#1a1a1a] text-[#1a1a1a]"
                      : "bg-transparent border-[#1a1a1a]/15 text-[#1a1a1a]/65 hover:border-[#1a1a1a]/45"
                  }`}
                >
                  {active ? (
                    <span className="hidden lg:block absolute left-0 top-3 bottom-3 w-1 rounded-r bg-[#ff6c4c]" />
                  ) : null}
                  <div className="font-wf-mono text-[11px] font-bold text-[#ff6c4c] mb-0.5">
                    {step.number}
                  </div>
                  <div className="font-wf-sans font-bold text-[15px]">{step.title}</div>
                </button>
              );
            })}
          </div>

          {/* Center Interactive App Stage */}
          <div className="rounded-[28px] bg-[#e4e4d0] border-2 border-[#1a1a1a]/15 p-5 md:p-8 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="px-3 py-1 rounded-full text-[#ffffeb] font-wf-mono text-[11px] font-bold"
                style={{ backgroundColor: current.appAccent }}
              >
                {current.appLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 font-wf-mono text-[11px] text-[#1a1a1a]/70">
                <FlowWaveformMark color="#1a1a1a" animated className="w-4 h-3.5" />
                <span>Cleaning up...</span>
              </span>
            </div>

            <div className="rounded-2xl bg-[#ffffeb]/80 border border-[#1a1a1a]/12 p-4">
              <div className="font-wf-mono text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a]/55 mb-2">
                Spoken stream
              </div>
              <p className="font-wf-sans text-[14px] md:text-[15px] text-[#1a1a1a]/75 leading-relaxed">
                &ldquo;{current.rawSpeech}&rdquo;
              </p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {current.highlights.map((chip) => (
                  <span
                    key={chip.label}
                    className={`px-2.5 py-0.5 rounded-full font-wf-sans text-[11px] font-semibold ${
                      chip.kind === "filler"
                        ? "bg-[#ff6c4c]/20 text-[#7f1c34]"
                        : chip.kind === "correction"
                          ? "bg-[#f0d7ff] text-[#1a1a1a]"
                          : "bg-[#35e095]/30 text-[#034f46]"
                    }`}
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#1a1a1a] text-[#ffffeb] p-5 border-2 border-[#1a1a1a]">
              <div className="flex items-center justify-between mb-2">
                <span className="font-wf-mono text-[10px] font-bold uppercase tracking-wider text-[#35e095]">
                  Inserted into app
                </span>
                <Check className="w-4 h-4 text-[#35e095]" />
              </div>
              <p className="font-wf-sans text-[15px] md:text-[16px] leading-relaxed whitespace-pre-line">
                {current.finalText}
              </p>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="rounded-[24px] bg-[#ffffeb] border border-[#1a1a1a]/15 p-6 flex flex-col justify-between gap-6">
            <div>
              <span className="font-wf-mono text-xs font-bold text-[#1a1a1a]/55">
                Step {current.number}
              </span>
              <h3 className="font-wf-display text-3xl leading-[1.05] mt-1 mb-3">
                {current.title}
              </h3>
              <p className="font-wf-sans text-[15px] leading-relaxed text-[#1a1a1a]/80">
                {current.summary}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStepIdx((i) => (i + 1) % HOW_IT_WORKS_STEPS.length)}
              className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#e4e4d0] hover:bg-[#f0d7ff] border border-[#1a1a1a]/20 font-wf-sans text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Next step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 5. Interactive Sticky Feature Showcase (`Built around how you work.`) ──── */
function FeatureShowcaseSection() {
  const [activeFeature, setActiveFeature] = useState<FeatureKey>("languages");
  const [selectedLang, setSelectedLang] = useState<"English" | "Deutsch" | "Español">("English");
  const [tone, setTone] = useState<TonePresetKey>("casual");
  const [customWords, setCustomWords] = useState<string[]>(["Sarah", "Aditya", "Dillon", "Canto-2"]);
  const [newWord, setNewWord] = useState("");
  const [snippetExpanded, setSnippetExpanded] = useState(true);

  const handleAddWord = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newWord.trim();
    if (!cleaned || customWords.includes(cleaned)) return;
    setCustomWords((prev) => [...prev, cleaned]);
    setNewWord("");
  };

  const activeMeta =
    FEATURE_ITEMS.find((f) => f.id === activeFeature) ?? FEATURE_ITEMS[0];

  return (
    <section className="py-14 md:py-24 border-t border-[#1a1a1a]/10">
      <div className="max-w-[78rem] mx-auto px-5 md:px-10">
        <div className="text-center max-w-[46rem] mx-auto mb-12 md:mb-16">
          <div className="font-wf-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1a1a1a]/60 mb-3">
            WISPR MAKES IT EASY
          </div>
          <h2 className="font-wf-display text-[42px] sm:text-[58px] md:text-[68px] leading-[0.94] tracking-[-0.03em]">
            Built around how{" "}
            <span className="relative inline-block italic">
              you
              <svg
                viewBox="0 0 180 24"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-2 left-0 w-full h-4 overflow-visible"
              >
                <path
                  d="M4 16 C 48 6, 128 8, 174 14"
                  stroke="#f0d7ff"
                  strokeWidth="10"
                  strokeLinecap="round"
                  className="wf-underline-draw"
                />
                <path
                  d="M4 16 C 48 6, 128 8, 174 14"
                  stroke="#1a1a1a"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            work.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
          {/* Left Sticky Interactive Sandbox Card (#e4e4d0) */}
          <div className="lg:sticky lg:top-24 rounded-[28px] bg-[#e4e4d0] border-2 border-[#1a1a1a]/15 p-6 md:p-8 shadow-sm">
            <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#1a1a1a]/15">
              <div>
                <div className="font-wf-mono text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a]/55">
                  {activeMeta.eyebrow}
                </div>
                <h3 className="font-wf-display text-3xl leading-none mt-1">
                  {activeMeta.title}
                </h3>
              </div>
              <img
                src={activeMeta.image}
                alt={activeMeta.title}
                className="w-12 h-12 rounded-xl object-contain bg-[#ffffeb] p-1.5 border border-[#1a1a1a]/15"
              />
            </div>

            {activeFeature === "languages" ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(["English", "Deutsch", "Español"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSelectedLang(lang)}
                      className={`px-3.5 py-1.5 rounded-full font-wf-sans text-xs font-semibold border transition-colors cursor-pointer ${
                        selectedLang === lang
                          ? "bg-[#1a1a1a] text-[#ffffeb] border-[#1a1a1a]"
                          : "bg-[#ffffeb] text-[#1a1a1a] border-[#1a1a1a]/20"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
                <div className="rounded-2xl bg-[#ffffeb] border border-[#1a1a1a]/15 p-5">
                  <div className="font-wf-mono text-[11px] font-bold text-[#034f46] mb-2">
                    {LANGUAGE_DEMOS[selectedLang].badge}
                  </div>
                  <p className="font-wf-sans text-[17px] leading-relaxed text-[#1a1a1a]">
                    {LANGUAGE_DEMOS[selectedLang].text}
                  </p>
                </div>
              </div>
            ) : null}

            {activeFeature === "vocabulary" ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {customWords.map((word) => (
                    <span
                      key={word}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffffeb] border border-[#1a1a1a]/20 font-wf-sans text-xs font-semibold"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#35e095]" />
                      {word}
                    </span>
                  ))}
                </div>
                <form onSubmit={handleAddWord} className="flex gap-2">
                  <input
                    type="text"
                    value={newWord}
                    onChange={(e) => setNewWord(e.target.value)}
                    placeholder="Add teammate name or acronym..."
                    className="flex-1 rounded-xl bg-[#ffffeb] border border-[#1a1a1a]/25 px-3.5 py-2 font-wf-sans text-sm focus:outline-none focus:border-[#1a1a1a]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl bg-[#1a1a1a] text-[#ffffeb] font-wf-sans text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </form>
              </div>
            ) : null}

            {activeFeature === "snippets" ? (
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#ffffeb] border border-[#1a1a1a]/15 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-wf-mono text-xs font-bold text-[#1a1a1a]/65">
                      Voice cue: &ldquo;my LinkedIn&rdquo;
                    </span>
                    <button
                      type="button"
                      onClick={() => setSnippetExpanded((s) => !s)}
                      className="px-3 py-1 rounded-full bg-[#f0d7ff] border border-[#1a1a1a] font-wf-sans text-xs font-bold cursor-pointer"
                    >
                      {snippetExpanded ? "Expanded" : "Expand cue"}
                    </button>
                  </div>
                  <p className="font-wf-sans text-sm text-[#1a1a1a]">
                    {snippetExpanded
                      ? "Here is my LinkedIn profile: linkedin.com/in/wispr-flow — feel free to connect anytime!"
                      : "Speak \"my LinkedIn\" in any composer..."}
                  </p>
                </div>
              </div>
            ) : null}

            {activeFeature === "tone" ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(["formal", "casual", "very-casual"] as const).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setTone(preset)}
                      className={`px-3.5 py-1.5 rounded-full font-wf-sans text-xs font-semibold border transition-colors cursor-pointer ${
                        tone === preset
                          ? "bg-[#f0d7ff] text-[#1a1a1a] border-[#1a1a1a]"
                          : "bg-[#ffffeb] text-[#1a1a1a]/75 border-[#1a1a1a]/20"
                      }`}
                    >
                      {TONE_DEMOS[preset].label}
                    </button>
                  ))}
                </div>
                <div className="rounded-2xl bg-[#ffffeb] border border-[#1a1a1a]/15 p-5">
                  <p className="font-wf-sans text-[16px] leading-relaxed text-[#1a1a1a] mb-2">
                    {TONE_DEMOS[tone].sample}
                  </p>
                  <p className="font-wf-mono text-[11px] text-[#1a1a1a]/55">
                    {TONE_DEMOS[tone].hint}
                  </p>
                </div>
              </div>
            ) : null}
          </div>

          {/* Right Feature Selector Cards */}
          <div className="space-y-4">
            {FEATURE_ITEMS.map((item) => {
              const selected = item.id === activeFeature;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveFeature(item.id)}
                  className={`w-full text-left rounded-[24px] p-6 border-2 transition-all cursor-pointer ${
                    selected
                      ? "bg-[#e4e4d0]/75 border-[#1a1a1a] shadow-sm"
                      : "bg-[#ffffeb] border-[#1a1a1a]/15 hover:border-[#1a1a1a]/45"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-wf-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#1a1a1a]/60">
                      {item.eyebrow}
                    </span>
                    {selected ? (
                      <span className="px-2 py-0.5 rounded-full bg-[#ff6c4c] text-[#1a1a1a] font-wf-sans text-[10px] font-bold">
                        Active
                      </span>
                    ) : null}
                  </div>
                  <h3 className="font-wf-display text-[34px] leading-[1.02] mb-2">
                    {item.title}
                  </h3>
                  <p className="font-wf-sans text-[15px] leading-relaxed text-[#1a1a1a]/75">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 6. Privacy Banner + Canto-2 Speech Model Benchmarks ────────────────────── */
function SecurityAndCantoSection() {
  return (
    <section className="py-12 md:py-20 space-y-16">
      {/* Privacy Banner (#e4e4d0 card) */}
      <div className="max-w-[78rem] mx-auto px-5 md:px-10">
        <div className="rounded-[32px] bg-[#e4e4d0] border-2 border-[#1a1a1a]/15 p-7 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-[34rem]">
            <div className="inline-flex items-center gap-2 mb-3">
              <img
                src={WISPR_PATHS.privateSticker}
                alt="Private badge"
                className="h-6 w-auto object-contain"
              />
              <span className="font-wf-mono text-[11px] font-bold uppercase tracking-wider text-[#034f46]">
                Zero Data Retention Available
              </span>
            </div>
            <h2 className="font-wf-display text-[40px] md:text-[56px] leading-[0.96] tracking-[-0.03em] mb-3">
              Your voice stays yours.
            </h2>
            <p className="font-wf-sans text-[16px] text-[#1a1a1a]/75 leading-relaxed">
              Enterprise-grade encryption, Privacy Mode with zero server retention, and independent compliance audits built into every plan.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 shrink-0">
            {SECURITY_SEALS.map((seal) => (
              <div
                key={seal.name}
                className="flex flex-col items-center text-center rounded-2xl bg-[#ffffeb] border border-[#1a1a1a]/15 p-4"
              >
                <img
                  src={seal.src}
                  alt={seal.name}
                  className="w-16 h-16 object-contain mb-2"
                />
                <div className="font-wf-sans font-bold text-xs">{seal.name}</div>
                <div className="font-wf-sans text-[11px] text-[#1a1a1a]/65">
                  {seal.subtitle}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Powered by Canto-2 */}
      <div className="max-w-[78rem] mx-auto px-5 md:px-10">
        <div className="text-center max-w-[44rem] mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f0d7ff] border border-[#1a1a1a] font-wf-mono text-[11px] font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Powered by Canto-2</span>
          </div>
          <h2 className="font-wf-display text-[40px] md:text-[58px] leading-[0.95] tracking-[-0.03em]">
            Our speech model, built to understand how people naturally talk.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CANTO_BENCHMARKS.map((item) => (
            <div
              key={item.tag}
              className="rounded-[26px] bg-[#ffffeb] border-2 border-[#1a1a1a]/15 p-7 md:p-8 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-wf-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#034f46]">
                    {item.tag}
                  </span>
                  <img src={item.icon} alt="" className="w-7 h-7 object-contain" />
                </div>
                <h3 className="font-wf-display text-[32px] leading-[1.06] mb-3">
                  {item.title}
                </h3>
                <p className="font-wf-sans text-[15px] leading-relaxed text-[#1a1a1a]/75">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 7. 3D Cylindrical Testimonials Band (#1a1a1a ScrollCornerSection) ─────── */
function TestimonialsSection() {
  return (
    <div className="px-2 md:px-4">
      <ScrollCornerSection className="bg-[#1a1a1a] text-[#ffffeb] py-16 md:py-24">
        <div className="max-w-[78rem] mx-auto px-5 md:px-10 mb-10 md:mb-12 text-center">
          <div className="font-wf-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#f0d7ff] mb-3">
            CUSTOMER STORIES &amp; PRESS
          </div>
          <h2 className="font-wf-display text-[42px] sm:text-[58px] md:text-[68px] leading-[0.94] tracking-[-0.03em]">
            From the first people to use it.
          </h2>
        </div>
        <TestimonialsDeck cards={TESTIMONIALS} />
      </ScrollCornerSection>
    </div>
  );
}

/* ── 8. Split Panel Interactive FAQs (#034f46 + #e4e4d0) ────────────────────── */
function SplitFaqSection() {
  const [selectedFaq, setSelectedFaq] = useState(0);
  const current = FAQ_ITEMS[selectedFaq] ?? FAQ_ITEMS[0];

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[78rem] mx-auto px-5 md:px-10">
        <div className="mb-10">
          <div className="font-wf-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1a1a1a]/60 mb-2">
            ANSWERS
          </div>
          <h2 className="font-wf-display text-[42px] md:text-[62px] leading-[0.95] tracking-[-0.03em]">
            Good questions.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] rounded-[32px] overflow-hidden border-2 border-[#1a1a1a]">
          {/* Left #034f46 Questions Rail */}
          <div className="bg-[#034f46] text-[#ffffeb] p-5 md:p-7 space-y-1.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isSelected = idx === selectedFaq;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedFaq(idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl font-wf-sans text-[14px] md:text-[15px] font-semibold transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? "bg-[#ffffeb] text-[#1a1a1a]"
                      : "text-[#ffffeb]/85 hover:bg-[#ffffeb]/10"
                  }`}
                >
                  <span>{item.question}</span>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? "opacity-100" : "opacity-40"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right #e4e4d0 Answer Card */}
          <div className="bg-[#e4e4d0] text-[#1a1a1a] p-7 md:p-11 flex flex-col justify-between gap-8">
            <div>
              <img
                src={WISPR_PATHS.faqLogo}
                alt="Wispr Flow"
                className="h-7 w-auto object-contain mb-6"
              />
              <h3 className="font-wf-display text-[32px] md:text-[42px] leading-[1.04] tracking-[-0.02em] mb-5">
                {current.question}
              </h3>
              <div className="space-y-4">
                {current.answer.map((para, i) => (
                  <p
                    key={i}
                    className="font-wf-sans text-[16px] md:text-[17px] leading-relaxed text-[#1a1a1a]/85"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#1a1a1a]/15 font-wf-mono text-xs text-[#1a1a1a]/60">
              Question {selectedFaq + 1} of {FAQ_ITEMS.length}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 9. Runner Motion CTA Banner ────────────────────────────────────────────── */
function FinalRunnerCtaSection({
  onOpenDownload,
}: {
  onOpenDownload: () => void;
}) {
  return (
    <div className="px-2 md:px-4">
      <ScrollCornerSection className="relative text-[#ffffeb] py-20 md:py-28">
        <img
          src={WISPR_PATHS.footerRunnerBg}
          alt="Runner in motion representing fast natural speech"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1a1a1a]/62" />

        <div className="relative z-10 max-w-[54rem] mx-auto px-5 md:px-10 text-center">
          <h2 className="font-wf-display text-[46px] sm:text-[68px] md:text-[84px] leading-[0.9] tracking-[-0.035em] mb-6">
            You have a way with words. Now, two.
          </h2>
          <p className="font-wf-sans text-[17px] md:text-[19px] text-[#ffffeb]/85 max-w-[36ch] mx-auto mb-8">
            Start writing 4x faster across every Mac, Windows, iPhone, and Android app today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <WavyButton
              label="Download for Mac"
              variant="lilac"
              size="lg"
              onClick={onOpenDownload}
              leadingIcon={
                <img
                  src={WISPR_PATHS.appleDark}
                  alt=""
                  className="w-4 h-4 object-contain"
                />
              }
            />
            <WavyButton
              label="Try Free"
              variant="ivory"
              size="lg"
              onClick={onOpenDownload}
            />
          </div>
        </div>
      </ScrollCornerSection>
    </div>
  );
}
