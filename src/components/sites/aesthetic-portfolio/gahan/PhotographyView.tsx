"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PHOTOGRAPHY_GALLERY } from "./data";
import { EdgeBlurBars } from "./EdgeBlurBars";
import { BackArrowIcon, TopArrowIcon } from "./icons";
import { SoundToggleButton } from "./SoundToggleButton";
import { gahanSound } from "./sound";
import type { GahanPageId } from "./types";

interface PhotographyViewProps {
  soundOn: boolean;
  onToggleSound: () => void;
  onNavigate: (page: GahanPageId) => void;
}

export function PhotographyView({
  soundOn,
  onToggleSound,
  onNavigate,
}: PhotographyViewProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollRatio(Math.min(1, Math.max(0, y / max)));
      setShowTop(y > 280);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      else if (e.key === "ArrowRight")
        setLightboxIdx((i) => (i === null ? null : (i + 1) % PHOTOGRAPHY_GALLERY.length));
      else if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + PHOTOGRAPHY_GALLERY.length) % PHOTOGRAPHY_GALLERY.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  const circumference = 2 * Math.PI * 28;
  const activePhoto = lightboxIdx !== null ? PHOTOGRAPHY_GALLERY[lightboxIdx] : null;

  return (
    <div className="gn-root relative min-h-screen w-full">
      <EdgeBlurBars hideTop={lightboxIdx !== null} hideBottom={lightboxIdx !== null} />

      <main className="w-[min(952px,calc(100%-2*24px))] sm:w-[min(952px,calc(100%-2*40px))] mx-auto pt-[72px] sm:pt-[120px] pb-[120px] sm:pb-[180px]">
        <a
          href="/gahan"
          onClick={(e) => {
            e.preventDefault();
            gahanSound.play("back");
            onNavigate("home");
          }}
          aria-label="Back to home"
          className="group inline-block w-10 h-10 mb-8 sm:mb-10 gn-spring-enter"
          style={{ "--gn-i": 0 } as React.CSSProperties}
        >
          <BackArrowIcon className="block transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1" />
        </a>

        <header>
          <h1
            className="font-bold text-[32px] sm:text-[40px] leading-[1.4] tracking-[-0.02em] text-[#282B32] gn-spring-enter"
            style={{ "--gn-i": 1 } as React.CSSProperties}
          >
            Photography
          </h1>
          <p
            className="mt-2 max-w-[530px] text-[16px] leading-[1.6] tracking-[-0.02em] text-[#82849A] gn-spring-enter"
            style={{ "--gn-i": 2 } as React.CSSProperties}
          >
            All photos taken on my Fujifilm X-T50.
          </p>
        </header>

        <div className="mt-10 sm:mt-16 flex flex-col gap-4 sm:gap-6">
          {PHOTOGRAPHY_GALLERY.map((photo, idx) => (
            <figure
              key={photo.src}
              className={idx < 3 ? "gn-spring-enter" : ""}
              style={idx < 3 ? ({ "--gn-i": idx + 4 } as React.CSSProperties) : undefined}
            >
              <button
                type="button"
                onClick={() => {
                  gahanSound.play("image-press");
                  setLightboxIdx(idx);
                }}
                className="block w-full overflow-hidden rounded-[16px] sm:rounded-[24px] cursor-zoom-in border-0 p-0 bg-transparent focus-visible:outline-2 focus-visible:outline-[#282B32] focus-visible:outline-offset-4"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading={idx < 3 ? "eager" : "lazy"}
                  decoding="async"
                  className="w-full h-auto aspect-[1600/1064] object-cover block"
                />
              </button>
            </figure>
          ))}
        </div>
      </main>

      <button
        type="button"
        aria-label="Scroll to top"
        onClick={() => {
          gahanSound.play("to-top");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className={`hidden md:flex fixed right-6 bottom-6 z-20 w-[80px] h-[80px] rounded-full bg-white items-center justify-center cursor-pointer transition-transform duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] ${
          showTop ? "translate-y-0 pointer-events-auto hover:-translate-y-1" : "translate-y-[150px] pointer-events-none"
        }`}
        style={{ boxShadow: "0 4px 20px rgba(26, 27, 33, 0.08)" }}
      >
        <svg
          className="absolute inset-0 -rotate-90"
          width="80"
          height="80"
          viewBox="0 0 80 80"
          aria-hidden="true"
        >
          <circle
            cx="40"
            cy="40"
            r="28"
            fill="none"
            stroke="#282B32"
            strokeWidth="4"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={circumference * (1 - scrollRatio)}
          />
        </svg>
        <TopArrowIcon className="relative" />
      </button>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101012]/90 backdrop-blur-[12px]"
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) =>
                i === null ? 0 : (i - 1 + PHOTOGRAPHY_GALLERY.length) % PHOTOGRAPHY_GALLERY.length
              );
            }}
            className="absolute left-4 sm:left-6 bottom-3 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center cursor-pointer transition-all hover:-translate-x-0.5"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <img
            src={activePhoto.src}
            alt={activePhoto.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[92vw] max-h-[82vh] rounded-[12px] object-contain shadow-2xl select-none"
          />

          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) =>
                i === null ? 0 : (i + 1) % PHOTOGRAPHY_GALLERY.length
              );
            }}
            className="absolute right-4 sm:right-6 bottom-3 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center cursor-pointer transition-all hover:translate-x-0.5"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white/12 text-white/80 text-[13px] tracking-[-0.01em]">
            {(lightboxIdx ?? 0) + 1} / {PHOTOGRAPHY_GALLERY.length}
          </div>
        </div>
      )}

      <SoundToggleButton
        soundOn={soundOn}
        onToggle={onToggleSound}
        variant="detail"
        returning
      />
    </div>
  );
}
