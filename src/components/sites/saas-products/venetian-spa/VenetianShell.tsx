"use client";

import React, { useEffect, useState } from "react";
import { Check, Menu, X } from "lucide-react";
import { FRESHA_BOOKING_URL, LOCATIONS, NAV_LINKS, VS_ASSETS } from "./data";
import type { VenetianPageId } from "./types";

interface VenetianHeaderProps {
  activePage: VenetianPageId;
  onSelectPage: (page: VenetianPageId) => void;
  onOpenBooking: () => void;
}

export function VenetianHeader({
  activePage,
  onSelectPage,
  onOpenBooking,
}: VenetianHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidHeader = scrolled || activePage === "policy";

  const handleNav = (id: VenetianPageId) => {
    setMobileOpen(false);
    onSelectPage(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-[96px] md:h-[118px] transition-all duration-500 ${
          solidHeader
            ? "bg-[#FAF8F4]/92 backdrop-blur-md border-b border-[#B69F64]/20 shadow-xs"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1440px] h-full mx-auto px-5 md:px-10 flex items-center justify-between gap-4">
          {/* Logo swaps crisp white -> gold on scroll */}
          <button
            type="button"
            onClick={() => handleNav("home")}
            className="shrink-0 cursor-pointer focus:outline-none"
            aria-label="Venetian Nail Spa Home"
          >
            <img
              src={solidHeader ? VS_ASSETS.logoGold : VS_ASSETS.logoWhite}
              alt="Venetian Nail Spa"
              className="h-11 md:h-14 w-auto object-contain transition-opacity duration-500"
            />
          </button>

          {/* Desktop Navigation + Book Now Pill */}
          <nav
            aria-label="Venetian Nail Spa navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`font-vs-display text-[16px] tracking-[0.004em] transition-colors duration-500 cursor-pointer ${
                    solidHeader
                      ? "text-[#B69F64] hover:text-[#967f45]"
                      : "text-white hover:text-[#ECE8DF]"
                  } ${isActive ? "underline underline-offset-[6px] decoration-1" : ""}`}
                >
                  {item.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={onOpenBooking}
              className={`font-vs-display text-[16px] tracking-[0.004em] rounded-[30px] px-7 py-2.5 cursor-pointer ${
                solidHeader ? "vs-pill-gold" : "vs-pill-white"
              }`}
            >
              Book Now
            </button>
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className={`md:hidden w-10 h-10 rounded-full flex items-center justify-center border cursor-pointer ${
              solidHeader
                ? "border-[#B69F64] text-[#B69F64]"
                : "border-white/70 text-white"
            }`}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Fixed Right Awwwards Ribbon Badge */}
      <a
        href="https://www.awwwards.com/sites/venetian-nail-spa"
        target="_blank"
        rel="noreferrer"
        aria-label="Venetian Nail Spa on Awwwards"
        className="hidden sm:flex fixed right-0 top-[42%] -translate-y-1/2 z-40 w-[44px] py-3.5 bg-[#B69F64] text-white flex-col items-center justify-between gap-4 shadow-lg hover:bg-[#a68e53] transition-colors"
      >
        <span className="font-vs-body font-bold text-sm tracking-tight">W.</span>
        <span
          className="font-vs-body text-[11px] font-medium tracking-wide"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Nominee
        </span>
      </a>

      {/* Mobile Full-Height Gold Gradient Drawer */}
      {mobileOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[90] flex flex-col justify-between p-6 text-white"
          style={{
            backgroundImage: "linear-gradient(180deg, #B69F64 0%, #D3BC88 100%)",
          }}
        >
          <div className="flex items-center justify-between">
            <img src={VS_ASSETS.logoWhite} alt="Venetian Nail Spa" className="h-11 w-auto" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-10 h-10 rounded-full border border-white/60 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col gap-5 my-auto">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="text-left font-vs-display text-4xl tracking-tight text-white hover:opacity-80 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="w-full py-3.5 rounded-[30px] border border-white text-white font-vs-display text-lg text-center cursor-pointer hover:bg-white hover:text-[#B69F64] transition-colors"
          >
            Book Your Experience
          </button>
        </div>
      ) : null}
    </>
  );
}

export function VenetianFooter({
  onSelectPage,
}: {
  onSelectPage: (page: VenetianPageId) => void;
}) {
  return (
    <footer className="relative z-20 -mt-[110px] md:-mt-[150px] bg-[#B69F64] text-white rounded-t-[64px] md:rounded-t-[140px] pt-16 md:pt-20 pb-8 px-6 md:px-14">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-10">
          <button
            type="button"
            onClick={() => onSelectPage("home")}
            className="cursor-pointer"
            aria-label="Back to Venetian home"
          >
            <img src={VS_ASSETS.logoWhite} alt="Venetian Nail Spa" className="h-14 w-auto" />
          </button>

          <nav className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPage(item.id)}
                className="font-vs-display text-[16px] text-white hover:opacity-75 transition-opacity cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onSelectPage("policy")}
              className="font-vs-display text-[16px] text-white/85 hover:text-white transition-opacity cursor-pointer"
            >
              Policy
            </button>
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/venetianspa.ca"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-white/50 flex items-center justify-center hover:bg-white hover:text-[#B69F64] transition-colors font-vs-body text-xs font-semibold"
            >
              IG
            </a>
            <a
              href="https://www.facebook.com/venetianspa.ca/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full border border-white/50 flex items-center justify-center hover:bg-white hover:text-[#B69F64] transition-colors font-vs-body text-xs font-semibold"
            >
              FB
            </a>
            <a
              href="https://www.tiktok.com/@venetianspa.ca"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="w-9 h-9 rounded-full border border-white/50 flex items-center justify-center hover:bg-white hover:text-[#B69F64] transition-colors font-vs-body text-xs font-semibold"
            >
              TT
            </a>
          </div>
        </div>

        <div className="border-t border-[#ECE8DF]/70 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-vs-body text-[12px] tracking-[-0.0156em] text-white/95">
          <p>&copy; 2026 Venetian Nail Spa Group. All rights reserved.</p>
          <p>Winnipeg&apos;s Premiere Nail Spa &amp; Head Spa</p>
        </div>
      </div>
    </footer>
  );
}

export function BookingModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [selectedLoc, setSelectedLoc] = useState(LOCATIONS[0].id);
  const [serviceType, setServiceType] = useState("Signature Gel Manicure & Pedicure");
  const [booked, setBooked] = useState(false);

  if (!open) return null;

  const activeLocation = LOCATIONS.find((l) => l.id === selectedLoc) ?? LOCATIONS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vs-book-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-t-[120px] rounded-b-[28px] bg-[#ECE8DF] text-[#B69F64] border border-[#B69F64]/40 p-7 md:p-10 shadow-2xl relative"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute top-6 right-6 w-9 h-9 rounded-full border border-[#B69F64] flex items-center justify-center hover:bg-[#B69F64] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6 pt-2">
          <img
            src={VS_ASSETS.crestIcon}
            alt=""
            className="w-9 h-9 mx-auto mb-3 object-contain"
          />
          <h2
            id="vs-book-title"
            className="font-vs-display text-3xl md:text-4xl text-[#B69F64]"
          >
            BOOK YOUR ESCAPE
          </h2>
          <p className="font-vs-body text-xs text-[#8f7944] mt-1">
            Walk-ins welcome &middot; Reserve your suite across Winnipeg
          </p>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => {
                  setSelectedLoc(loc.id);
                  setBooked(false);
                }}
                className={`py-2 px-2 rounded-2xl border font-vs-body text-[11px] font-medium transition-colors cursor-pointer ${
                  selectedLoc === loc.id
                    ? "bg-[#B69F64] text-white border-[#B69F64]"
                    : "bg-white/80 text-[#B69F64] border-[#B69F64]/30"
                }`}
              >
                {loc.name.replace(" CENTRE", "").replace(" PLACE", "")}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-white p-4 text-[#8f7944] font-vs-body text-xs space-y-1">
            <div className="font-semibold text-[#B69F64] text-sm">
              {activeLocation.name}
            </div>
            <div>{activeLocation.address}</div>
            <div>{activeLocation.phone}</div>
          </div>

          <select
            value={serviceType}
            onChange={(e) => {
              setServiceType(e.target.value);
              setBooked(false);
            }}
            aria-label="Choose service"
            className="w-full h-12 rounded-[25px] bg-white px-5 font-vs-body text-sm text-[#B69F64] focus:outline-none"
          >
            <option>Signature Gel Manicure &amp; Pedicure</option>
            <option>The Venetian Head Spa (St. Vital Centre)</option>
            <option>Nail Artistry &amp; Custom Sets</option>
            <option>Facials &amp; Bar Lounge Group Ritual</option>
          </select>

          {booked ? (
            <div className="rounded-2xl bg-[#B69F64] text-white p-4 flex items-center gap-3 font-vs-body text-xs">
              <Check className="w-4 h-4 shrink-0" />
              <span>
                Reservation request held for {activeLocation.name}. Continue on Fresha or call {activeLocation.phone} for instant confirmation.
              </span>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => setBooked(true)}
                className="flex-1 py-3 rounded-[30px] bg-[#B69F64] text-white font-vs-display text-base hover:opacity-90 cursor-pointer"
              >
                Request Time
              </button>
              <a
                href={FRESHA_BOOKING_URL}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 rounded-[30px] border border-[#B69F64] text-[#B69F64] font-vs-display text-base text-center hover:bg-[#B69F64] hover:text-white transition-colors"
              >
                Open Fresha
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
