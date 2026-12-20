"use client";

import React, { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import {
  FRESHA_BOOKING_URL,
  GIFT_TIERS,
  HEADSPA_RITUALS,
  LOCATIONS,
  LOOPZ_GIFT_URL,
  SERVICE_FAQS,
  VS_ASSETS,
} from "./data";
import type { VenetianPageId } from "./types";

function SubPageHero({
  title,
  subtitle,
  image,
  onOpenBooking,
}: {
  title: string;
  subtitle: string;
  image: string;
  onOpenBooking: () => void;
}) {
  return (
    <section className="relative bg-[#B69F64]">
      <div className="relative min-h-[62vh] md:min-h-[70vh] flex items-center justify-center text-center overflow-hidden">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 max-w-[960px] mx-auto px-5 pt-28 pb-24">
          <h1 className="font-vs-display text-[46px] sm:text-[66px] md:text-[86px] leading-[1.09] text-white uppercase font-normal mb-4">
            {title}
          </h1>
          <p className="font-vs-display text-[20px] md:text-[25px] text-white/95 mb-8">
            {subtitle}
          </p>
          <button
            type="button"
            onClick={onOpenBooking}
            className="vs-pill-white font-vs-display text-[16px] rounded-[30px] px-8 py-3 cursor-pointer"
          >
            Book Your Experience
          </button>
        </div>
      </div>

      <div className="relative z-10 -mt-16 md:-mt-20 bg-[#ECE8DF] rounded-t-[180px] sm:rounded-t-[320px] md:rounded-t-[450px] pt-12 pb-4 text-center">
        <img
          src={VS_ASSETS.verticalIcons}
          alt=""
          className="w-7 h-10 mx-auto object-contain"
        />
      </div>
    </section>
  );
}

export function AboutView({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <div className="bg-[#ECE8DF] pb-44">
      <SubPageHero
        title="About Us"
        subtitle="Winnipeg’s Premiere Nail Spa"
        image="/sites/venetian-spa/images/about-carousel-img-01.webp"
        onOpenBooking={onOpenBooking}
      />

      <section className="max-w-[1140px] mx-auto px-5 md:px-10 py-12 text-center space-y-6">
        <h2 className="font-vs-display text-[42px] md:text-[65px] leading-[1.09] text-[#B69F64] uppercase">
          A Way Of Life
        </h2>
        <p className="font-vs-body text-[15.5px] leading-[1.7] text-[#B69F64]/90 max-w-[60ch] mx-auto">
          Founded to elevate everyday nail care across Winnipeg into an unhurried ritual of hospitality, architectural serenity, and craft.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-8">
          {[
            "/sites/venetian-spa/images/about-carousel-img-01.webp",
            "/sites/venetian-spa/images/about-carousel-img-02.webp",
            "/sites/venetian-spa/images/about-carousel-img-03.webp",
          ].map((src, i) => (
            <div
              key={src}
              className="aspect-[3/4] rounded-[24px] overflow-hidden border border-[#B69F64]/20"
            >
              <img
                src={src}
                alt={`Crafted with care gallery ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ServicesDrinksView({
  onSelectPage,
  onOpenBooking,
}: {
  onSelectPage: (p: VenetianPageId) => void;
  onOpenBooking: () => void;
}) {
  const [openFaqId, setOpenFaqId] = useState<string>(SERVICE_FAQS[3].id);

  return (
    <div className="bg-[#ECE8DF] pb-44">
      <SubPageHero
        title="Services & Drinks"
        subtitle="Pamper yourself with the best nail care."
        image="/sites/venetian-spa/images/services-carousel-img-01.webp"
        onOpenBooking={onOpenBooking}
      />

      {/* Core Offerings Grid */}
      <section className="max-w-[1260px] mx-auto px-5 md:px-10 py-12 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "NAIL CARE, MANICURE & PEDICURES",
              desc: "Refined dry-cuticle artistry, BIAB builder gel, volcanic stone pedicures, and custom nail extensions.",
              img: "/sites/venetian-spa/images/services-up-img-01.webp",
            },
            {
              title: "THE VENETIAN HEADSPA (NEW)",
              desc: "Exclusive to St. Vital Centre — copper waterfall mist, scalp micro-care, and acupressure massage.",
              img: "/sites/venetian-spa/images/services-up-img-02.webp",
            },
            {
              title: "COCKTAILS & BAR LOUNGE",
              desc: "Espresso martinis, ceremonial matcha lattes, herbal teas, and sparkling mocktails served seat-side.",
              img: "/sites/venetian-spa/images/services-up-img-04.webp",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-[24px] overflow-hidden bg-white/60 border border-[#B69F64]/25 flex flex-col justify-between"
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-72 object-cover"
              />
              <div className="p-6 space-y-3">
                <h2 className="font-vs-display text-[28px] leading-[1.1] text-[#B69F64]">
                  {card.title}
                </h2>
                <p className="font-vs-body text-sm text-[#8f7944] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive 10-Question FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 pt-8">
          <div>
            <h2 className="font-vs-display text-[56px] md:text-[72px] leading-none text-[#B69F64] uppercase mb-5">
              FAQS
            </h2>
            <p className="font-vs-body text-sm text-[#8f7944] mb-6 max-w-[34ch]">
              Helpful answers before reserving your manicure, pedicure, or Head Spa experience.
            </p>
            <button
              type="button"
              onClick={() => onSelectPage("policy")}
              className="vs-pill-gold font-vs-display text-[15px] rounded-[30px] px-7 py-2.5 cursor-pointer"
            >
              View Our Policies
            </button>
          </div>

          <div className="divide-y divide-[#B69F64] border-t border-b border-[#B69F64]">
            {SERVICE_FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-vs-display text-[22px] md:text-[25px] text-[#B69F64]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#B69F64] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen ? (
                    <p className="mt-3 font-vs-body text-[14.5px] leading-relaxed text-[#8f7944] pr-8">
                      {item.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export function HeadspaView({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <div className="bg-[#ECE8DF] pb-44">
      <SubPageHero
        title="The Venetian Headspa"
        subtitle="Scalp Care Reimagined · Exclusive to St. Vital Centre"
        image="/sites/venetian-spa/images/headspa-radius-img.webp"
        onOpenBooking={onOpenBooking}
      />

      <section className="max-w-[1260px] mx-auto px-5 md:px-10 py-12">
        <div className="text-center max-w-[44rem] mx-auto mb-12">
          <h2 className="font-vs-display text-[42px] md:text-[62px] leading-[1.09] text-[#B69F64] uppercase mb-3">
            Feel Renewed, From The First Visit
          </h2>
          <p className="font-vs-body text-[15px] text-[#8f7944]">
            A restorative Japanese-inspired scalp &amp; nervous-system ritual enclosed in quiet acoustic suites.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HEADSPA_RITUALS.map((ritual) => (
            <div
              key={ritual.id}
              className="rounded-[24px] overflow-hidden bg-[#CEC6B3]/45 border border-[#B69F64]/25"
            >
              <img
                src={ritual.image}
                alt={ritual.title}
                className="w-full aspect-[3/4] object-cover"
              />
              <div className="p-5">
                <h3 className="font-vs-display text-2xl text-[#B69F64] mb-2">
                  {ritual.title}
                </h3>
                <p className="font-vs-body text-xs text-[#8f7944] leading-relaxed">
                  {ritual.copy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function LocationView({ onOpenBooking }: { onOpenBooking: () => void }) {
  const [groupSent, setGroupSent] = useState(false);

  return (
    <div className="bg-[#ECE8DF] pb-44">
      <SubPageHero
        title="Your Venetian Locations"
        subtitle="Three Sanctuaries Across Winnipeg"
        image="/sites/venetian-spa/images/locations-grid-image-01-02.webp"
        onOpenBooking={onOpenBooking}
      />

      <section className="max-w-[1260px] mx-auto px-5 md:px-10 py-12 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {LOCATIONS.map((loc) => (
            <article
              key={loc.id}
              className="rounded-[24px] overflow-hidden bg-white/75 border border-[#B69F64]/25 flex flex-col justify-between"
            >
              <img
                src={loc.image}
                alt={loc.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-vs-display text-3xl text-[#B69F64] mb-2">
                    {loc.name}
                  </h2>
                  {loc.note ? (
                    <span className="inline-block px-3 py-0.5 rounded-full bg-[#B69F64] text-white font-vs-body text-[11px] mb-3">
                      {loc.note}
                    </span>
                  ) : null}
                  <p className="font-vs-body text-xs text-[#8f7944] mb-2">
                    {loc.address}
                  </p>
                  <p className="font-vs-body text-xs font-medium text-[#B69F64] mb-3">
                    {loc.phone} &middot; {loc.email}
                  </p>
                  <ul className="font-vs-body text-xs text-[#8f7944] space-y-1">
                    {loc.hours.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>

                <a
                  href={FRESHA_BOOKING_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="vs-pill-gold font-vs-display text-sm rounded-[30px] px-6 py-2.5 text-center mt-5 inline-block"
                >
                  Book At {loc.name.split(" ")[0]}
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Host Your Events At Venetian Form */}
        <div className="rounded-[28px] bg-[#CEC6B3]/45 border border-[#B69F64]/30 p-7 md:p-11">
          <h2 className="font-vs-display text-[36px] md:text-[50px] text-[#B69F64] uppercase mb-2 text-center">
            Host Your Events At Venetian
          </h2>
          <p className="font-vs-body text-sm text-[#8f7944] text-center mb-8">
            Bridal parties, birthdays, and private salon celebrations with champagne bar service.
          </p>

          {groupSent ? (
            <div className="max-w-md mx-auto rounded-2xl bg-[#B69F64] text-white p-5 flex items-center gap-3 font-vs-body text-sm">
              <Check className="w-5 h-5 shrink-0" />
              <span>Group inquiry received — our events coordinator will contact you shortly.</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setGroupSent(true);
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto"
            >
              <input
                type="text"
                required
                placeholder="Group / Event Name*"
                className="h-12 rounded-[25px] bg-white px-5 font-vs-body text-sm text-[#B69F64] placeholder:text-[#B69F64]/65"
              />
              <input
                type="number"
                min={2}
                required
                placeholder="Number of Guests*"
                className="h-12 rounded-[25px] bg-white px-5 font-vs-body text-sm text-[#B69F64] placeholder:text-[#B69F64]/65"
              />
              <input
                type="date"
                required
                aria-label="Preferred Event Date"
                className="h-12 rounded-[25px] bg-white px-5 font-vs-body text-sm text-[#B69F64]"
              />
              <input
                type="email"
                required
                placeholder="Email Address*"
                className="h-12 rounded-[25px] bg-white px-5 font-vs-body text-sm text-[#B69F64] placeholder:text-[#B69F64]/65"
              />
              <div className="sm:col-span-2 flex justify-center pt-2">
                <button
                  type="submit"
                  className="vs-pill-gold font-vs-display text-base rounded-[30px] px-9 py-2.5 cursor-pointer"
                >
                  Send Request
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

export function GiftCardView({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <div className="bg-[#ECE8DF] pb-44">
      <SubPageHero
        title="Gift Cards"
        subtitle="A Gift, Thoughtfully Given"
        image="/sites/venetian-spa/images/home-gallary-03.webp"
        onOpenBooking={onOpenBooking}
      />

      <section className="max-w-[1040px] mx-auto px-5 md:px-10 py-12 text-center space-y-12">
        <div className="space-y-5">
          <h2 className="font-vs-display text-[42px] md:text-[62px] leading-[1.09] text-[#B69F64] uppercase">
            For Someone Special
          </h2>
          <p className="font-vs-body text-[15px] text-[#8f7944] max-w-[48ch] mx-auto">
            Redeemable across all three Winnipeg spas for manicures, pedicures, facials, bar cocktails, and The Venetian Head Spa.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={LOOPZ_GIFT_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-[30px] bg-[#B69F64] text-white font-vs-display text-base px-8 py-3 hover:opacity-90"
            >
              Order Now
            </a>
            <a
              href={LOOPZ_GIFT_URL}
              target="_blank"
              rel="noreferrer"
              className="vs-pill-gold font-vs-display text-base rounded-[30px] px-8 py-3"
            >
              Check Balance
            </a>
          </div>
        </div>

        <div className="rounded-[28px] bg-white/75 border border-[#B69F64]/25 p-7 md:p-10">
          <h3 className="font-vs-display text-3xl text-[#B69F64] uppercase mb-6">
            Glow Together With Your Group
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {GIFT_TIERS.map((tier) => (
              <div
                key={tier.spend}
                className="rounded-2xl bg-[#ECE8DF] border border-[#B69F64]/30 p-5"
              >
                <div className="font-vs-display text-3xl text-[#B69F64] mb-1">
                  {tier.spend}
                </div>
                <div className="font-vs-body text-xs text-[#8f7944] font-medium">
                  {tier.bonus}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function PolicyView() {
  const sections = [
    {
      heading: "Complimentary Repairs",
      text: "Venetian provides complimentary gel/dip/acrylic lifting or chipping repairs within 5 days of your original appointment date.",
    },
    {
      heading: "All Sales Are Final",
      text: "Services rendered and gift cards purchased are final sale. Before leaving the salon, our team confirms you love the finished result.",
    },
    {
      heading: "Design Alterations & Children",
      text: "Color or shape changes after service completion are billed as new enhancements. Enhancements for children aged 10 and under carry no repair warranty due to rapid natural plate growth.",
    },
  ];

  return (
    <div className="bg-[#ECE8DF] pt-36 pb-48 px-5 md:px-10">
      <div className="max-w-[820px] mx-auto space-y-8">
        <div className="text-center space-y-3">
          <h1 className="font-vs-display text-[48px] md:text-[72px] text-[#B69F64] uppercase">
            Our Policies
          </h1>
          <p className="font-vs-display text-xl text-[#B69F64]/85">
            Our Commitment to Service Excellence &amp; Client Assurance
          </p>
        </div>
        <div className="space-y-5">
          {sections.map((s) => (
            <div
              key={s.heading}
              className="rounded-[24px] bg-white/75 border border-[#B69F64]/25 p-6 md:p-8"
            >
              <h2 className="font-vs-display text-2xl text-[#B69F64] uppercase mb-2">
                {s.heading}
              </h2>
              <p className="font-vs-body text-sm leading-relaxed text-[#8f7944]">
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
