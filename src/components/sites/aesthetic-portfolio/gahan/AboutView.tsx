"use client";

import React, { useEffect, useRef, useState } from "react";
import { ABOUT_IMPACT, ABOUT_PHOTOS, ABOUT_VALUES } from "./data";
import { EdgeBlurBars } from "./EdgeBlurBars";
import { BackArrowIcon, LogomarkIcon } from "./icons";
import { LetterRollLink } from "./LetterRollLink";
import { SoundToggleButton } from "./SoundToggleButton";
import { gahanSound } from "./sound";
import type { AboutPhoto, GahanPageId } from "./types";

interface AboutViewProps {
  soundOn: boolean;
  onToggleSound: () => void;
  onNavigate: (page: GahanPageId) => void;
}

export function AboutView({ soundOn, onToggleSound, onNavigate }: AboutViewProps) {
  const stackRef = useRef<HTMLDivElement | null>(null);
  const photoBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const modalCardRef = useRef<HTMLDivElement | null>(null);

  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [isStraight, setIsStraight] = useState(false);

  const animRef = useRef<Animation | null>(null);
  const activeGeometryRef = useRef<{
    from: string;
    to: string;
    left: number;
    top: number;
    width: number;
    height: number;
    idx: number;
  } | null>(null);

  const activePhoto: AboutPhoto | null =
    activePhotoIdx !== null ? ABOUT_PHOTOS[activePhotoIdx] : null;

  const openPhoto = (idx: number) => {
    if (activePhotoIdx !== null) return;
    const btn = photoBtnRefs.current[idx];
    if (!btn) return;

    gahanSound.play("photo-open");

    const rect = btn.getBoundingClientRect();
    const cardEl = btn.querySelector(".gn-photo-card");
    let tilt = 0;
    if (cardEl) {
      const tr = getComputedStyle(cardEl).transform;
      if (tr && tr !== "none") {
        const match = tr.match(/matrix\(([^)]+)\)/);
        if (match) {
          const vals = match[1].split(",").map(parseFloat);
          tilt = (Math.atan2(vals[1], vals[0]) * 180) / Math.PI;
        }
      }
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const size = rect.width;
    const s = Math.min(1.15, (vh - 48) / size, (vw - 32) / size);
    const dx = vw / 2 - (rect.left + size / 2);
    const dy = vh / 2 - (rect.top + rect.height / 2);

    const from = `translate(0px, 0px) perspective(1600px) rotateY(0deg) rotate(${tilt}deg) scale(1)`;
    const to = `translate(${dx}px, ${dy}px) perspective(1600px) rotateY(360deg) rotate(0deg) scale(${s})`;

    activeGeometryRef.current = {
      from,
      to,
      left: rect.left,
      top: rect.top,
      width: size,
      height: rect.height,
      idx,
    };

    setIsStraight(true);
    setClosing(false);
    setActivePhotoIdx(idx);
    setModalOpen(true);
  };

  useEffect(() => {
    if (activePhotoIdx === null || !modalCardRef.current || !activeGeometryRef.current) return;
    const geom = activeGeometryRef.current;
    const card = modalCardRef.current;
    card.style.left = `${geom.left}px`;
    card.style.top = `${geom.top}px`;
    card.style.width = `${geom.width}px`;
    card.style.height = `${geom.height}px`;
    card.style.transform = geom.to;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rootStyle = getComputedStyle(document.documentElement);
    const springEasing =
      rootStyle.getPropertyValue("--gn-spring").trim() || "cubic-bezier(0.34, 1.3, 0.64, 1)";

    animRef.current = card.animate(
      [{ transform: geom.from }, { transform: geom.to }],
      {
        duration: reduce ? 0 : 950,
        easing: CSS.supports("animation-timing-function", "linear(0, 1)")
          ? springEasing
          : "cubic-bezier(0.34, 1.3, 0.64, 1)",
      }
    );
  }, [activePhotoIdx]);

  const closePhoto = () => {
    if (activePhotoIdx === null || closing || !activeGeometryRef.current) return;
    gahanSound.play("photo-close");
    setClosing(true);
    setModalOpen(false);

    const card = modalCardRef.current;
    const geom = activeGeometryRef.current;

    const finish = () => {
      setActivePhotoIdx(null);
      setClosing(false);
      animRef.current = null;
      photoBtnRefs.current[geom.idx]?.focus({ preventScroll: true });
    };

    if (!card) {
      finish();
      return;
    }

    if (animRef.current && animRef.current.playState === "running") {
      animRef.current.onfinish = finish;
      animRef.current.reverse();
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.style.transform = geom.from;
    const back = card.animate([{ transform: geom.to }, { transform: geom.from }], {
      duration: reduce ? 0 : 650,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    });
    back.onfinish = finish;
  };

  useEffect(() => {
    if (!isStraight || activePhotoIdx !== null) return;
    const onMove = (e: PointerEvent) => {
      const target = document.elementFromPoint(e.clientX, e.clientY);
      if (!target || !target.closest(".gn-photo")) {
        setIsStraight(false);
      }
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, [isStraight, activePhotoIdx]);

  const closeRef = useRef<() => void>(() => {});
  useEffect(() => {
    closeRef.current = closePhoto;
  });

  useEffect(() => {
    if (activePhotoIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        closeRef.current();
      }
    };
    const onResize = () => closeRef.current();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [activePhotoIdx]);

  return (
    <div className="gn-root relative min-h-screen w-full">
      <EdgeBlurBars hideTop={modalOpen} hideBottom={modalOpen} />

      <main className="w-[min(952px,calc(100%-2*24px))] sm:w-[min(952px,calc(100%-2*40px))] mx-auto pt-[72px] sm:pt-[80px] pb-[120px] sm:pb-[160px]">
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
            Hi, I’m Gahan
          </h1>
        </header>

        {/* Overlapping 3-card tilted stack */}
        <div
          ref={stackRef}
          className={`gn-photos relative my-[56px] mb-[96px] ${
            isStraight ? "is-straight" : ""
          }`}
          style={
            {
              "--gn-card": "min(400px, calc((100vw - 80px) / 2.55))",
              height: "calc(var(--gn-card) * 1.122)",
            } as React.CSSProperties
          }
        >
          {ABOUT_PHOTOS.map((photo, idx) => {
            const xOffset =
              idx === 0
                ? "calc(var(--gn-card) * -0.7)"
                : idx === 2
                  ? "calc(var(--gn-card) * 0.7)"
                  : "0px";
            return (
              <button
                key={photo.src}
                ref={(el) => {
                  photoBtnRefs.current[idx] = el;
                }}
                type="button"
                aria-label={`View photo: ${photo.alt}`}
                onMouseEnter={() => gahanSound.play("photo-hover")}
                onClick={() => openPhoto(idx)}
                className="gn-photo gn-spring-enter absolute left-1/2 top-1/2 p-0 border-0 bg-transparent rounded-[10%] cursor-pointer focus-visible:outline-none"
                style={
                  {
                    "--gn-i": idx + 2,
                    width: "var(--gn-card)",
                    height: "var(--gn-card)",
                    margin: `calc(var(--gn-card) / -2) 0 0 calc(var(--gn-card) / -2 + ${xOffset})`,
                    visibility: activePhotoIdx === idx ? "hidden" : "visible",
                  } as React.CSSProperties
                }
              >
                <span
                  className="gn-photo-card absolute inset-0 block"
                  style={{ "--gn-tilt": `${photo.tiltDeg}deg` } as React.CSSProperties}
                >
                  <img
                    src={photo.src}
                    alt=""
                    width={840}
                    height={840}
                    draggable={false}
                    className="absolute -left-[1.55%] -top-[1.55%] w-[103.1%] h-[103.1%] max-w-none block pointer-events-none select-none"
                  />
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-10">
          <section className="flex flex-col md:flex-row gap-3 md:gap-6 items-start">
            <h2
              className="md:flex-[0_0_400px] font-semibold text-[22px] sm:text-[24px] leading-[1.4] tracking-[-0.02em] text-[#282B32] gn-spring-enter"
              style={{ "--gn-i": 6 } as React.CSSProperties}
            >
              Intro
            </h2>
            <div
              className="md:flex-1 max-w-[528px] font-medium text-[16px] leading-[1.6] tracking-[-0.02em] text-[#282B32] space-y-4 gn-spring-enter"
              style={{ "--gn-i": 7 } as React.CSSProperties}
            >
              <p>
                I was born and raised in Bengaluru, India. As a kid, I was fascinated by how
                things worked. I’d take apart anything I could get my hands on, from TV
                remotes and RC cars to old cell phones, just to understand what was inside
                and what each part did. Nothing was safe.
              </p>
              <p>
                My design journey started in 2014. Well... not really. That was the year
                Google launched Android 5.0 Lollipop and Material Design.
              </p>
              <p>
                I was mesmerised by how clean and cohesive everything felt compared to what
                came before. It made me curious about why some things felt “well designed”
                while others didn’t.
              </p>
              <p>
                From then on, I started training my eye, paying closer attention to the
                details, patterns, and decisions that made good design feel good.
              </p>
            </div>
          </section>

          <section className="pt-10 border-t border-[#D9D9D9] flex flex-col md:flex-row gap-3 md:gap-6 items-start">
            <h2 className="md:flex-[0_0_400px] font-semibold text-[22px] sm:text-[24px] leading-[1.4] tracking-[-0.02em] text-[#282B32]">
              Designing
            </h2>
            <div className="md:flex-1 max-w-[528px] font-medium text-[16px] leading-[1.6] tracking-[-0.02em] text-[#282B32]">
              <p>
                I believe in designing with intent. I’m heavily inspired by Dieter Rams’
                core design philosophy - “less but better”. We interact with countless digital
                and physical products every day, making it easy to confuse what we need with
                what simply looks good and does a bunch of things for names’ sake. Good
                design, to me, starts with asking: Does this genuinely serve a purpose, or
                does it just look good?
              </p>
            </div>
          </section>

          <section className="pt-10 border-t border-[#D9D9D9] flex flex-col md:flex-row gap-3 md:gap-6 items-start">
            <h2 className="md:flex-[0_0_400px] font-semibold text-[22px] sm:text-[24px] leading-[1.4] tracking-[-0.02em] text-[#282B32]">
              Values I bring
            </h2>
            <dl className="md:flex-1 max-w-[528px] grid grid-cols-1 sm:grid-cols-2 gap-6 font-medium text-[16px] leading-[1.6] tracking-[-0.02em]">
              {ABOUT_VALUES.map((item) => (
                <div key={item.num} className="flex flex-col gap-1">
                  <dt className="font-normal text-[16px] leading-[1.2] tracking-[-0.02em] text-[#82849A]">
                    {item.num}
                  </dt>
                  <dd className="leading-[1.4] text-[#282B32]">{item.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="pt-10 border-t border-[#D9D9D9] flex flex-col md:flex-row gap-3 md:gap-6 items-start">
            <h2 className="md:flex-[0_0_400px] font-semibold text-[22px] sm:text-[24px] leading-[1.4] tracking-[-0.02em] text-[#282B32]">
              Where I’ve created impact
            </h2>
            <dl className="md:flex-1 max-w-[528px] grid grid-cols-1 sm:grid-cols-2 gap-6 font-medium text-[16px] leading-[1.6] tracking-[-0.02em]">
              {ABOUT_IMPACT.map((item) => (
                <div key={item.year} className="flex flex-col gap-1">
                  <dt className="font-normal text-[16px] leading-[1.2] tracking-[-0.02em] text-[#82849A]">
                    {item.year}
                  </dt>
                  <dd className="flex flex-col items-start gap-1 leading-[1.4] text-[#282B32]">
                    <LetterRollLink
                      text={item.company}
                      href={item.href}
                      external
                      className="text-[#EC4F10]"
                    />
                    <span>{item.role}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="pt-10 border-t border-[#D9D9D9] flex flex-col md:flex-row gap-3 md:gap-6 items-start">
            <h2 className="md:flex-[0_0_400px] font-semibold text-[22px] sm:text-[24px] leading-[1.4] tracking-[-0.02em] text-[#282B32]">
              Colophon
            </h2>
            <div className="md:flex-1 max-w-[528px] font-medium text-[16px] leading-[1.6] tracking-[-0.02em] text-[#282B32]">
              <p>
                I built this portfolio in under 24 hours using HTML, CSS, JavaScript,
                Python,{" "}
                <LetterRollLink
                  text="anime.js"
                  href="https://animejs.com"
                  external
                  className="text-[#EC4F10]"
                />{" "}
                library, assisted by Claude. I used components from{" "}
                <LetterRollLink
                  text="MetalForge"
                  href="https://metalforge.xyz"
                  external
                  className="text-[#EC4F10]"
                />{" "}
                and was inspired by{" "}
                <LetterRollLink
                  text="System Studio"
                  href="https://system.studio/work/patch"
                  external
                  className="text-[#EC4F10]"
                />
                . My choice of typeface is{" "}
                <LetterRollLink
                  text="Brockmann"
                  href="https://www.atipofoundry.com/fonts/brockmann"
                  external
                  className="text-[#EC4F10]"
                />
                . All photos are taken by me unless stated otherwise.
              </p>
            </div>
          </section>

          <footer className="pt-10 border-t border-[#D9D9D9] md:pl-[424px] flex flex-col gap-10 font-medium text-[16px] leading-[1.6] tracking-[-0.02em] text-[#282B32]">
            <p>“Music is not in the notes but in the silence between” — Mozart</p>
            <p className="text-[#82849A]">Last updated in October 2026</p>
          </footer>
        </div>
      </main>

      {/* 3D Flip Photo Viewer */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo"
          onClick={closePhoto}
          className="fixed inset-0 z-50 cursor-zoom-out"
        >
          <div
            className="absolute inset-0 bg-[#f2f2f2]/40 backdrop-blur-[24px] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ opacity: modalOpen ? 1 : 0 }}
          />
          <div
            ref={modalCardRef}
            className="fixed"
            style={{ transformStyle: "preserve-3d", willChange: "transform" }}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="absolute -left-[1.55%] -top-[1.55%] w-[103.1%] h-[103.1%] max-w-none block pointer-events-none select-none"
              style={{ backfaceVisibility: "hidden" }}
            />
            <span
              className="absolute inset-0 grid place-items-center rounded-[10%] bg-white border-[0.5px] border-black/10"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                boxShadow: "0 0 20px 2px rgba(0, 0, 0, 0.03)",
              }}
            >
              <LogomarkIcon size={44} className="text-[#282B32] opacity-90" />
            </span>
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
