"use client";

import React, { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import {
  IG_POSTS,
  SENSORY_SLIDES,
  TESTIMONIALS,
  VS_ASSETS,
} from "./data";
import type { VenetianPageId } from "./types";

interface HomeSectionsProps {
  onSelectPage: (page: VenetianPageId) => void;
  onOpenBooking: () => void;
}

export function HomeSections({
  onSelectPage,
  onOpenBooking,
}: HomeSectionsProps) {
  return (
    <div>
      <HeroSection onOpenBooking={onOpenBooking} />
      <ArchedPhilosophySection onSelectPage={onSelectPage} />
      <SensoryCarouselSection onSelectPage={onSelectPage} />
      <EveryDetailPinnedSection />
      <EscapeFeatureSection onSelectPage={onSelectPage} />
      <InstagramFeedSection />
      <PinnedReviewsSection />
      <ContactSection />
    </div>
  );
}

/* ── 1. Full-Bleed Video Hero + Arched Transition Crown ─────────────────────── */
function HeroSection({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section className="relative bg-[#B69F64]">
      <div className="relative min-h-[82vh] md:min-h-[92vh] flex items-center justify-center text-center overflow-hidden">
        <video
          src={VS_ASSETS.heroVideo}
          autoPlay
          loop
          muted
          playsInline
          poster={VS_ASSETS.galleryPhotos[0]}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/45"
        />

        <div className="relative z-10 max-w-[1140px] mx-auto px-5 md:px-10 pt-24 pb-28">
          <h1 className="font-vs-display text-[44px] sm:text-[68px] md:text-[90px] leading-[1.09] tracking-[-0.004em] text-white uppercase font-normal mb-8">
            A Refined Glow,
            <br />
            The Venetian Way
          </h1>
          <button
            type="button"
            onClick={onOpenBooking}
            className="vs-pill-white font-vs-display text-[16px] rounded-[30px] px-8 py-3 cursor-pointer"
          >
            Book Your Experience
          </button>
        </div>
      </div>

      {/* Arched Transition Crown into Warm Cream Canvas */}
      <div className="relative z-10 -mt-20 md:-mt-28 bg-[#ECE8DF] rounded-t-[180px] sm:rounded-t-[320px] md:rounded-t-[450px] pt-16 md:pt-24 pb-6 text-center px-5">
        <h3 className="font-vs-display text-[22px] md:text-[25px] leading-[1.32] tracking-[-0.006em] text-[#B69F64]">
          Winnipeg&apos;s Premiere Nail Spa
        </h3>
        <img
          src={VS_ASSETS.verticalIcons}
          alt=""
          className="w-7 h-10 mx-auto mt-5 object-contain"
        />
      </div>
    </section>
  );
}

/* ── 2. Beauty Is A Way Of Life (Canal Watermark + Arched Storefront) ──────── */
function ArchedPhilosophySection({
  onSelectPage,
}: {
  onSelectPage: (page: VenetianPageId) => void;
}) {
  return (
    <section className="relative py-10 md:py-16 bg-[#ECE8DF] overflow-hidden">
      {/* Faded Venice Canal Watermark Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-22"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 64% at 50% 45%, #000 10%, transparent 80%)",
          maskImage:
            "radial-gradient(ellipse 72% 64% at 50% 45%, #000 10%, transparent 80%)",
        }}
      >
        <img
          src={VS_ASSETS.canalBackdrop}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-[1140px] mx-auto px-5 md:px-10 text-center">
        {/* Arched Storefront Photo Flanked by Crests */}
        <div className="flex items-center justify-center gap-6 md:gap-12 mb-12">
          <img
            src={VS_ASSETS.crestIcon}
            alt=""
            className="hidden sm:block w-10 h-10 object-contain opacity-80"
          />
          <div className="w-[260px] sm:w-[340px] md:w-[390px] aspect-[3/4] overflow-hidden vs-arch-top border border-[#B69F64]/25 shadow-xl bg-[#CEC6B3]">
            <img
              src={VS_ASSETS.archStorefront}
              alt="Venetian Nail Spa interior entrance"
              className="w-full h-full object-cover"
            />
          </div>
          <img
            src={VS_ASSETS.crestIcon}
            alt=""
            className="hidden sm:block w-10 h-10 object-contain opacity-80"
          />
        </div>

        <h2 className="font-vs-display text-[42px] sm:text-[54px] md:text-[65px] leading-[1.09] text-[#B69F64] uppercase mb-6">
          Beauty Is A Way Of Life.
        </h2>

        <p className="font-vs-body text-[15px] md:text-[16px] leading-[1.68] text-[#B69F64]/90 max-w-[60ch] mx-auto mb-8">
          It is found in moments of care, in each considered ritual, and in the
          unhurried pace of time well spent. Venetian brings this sensibility to
          Winnipeg, offering a space of pause and experience a sense of calm
          refinement, where every detail is thoughtfully prepared to leave you
          feeling your best.
        </p>

        <button
          type="button"
          onClick={() => onSelectPage("about")}
          className="vs-pill-gold font-vs-display text-[16px] rounded-[30px] px-8 py-3 cursor-pointer"
        >
          Discover More
        </button>
      </div>
    </section>
  );
}

/* ── 3. Sensory Experience Horizontal Carousel ─────────────────────────────── */
function SensoryCarouselSection({
  onSelectPage,
}: {
  onSelectPage: (page: VenetianPageId) => void;
}) {
  const [startIdx, setStartIdx] = useState(0);

  const rotate = (delta: number) => {
    setStartIdx((i) => (i + delta + SENSORY_SLIDES.length) % SENSORY_SLIDES.length);
  };

  const orderedSlides = SENSORY_SLIDES.map(
    (_, i) => SENSORY_SLIDES[(startIdx + i) % SENSORY_SLIDES.length]
  );

  return (
    <section className="py-16 md:py-24 bg-[#ECE8DF]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-[64rem] mx-auto mb-12 md:mb-16">
          <h2 className="font-vs-display text-[44px] sm:text-[68px] md:text-[90px] leading-[1.09] tracking-[-0.004em] text-[#B69F64] uppercase mb-3">
            A Sensory Experience,
            <br />
            Thoughtfully Composed
          </h2>
          <h3 className="font-vs-display text-[21px] md:text-[25px] leading-[1.32] tracking-[-0.006em] text-[#B69F64]">
            From fingertips to a sense of calm.
          </h3>
        </div>

        {/* Carousel Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {orderedSlides.slice(0, 3).map((slide) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelectPage(slide.targetPage)}
              className="group relative aspect-[3/4] rounded-[24px] overflow-hidden text-left cursor-pointer bg-[#CEC6B3]"
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <h4 className="font-vs-display text-[36px] md:text-[48px] leading-[1.03] tracking-[-0.014em] text-white uppercase">
                  {slide.title}
                </h4>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom Controls: Explore CTA + Prev/Next Gold Circles */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-8">
          <button
            type="button"
            onClick={() => onSelectPage("services")}
            className="vs-pill-gold font-vs-display text-[16px] rounded-[30px] px-7 py-2.5 cursor-pointer"
          >
            Explore Our Services
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => rotate(-1)}
              aria-label="Previous slide"
              className="w-[46px] h-[46px] rounded-full border border-[#B69F64] text-[#B69F64] hover:bg-[#B69F64] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => rotate(1)}
              aria-label="Next slide"
              className="w-[46px] h-[46px] rounded-full border border-[#B69F64] text-[#B69F64] hover:bg-[#B69F64] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 4. Pinned "Every Detail, A Pleasure." + Floating Portraits ────────────── */
function EveryDetailPinnedSection() {
  return (
    <section className="relative py-20 md:py-28 bg-[#ECE8DF]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        {/* Sticky Editorial Anchor */}
        <div className="lg:sticky lg:top-32 text-center max-w-[48rem] mx-auto pb-12 z-10">
          <img
            src={VS_ASSETS.watermarkV}
            alt=""
            className="pointer-events-none w-[240px] md:w-[320px] opacity-35 mx-auto -mb-24 md:-mb-32 blur-[1px]"
          />
          <img
            src={VS_ASSETS.verticalIcons}
            alt=""
            className="w-7 h-10 mx-auto mb-5 object-contain relative z-10"
          />
          <h2 className="font-vs-display text-[44px] sm:text-[64px] md:text-[78px] leading-[1.05] text-[#B69F64] uppercase mb-5 relative z-10">
            Every Detail,
            <br />A Pleasure.
          </h2>
          <p className="font-vs-body text-[15px] leading-[1.68] text-[#B69F64]/90 max-w-[48ch] mx-auto relative z-10">
            Step into Venetian and experience thoughtful details at every turn.
            Each space is designed to quiet the noise, offering a calming setting
            where you can pause, unwind, and feel at ease.
          </p>
        </div>

        {/* 4 Floating Portrait Images */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7 mt-4 relative z-20">
          {VS_ASSETS.everyDetailPhotos.map((src, idx) => (
            <div
              key={src}
              className={`rounded-[22px] overflow-hidden aspect-[3/4] border border-[#B69F64]/20 shadow-md ${
                idx % 2 === 1 ? "lg:mt-16" : ""
              }`}
            >
              <img
                src={src}
                alt={`Venetian luxury detail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 5. Split Feature: Experience Your Venetian Escape ─────────────────────── */
function EscapeFeatureSection({
  onSelectPage,
}: {
  onSelectPage: (page: VenetianPageId) => void;
}) {
  return (
    <section className="py-16 md:py-24 bg-[#ECE8DF]">
      <div className="max-w-[1260px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="rounded-[24px] overflow-hidden aspect-[4/5] border border-[#B69F64]/25">
          <img
            src={VS_ASSETS.galleryPhotos[0]}
            alt="Venetian Nail Spa treatment suite"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-[34rem] space-y-6">
          <img src={VS_ASSETS.crestIcon} alt="" className="w-9 h-9 object-contain" />
          <h2 className="font-vs-display text-[42px] sm:text-[54px] md:text-[65px] leading-[1.09] text-[#B69F64] uppercase">
            Experience Your Venetian Escape
          </h2>
          <p className="font-vs-body text-[15.5px] leading-[1.68] text-[#B69F64]/90">
            A calm, thoughtfully designed space where care, detail, and
            refinement come together. Each visit is shaped to offer a moment of
            pause—quiet, balanced, and entirely your own.
          </p>
          <button
            type="button"
            onClick={() => onSelectPage("location")}
            className="vs-pill-gold font-vs-display text-[16px] rounded-[30px] px-8 py-3 cursor-pointer"
          >
            Visit Us Today
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── 6. Glow With Us (@VENETIANSPA.CA) Instagram Strip + Lightbox ───────────── */
function InstagramFeedSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <section className="py-14 md:py-20 bg-[#ECE8DF]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h2 className="font-vs-display text-[42px] md:text-[65px] leading-[1.09] text-[#B69F64] uppercase">
            Glow With Us
          </h2>
          <img
            src={VS_ASSETS.stripeIcons}
            alt=""
            className="h-5 w-auto object-contain self-start sm:self-end"
          />
        </div>

        {/* Horizontal Post Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {IG_POSTS.map((post, idx) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#CEC6B3] text-left cursor-pointer"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-black/35 text-white flex items-center justify-center">
                <Play className="w-3 h-3 fill-white" />
              </span>
              {post.tag ? (
                <span className="absolute inset-x-2 top-3 text-center font-vs-display text-xs tracking-wide text-white drop-shadow">
                  {post.tag}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
          <h2 className="font-vs-display text-[32px] sm:text-[46px] md:text-[56px] leading-[1.09] text-[#B69F64] uppercase">
            @VENETIANSPA.CA
          </h2>
          <a
            href="https://www.instagram.com/venetianspa.ca/"
            target="_blank"
            rel="noreferrer"
            className="vs-pill-gold font-vs-display text-[16px] rounded-[30px] px-7 py-2.5"
          >
            Visit Us Today
          </a>
        </div>
      </div>

      {/* IG Lightbox Modal */}
      {lightboxIdx !== null && IG_POSTS[lightboxIdx] ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Instagram showcase post"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#ECE8DF] text-[#8f7944] overflow-hidden grid grid-cols-1 sm:grid-cols-2 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close post preview"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white text-[#B69F64] flex items-center justify-center shadow cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[3/4] sm:aspect-auto bg-black">
              <img
                src={IG_POSTS[lightboxIdx].image}
                alt={IG_POSTS[lightboxIdx].caption}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="font-vs-display text-lg text-[#B69F64] mb-1">
                  @venetianspa.ca
                </div>
                <div className="font-vs-body text-[11px] opacity-75 mb-4">
                  {IG_POSTS[lightboxIdx].postedAt} &middot;{" "}
                  {IG_POSTS[lightboxIdx].likes} likes
                </div>
                <p className="font-vs-body text-sm leading-relaxed text-[#705d30]">
                  {IG_POSTS[lightboxIdx].caption}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-4 border-t border-[#B69F64]/20">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous Instagram post"
                    onClick={() =>
                      setLightboxIdx(
                        (i) => ((i ?? 0) - 1 + IG_POSTS.length) % IG_POSTS.length
                      )
                    }
                    className="w-8 h-8 rounded-full border border-[#B69F64] text-[#B69F64] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next Instagram post"
                    onClick={() =>
                      setLightboxIdx((i) => ((i ?? 0) + 1) % IG_POSTS.length)
                    }
                    className="w-8 h-8 rounded-full border border-[#B69F64] text-[#B69F64] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <a
                  href="https://www.instagram.com/venetianspa.ca/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-1.5 rounded-full bg-[#B69F64] text-white font-vs-display text-xs"
                >
                  View on Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

/* ── 7. Pinned Five-Star Reviews + 4 Floating #CEC6B3 Arched Cards ────────── */
function PinnedReviewsSection() {
  return (
    <section className="relative py-20 md:py-28 bg-[#ECE8DF]">
      <div className="max-w-[1260px] mx-auto px-5 md:px-10">
        {/* Sticky Center Headline */}
        <div className="lg:sticky lg:top-32 text-center max-w-[54rem] mx-auto pb-12 z-10">
          <img
            src={VS_ASSETS.watermarkV}
            alt=""
            className="pointer-events-none w-[240px] md:w-[320px] opacity-30 mx-auto -mb-24 blur-[1px]"
          />
          <h2 className="font-vs-display text-[40px] sm:text-[56px] md:text-[65px] leading-[1.09] text-[#B69F64] uppercase relative z-10">
            Over 1,000 Five-Star Reviews Across Winnipeg
          </h2>
          <img
            src={VS_ASSETS.verticalIcons}
            alt=""
            className="w-7 h-10 mx-auto mt-5 object-contain relative z-10"
          />
        </div>

        {/* 4 Floating #CEC6B3 Arched Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative z-20 mt-10 md:mt-16">
          {TESTIMONIALS.map((card, idx) => (
            <article
              key={card.id}
              className={`vs-arch-top bg-[#CEC6B3]/95 pt-16 pb-12 px-8 sm:px-12 text-center shadow-sm ${
                idx % 2 === 1 ? "md:mt-20" : ""
              }`}
            >
              <h3 className="font-vs-display text-[22px] text-[#B69F64] mb-4">
                {card.author}
              </h3>
              <p className="font-vs-body text-[15px] leading-[1.7] text-white max-w-[34ch] mx-auto">
                &ldquo;{card.quote}&rdquo;
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 8. Full-Bleed Contact Section ("GET IN TOUCH WITH US") ────────────────── */
function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("St. Vital Centre");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
  };

  return (
    <section className="relative pt-24 pb-44 md:pt-32 md:pb-56 px-5 md:px-10 text-center overflow-hidden">
      <img
        src={VS_ASSETS.galleryPhotos[4]}
        alt="Venetian champagne hospitality"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/50"
      />

      <div className="relative z-10 max-w-[680px] mx-auto text-white">
        <h2 className="font-vs-display text-[40px] sm:text-[56px] md:text-[65px] leading-[1.09] uppercase mb-4">
          Get In Touch With Us
        </h2>
        <p className="font-vs-body text-[15px] leading-[1.6] text-white/90 max-w-[46ch] mx-auto mb-10">
          Whether you&apos;re planning a visit, arranging a group booking, or
          selecting the perfect gift, we&apos;re here to help you make it
          effortless.
        </p>

        {sent ? (
          <div className="rounded-[28px] bg-[#ECE8DF] text-[#B69F64] p-7 inline-flex items-center gap-3 font-vs-body text-sm shadow-xl">
            <Check className="w-5 h-5 shrink-0" />
            <span>
              Thank you, {name}. Our {location} concierge will reply shortly.
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name*"
                aria-label="Your Name"
                className="w-full min-h-[56px] rounded-[25px] bg-white px-5 font-vs-body text-[15px] tracking-[-0.0156em] text-[#B69F64] placeholder:text-[#B69F64]/70 focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email*"
                aria-label="Your Email"
                className="w-full min-h-[56px] rounded-[25px] bg-white px-5 font-vs-body text-[15px] tracking-[-0.0156em] text-[#B69F64] placeholder:text-[#B69F64]/70 focus:outline-none"
              />
            </div>

            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              aria-label="Choose Your Location"
              className="w-full min-h-[56px] rounded-[25px] bg-white px-5 font-vs-body text-[15px] tracking-[-0.0156em] text-[#B69F64] focus:outline-none"
            >
              <option>St. Vital Centre</option>
              <option>CF Polo Park</option>
              <option>Kildonan Place</option>
            </select>

            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your Message"
              aria-label="Your Message"
              className="w-full rounded-[25px] bg-white p-5 font-vs-body text-[15px] tracking-[-0.0156em] text-[#B69F64] placeholder:text-[#B69F64]/70 focus:outline-none"
            />

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                className="vs-pill-white font-vs-display text-[16px] rounded-[50px] px-9 py-3 cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
