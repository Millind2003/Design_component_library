"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import {
  LAB_ARTICLES,
  PRICING_MATRIX,
  PRICING_TIERS,
  SECURITY_SEALS,
  WISPR_PATHS,
} from "./data";
import { FlowWaveformMark, ScrollCornerSection, WavyButton } from "./effects";

export function NotetakerView({
  onOpenDownload,
}: {
  onOpenDownload: () => void;
}) {
  const [selectedPrompt, setSelectedPrompt] = useState(0);
  const prompts = [
    {
      q: "What did Priya decide about the SOC 2 retention policy?",
      a: "Priya confirmed Zero Data Retention will be enabled by default on all Enterprise workspaces starting Tuesday, with automated SCIM group mapping ready for QA.",
    },
    {
      q: "List all engineering action items from this sync.",
      a: "1. Lower Canto-2 streaming cold start below 200ms · 2. Finalize iPhone keyboard dictation handoff · 3. Publish updated HIPAA BAA pack for Growth admins.",
    },
    {
      q: "Draft a concise Slack recap for #launch-ops.",
      a: "Launch sync recap: zero-bot Notetaker ships across Mac, Windows, and iPhone this week; security audits passed with zero open findings.",
    },
  ];

  return (
    <div className="pb-12">
      <section className="pt-12 pb-14 md:pt-16 md:pb-20 text-center max-w-[66rem] mx-auto px-5 md:px-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffa946] border border-[#1a1a1a] font-wf-mono text-[11px] font-bold uppercase tracking-wider mb-5">
          <span>New · Bot-free Meeting Capture</span>
        </div>
        <h1 className="font-wf-display text-[52px] sm:text-[78px] md:text-[102px] leading-[0.88] tracking-[-0.04em] mb-5">
          Meetings remembered, without the awkward bot.
        </h1>
        <p className="font-wf-sans text-[17px] md:text-[20px] text-[#1a1a1a]/80 max-w-[38ch] mx-auto mb-8">
          Flow Notetaker captures system audio quietly across Zoom, Meet, and in-person rooms, giving you crisp recaps and Ask AI memory everywhere.
        </p>
        <WavyButton
          label="Get Notetaker in Flow"
          variant="lilac"
          size="lg"
          onClick={onOpenDownload}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12 text-left">
          <div className="rounded-[24px] bg-[#e4e4d0] border-2 border-[#1a1a1a]/15 p-6">
            <img
              src="/sites/wispr-flow/images/no-bot.svg"
              alt="No bot joins your call"
              className="w-10 h-10 mb-4"
            />
            <h2 className="font-wf-display text-3xl mb-2">No guest bots</h2>
            <p className="font-wf-sans text-sm text-[#1a1a1a]/75">
              Captures directly from system audio across Zoom, Google Meet, Teams, or coffee shop syncs.
            </p>
          </div>
          <div className="rounded-[24px] bg-[#e4e4d0] border-2 border-[#1a1a1a]/15 p-6">
            <img
              src="/sites/wispr-flow/images/starts-auto.svg"
              alt="Calendar auto-detect"
              className="w-10 h-10 mb-4"
            />
            <h2 className="font-wf-display text-3xl mb-2">Starts on cue</h2>
            <p className="font-wf-sans text-sm text-[#1a1a1a]/75">
              One tap when your calendar event begins — speaker diarization and live transcript appear automatically.
            </p>
          </div>
          <div className="rounded-[24px] bg-[#e4e4d0] border-2 border-[#1a1a1a]/15 p-6">
            <img
              src="/sites/wispr-flow/images/ask-anything-v2.webp"
              alt="Ask AI preview"
              className="w-10 h-10 rounded-lg object-cover mb-4"
            />
            <h2 className="font-wf-display text-3xl mb-2">Ask anything</h2>
            <p className="font-wf-sans text-sm text-[#1a1a1a]/75">
              Query action items, decisions, or exact quotes across weeks of meetings in seconds.
            </p>
          </div>
        </div>
      </section>

      <div className="px-2 md:px-4">
        <ScrollCornerSection className="bg-[#034f46] text-[#ffffeb] py-14 md:py-20">
          <div className="max-w-[68rem] mx-auto px-5 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="font-wf-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#35e095] mb-3">
                  ASK AI WORKSPACE
                </div>
                <h2 className="font-wf-display text-[42px] md:text-[56px] leading-[0.95] mb-6">
                  Turn every call into instant team clarity.
                </h2>
                <div className="space-y-2.5">
                  {prompts.map((item, idx) => (
                    <button
                      key={item.q}
                      type="button"
                      onClick={() => setSelectedPrompt(idx)}
                      className={`w-full text-left px-4 py-3 rounded-xl font-wf-sans text-sm font-semibold border transition-all cursor-pointer ${
                        selectedPrompt === idx
                          ? "bg-[#f0d7ff] text-[#1a1a1a] border-[#1a1a1a]"
                          : "bg-[#ffffeb]/10 text-[#ffffeb] border-[#ffffeb]/20 hover:bg-[#ffffeb]/20"
                      }`}
                    >
                      {item.q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] bg-[#ffffeb] text-[#1a1a1a] border-2 border-[#1a1a1a] p-6 md:p-8 space-y-5">
                <div className="flex items-center gap-3">
                  <img
                    src="/sites/wispr-flow/images/nt-recap-imgrecap01.webp"
                    alt="Notetaker recap view"
                    className="w-12 h-12 rounded-xl object-cover border border-[#1a1a1a]/15"
                  />
                  <div>
                    <div className="font-wf-sans font-bold text-sm">
                      Q2 Architecture &amp; Security Sync
                    </div>
                    <div className="font-wf-mono text-[11px] text-[#1a1a1a]/60">
                      3 speakers · 28 min · No bot attached
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl bg-[#e4e4d0] p-4 font-wf-sans text-[15px] leading-relaxed">
                  {prompts[selectedPrompt]?.a}
                </div>
              </div>
            </div>
          </div>
        </ScrollCornerSection>
      </div>
    </div>
  );
}

export function BusinessView({
  onOpenDownload,
  onGoPricing,
}: {
  onOpenDownload: () => void;
  onGoPricing: () => void;
}) {
  return (
    <div className="pb-12">
      <section className="pt-12 pb-14 md:pt-16 md:pb-20 text-center max-w-[66rem] mx-auto px-5 md:px-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e4e4d0] border border-[#1a1a1a] font-wf-mono text-[11px] font-bold uppercase tracking-wider mb-5">
          <span>Wispr Flow for Business</span>
        </div>
        <h1 className="font-wf-display text-[52px] sm:text-[78px] md:text-[102px] leading-[0.88] tracking-[-0.04em] mb-5">
          Give your whole company 2 hours back every day.
        </h1>
        <p className="font-wf-sans text-[17px] md:text-[20px] text-[#1a1a1a]/80 max-w-[38ch] mx-auto mb-8">
          Shared team vocabularies, SAML SSO, enforced Zero Data Retention, and HIPAA compliance built for engineering, sales, and clinical teams.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <WavyButton
            label="Explore enterprise plans"
            variant="lilac"
            size="lg"
            onClick={onGoPricing}
          />
          <WavyButton
            label="Download installer"
            variant="ivory"
            size="lg"
            onClick={onOpenDownload}
          />
        </div>
      </section>

      <div className="px-2 md:px-4">
        <ScrollCornerSection className="bg-[#1a1a1a] text-[#ffffeb] py-14 md:py-20">
          <div className="max-w-[74rem] mx-auto px-5 md:px-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="rounded-[24px] bg-[#ff6c4c] text-[#ffffeb] p-7">
                <div className="font-wf-display text-5xl leading-none mb-2">$3.08m</div>
                <p className="font-wf-sans text-sm opacity-90">
                  Projected annual productivity savings across Clay&apos;s GTM &amp; engineering teams.
                </p>
              </div>
              <div className="rounded-[24px] bg-[#f0d7ff] text-[#1a1a1a] p-7">
                <div className="font-wf-display text-5xl leading-none mb-2">4x</div>
                <p className="font-wf-sans text-sm text-[#1a1a1a]/80">
                  Faster CRM updates, Slack threads, and code review prompts compared to typing.
                </p>
              </div>
              <div className="rounded-[24px] bg-[#35e095] text-[#1a1a1a] p-7">
                <div className="font-wf-display text-5xl leading-none mb-2">0</div>
                <p className="font-wf-sans text-sm text-[#1a1a1a]/80">
                  Audio bytes retained on external servers when Zero Data Retention is enforced.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SECURITY_SEALS.map((seal) => (
                <div
                  key={seal.name}
                  className="rounded-2xl bg-[#ffffeb]/10 border border-[#ffffeb]/20 p-5 flex items-center gap-4"
                >
                  <img
                    src={seal.src}
                    alt={seal.name}
                    className="w-14 h-14 object-contain bg-[#ffffeb] rounded-xl p-1.5"
                  />
                  <div>
                    <div className="font-wf-sans font-bold text-base">{seal.name}</div>
                    <div className="font-wf-sans text-xs text-[#ffffeb]/75">
                      {seal.subtitle}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollCornerSection>
      </div>
    </div>
  );
}

export function PricingView({
  onOpenDownload,
}: {
  onOpenDownload: () => void;
}) {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="pb-16">
      <section className="pt-12 pb-10 md:pt-16 text-center max-w-[66rem] mx-auto px-5 md:px-10">
        <h1 className="font-wf-display text-[52px] sm:text-[74px] md:text-[96px] leading-[0.88] tracking-[-0.04em] mb-4">
          Simple plans that scale with your voice.
        </h1>
        <p className="font-wf-sans text-[17px] md:text-[19px] text-[#1a1a1a]/75 max-w-[36ch] mx-auto mb-8">
          Start free on every platform. Upgrade when you want unlimited words, Notetaker, or team governance.
        </p>

        {/* Monthly vs Annual 20% discount toggle */}
        <div
          role="group"
          aria-label="Billing frequency"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#e4e4d0] border-2 border-[#1a1a1a] p-1.5"
        >
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`px-4 py-2 rounded-full font-wf-sans text-xs font-bold transition-colors cursor-pointer ${
              !annual
                ? "bg-[#1a1a1a] text-[#ffffeb]"
                : "text-[#1a1a1a]/75 hover:text-[#1a1a1a]"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`px-4 py-2 rounded-full font-wf-sans text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              annual
                ? "bg-[#1a1a1a] text-[#ffffeb]"
                : "text-[#1a1a1a]/75 hover:text-[#1a1a1a]"
            }`}
          >
            <span>Annual</span>
            <span className="px-2 py-0.5 rounded-full bg-[#ffa946] text-[#1a1a1a] text-[10px]">
              Save 20%
            </span>
          </button>
        </div>
      </section>

      {/* 4-column tilted badge cards */}
      <section className="max-w-[78rem] mx-auto px-5 md:px-10 pt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="relative rounded-[26px] bg-[#ffffeb] border-2 border-[#1a1a1a] p-6 pt-8 flex flex-col justify-between shadow-sm"
            >
              <span
                style={{ backgroundColor: tier.tagBg, color: tier.tagColor }}
                className="absolute -top-3.5 left-6 -rotate-3 px-3 py-1 rounded-full border-2 border-[#1a1a1a] font-wf-mono text-xs font-bold uppercase tracking-wider"
              >
                {tier.name}
              </span>

              <div>
                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="font-wf-display text-5xl leading-none">
                    {annual ? tier.annualPrice : tier.monthlyPrice}
                  </span>
                  <span className="font-wf-sans text-xs text-[#1a1a1a]/65">
                    {tier.priceSuffix}
                  </span>
                </div>
                <p className="font-wf-sans text-sm text-[#1a1a1a]/75 leading-relaxed mb-6">
                  {tier.tagline}
                </p>

                <ul className="space-y-2.5 mb-7">
                  {tier.highlights.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 font-wf-sans text-[13px] text-[#1a1a1a]/85"
                    >
                      <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#034f46]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <WavyButton
                label={tier.ctaLabel}
                variant={tier.ctaVariant === "lilac" ? "lilac" : "dark"}
                size="md"
                onClick={onOpenDownload}
                className="w-full"
              />
            </div>
          ))}
        </div>

        {/* Comparison Matrix */}
        <div className="mt-14 rounded-[28px] bg-[#e4e4d0] border-2 border-[#1a1a1a]/20 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1a1a1a]/15 font-wf-mono text-[11px] uppercase tracking-wider text-[#1a1a1a]/65">
                  <th className="py-4 px-5">Capability</th>
                  <th className="py-4 px-4">Free</th>
                  <th className="py-4 px-4">Pro</th>
                  <th className="py-4 px-4">Growth</th>
                  <th className="py-4 px-4">Enterprise</th>
                </tr>
              </thead>
              <tbody className="font-wf-sans text-sm">
                {PRICING_MATRIX.map((row) => (
                  <tr
                    key={row.feature}
                    className="border-b last:border-b-0 border-[#1a1a1a]/10"
                  >
                    <td className="py-4 px-5 font-semibold text-[#1a1a1a]">
                      {row.feature}
                    </td>
                    <td className="py-4 px-4 text-[#1a1a1a]/75">{row.free}</td>
                    <td className="py-4 px-4 font-semibold text-[#1a1a1a]">
                      {row.pro}
                    </td>
                    <td className="py-4 px-4 text-[#1a1a1a]/85">{row.growth}</td>
                    <td className="py-4 px-4 font-semibold text-[#034f46]">
                      {row.enterprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

export function LabView({ onOpenDownload }: { onOpenDownload: () => void }) {
  const [filter, setFilter] = useState<"All" | "Model" | "Research" | "Product">("All");

  const filtered =
    filter === "All"
      ? LAB_ARTICLES
      : LAB_ARTICLES.filter((a) => a.category === filter);

  return (
    <div className="pb-16">
      <div className="px-2 md:px-4 mt-4">
        <ScrollCornerSection className="relative bg-[#1a1a1a] text-[#ffffeb] py-16 md:py-24">
          <img
            src={WISPR_PATHS.labsHeroBg}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10 max-w-[60rem] mx-auto px-5 md:px-10 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f0d7ff] text-[#1a1a1a] font-wf-mono text-[11px] font-bold uppercase tracking-wider mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Wispr AI Lab · Canto-2</span>
            </div>
            <h1 className="font-wf-display text-[50px] sm:text-[74px] md:text-[96px] leading-[0.88] tracking-[-0.04em] mb-5">
              Teaching machines how humans actually speak.
            </h1>
            <p className="font-wf-sans text-[17px] md:text-[19px] text-[#ffffeb]/80 max-w-[38ch] mx-auto mb-8">
              Notes, acoustic benchmarks, and architecture deep-dives from the team building sub-second conversational speech models.
            </p>
            <WavyButton
              label="Try Canto-2 inside Flow"
              variant="lilac"
              size="lg"
              onClick={onOpenDownload}
              leadingIcon={<FlowWaveformMark color="#1a1a1a" className="w-4 h-4" />}
            />
          </div>
        </ScrollCornerSection>
      </div>

      <section className="max-w-[78rem] mx-auto px-5 md:px-10 pt-12">
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {(["All", "Model", "Research", "Product"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full font-wf-sans text-xs font-bold border transition-colors cursor-pointer ${
                filter === cat
                  ? "bg-[#1a1a1a] text-[#ffffeb] border-[#1a1a1a]"
                  : "bg-[#e4e4d0] text-[#1a1a1a] border-[#1a1a1a]/15 hover:border-[#1a1a1a]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="rounded-[24px] bg-[#e4e4d0] border-2 border-[#1a1a1a]/15 p-6 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between font-wf-mono text-[11px] font-bold uppercase tracking-wider text-[#034f46] mb-3">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="font-wf-display text-[30px] leading-[1.06] mb-3">
                  {article.title}
                </h2>
                <p className="font-wf-sans text-sm leading-relaxed text-[#1a1a1a]/75">
                  {article.summary}
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-[#1a1a1a]/15 font-wf-sans text-xs font-semibold">
                <span>{article.date}</span>
                <span className="inline-flex items-center gap-1">
                  <span>Research note</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
