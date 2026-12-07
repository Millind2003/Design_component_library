"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PROJECT_DETAILS } from "./data";
import { EdgeBlurBars } from "./EdgeBlurBars";
import { BackArrowIcon, LockIcon, TopArrowIcon } from "./icons";
import { LetterRollLink } from "./LetterRollLink";
import { SoundToggleButton } from "./SoundToggleButton";
import { gahanSound } from "./sound";
import type { GahanPageId, ProjectDetail } from "./types";

interface ProjectDetailViewProps {
  project: ProjectDetail;
  soundOn: boolean;
  onToggleSound: () => void;
  onNavigate: (page: GahanPageId) => void;
}

function GestureCard({ index, caption }: { index: number; caption: string }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="w-full max-w-[320px] aspect-video rounded-[14px] bg-[#131315] border border-white/10 flex items-center justify-center overflow-hidden relative">
        <svg viewBox="0 0 240 135" className="w-full h-full" aria-hidden="true">
          <rect width="240" height="135" fill="#111113" />
          {index === 0 && (
            <g>
              <circle cx="120" cy="67" r="34" stroke="rgba(255,101,63,0.28)" strokeWidth="2" fill="none" />
              <circle
                cx="120"
                cy="67"
                r="26"
                stroke="#FF653F"
                strokeWidth="3"
                strokeDasharray="110 55"
                fill="none"
              >
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 120 67"
                  to="360 120 67"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle cx="120" cy="67" r="8" fill="#FFFFFF" />
            </g>
          )}
          {index === 1 && (
            <g>
              <path
                d="M 55 88 A 65 65 0 0 1 185 88"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="3"
                fill="none"
              />
              <circle cx="72" cy="60" r="8" fill="rgba(255,255,255,0.35)" />
              <circle cx="120" cy="36" r="10" fill="#FF653F" />
              <circle cx="168" cy="60" r="8" fill="rgba(255,255,255,0.35)" />
              <line x1="120" y1="98" x2="120" y2="52" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}
          {index === 2 && (
            <g>
              <path
                d="M 45 68 Q 82 28, 120 68 T 195 68"
                stroke="#FF653F"
                strokeWidth="3"
                fill="none"
              >
                <animate
                  attributeName="d"
                  values="M 45 68 Q 82 28, 120 68 T 195 68;M 45 68 Q 82 104, 120 68 T 195 68;M 45 68 Q 82 28, 120 68 T 195 68"
                  dur="2.4s"
                  repeatCount="indefinite"
                />
              </path>
              <circle cx="72" cy="68" r="7" fill="#FFFFFF" />
              <circle cx="168" cy="68" r="7" fill="#FFFFFF" />
            </g>
          )}
          {index === 3 && (
            <g>
              <circle cx="120" cy="68" r="24" stroke="rgba(255,255,255,0.22)" strokeWidth="2" fill="none" />
              <path
                d="M 55 68 H 90 M 150 68 H 185"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="166" cy="68" r="7" fill="#FF653F" />
              <polygon points="184,68 175,62 175,74" fill="#FFFFFF" />
            </g>
          )}
        </svg>
      </div>
      <p className="text-white text-[13px] sm:text-[16px] leading-[1.6] tracking-[-0.02em] max-w-[220px]">
        {caption}
      </p>
    </div>
  );
}

function CirclesPinGate({
  onBack,
  onUnlockPreview,
}: {
  onBack: () => void;
  onUnlockPreview: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [digits, setDigits] = useState("");
  const [status, setStatus] = useState<"idle" | "checking" | "error" | "ok">("idle");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleDigitChange = (val: string) => {
    const clean = val.replace(/\D/g, "").slice(0, 6);
    setDigits(clean);
    if (clean.length === 6) {
      setStatus("checking");
      window.setTimeout(() => {
        if (clean === "123456" || clean === "202526") {
          setStatus("ok");
          gahanSound.play("select");
          window.setTimeout(onUnlockPreview, 850);
        } else {
          setStatus("error");
          window.setTimeout(() => {
            setDigits("");
            setStatus("idle");
          }, 700);
        }
      }, 450);
    }
  };

  return (
    <div className="gn-root fixed inset-0 z-40 flex items-center justify-center bg-[#F2F2F2] select-none px-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gn-auth-title"
        aria-describedby="gn-auth-desc"
        className="w-[440px] max-w-full p-10 sm:p-12 rounded-[24px] bg-white text-center flex flex-col items-center"
        style={{
          boxShadow: "0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 4px 20px rgba(26, 27, 33, 0.08)",
        }}
      >
        <h1
          id="gn-auth-title"
          className="font-bold text-[36px] sm:text-[40px] leading-[1.2] tracking-[-0.02em] text-[#282B32] mb-2"
        >
          Circles
        </h1>
        <p id="gn-auth-desc" className="text-[16px] tracking-[-0.02em] text-[#82849A] mb-7">
          This project is protected.
        </p>

        <div className="min-h-[54px] flex items-center justify-center mb-8">
          {!open ? (
            <button
              type="button"
              onClick={() => {
                gahanSound.play("select");
                setOpen(true);
                window.setTimeout(() => inputRef.current?.focus(), 60);
              }}
              className="inline-flex items-center gap-2.5 h-[44px] px-5 rounded-full bg-[#F2F2F2] hover:bg-[#E8E8E8] text-[#282B32] text-[14px] font-medium tracking-[-0.02em] transition-all cursor-pointer active:scale-[0.97]"
              style={{
                boxShadow: "0 0 0 1px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)",
              }}
            >
              <LockIcon />
              <span>Enter code to view</span>
            </button>
          ) : (
            <div className="relative">
              <div
                onClick={() => inputRef.current?.focus()}
                className={`flex items-center gap-1.5 ${
                  status === "error" ? "gn-shake" : ""
                }`}
              >
                {Array.from({ length: 6 }, (_, idx) => {
                  const char = digits[idx] ?? "";
                  const active = idx === digits.length && status === "idle";
                  return (
                    <div
                      key={idx}
                      className={`w-[40px] h-[44px] flex items-center justify-center text-[18px] font-semibold transition-colors ${
                        idx === 0
                          ? "rounded-l-[22px] rounded-r-[8px]"
                          : idx === 5
                            ? "rounded-l-[8px] rounded-r-[22px]"
                            : "rounded-[8px]"
                      } ${
                        status === "error"
                          ? "bg-[#FCE9E8] text-[#E5484D]"
                          : status === "ok"
                            ? "bg-[#E6F7ED] text-[#1FB257]"
                            : "bg-[#F2F2F2] text-[#282B32]"
                      } ${active ? "ring-2 ring-inset ring-[#282B32]" : ""}`}
                    >
                      {char ? "•" : active ? "|" : ""}
                    </div>
                  );
                })}
              </div>
              <input
                ref={inputRef}
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={digits}
                aria-label="6-digit passcode"
                onChange={(e) => handleDigitChange(e.target.value)}
                onBlur={() => {
                  if (!digits && status === "idle") setOpen(false);
                }}
                className="sr-only"
              />
            </div>
          )}
        </div>

        <a
          href="/gahan"
          onClick={(e) => {
            e.preventDefault();
            gahanSound.play("back");
            onBack();
          }}
          className="text-[14px] text-[#82849A] hover:text-[#282B32] transition-colors"
        >
          Go back home
        </a>
      </div>
    </div>
  );
}

export function ProjectDetailView({
  project,
  soundOn,
  onToggleSound,
  onNavigate,
}: ProjectDetailViewProps) {
  const [circlesUnlocked, setCirclesUnlocked] = useState(false);
  const pageRef = useRef<HTMLDivElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const footerTextRef = useRef<HTMLDivElement | null>(null);
  const metaRef = useRef<HTMLDListElement | null>(null);

  const [scrollRatio, setScrollRatio] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [bottomReveal, setBottomReveal] = useState(0);
  const [hideBottomEdge, setHideBottomEdge] = useState(false);
  const [showFooter, setShowFooter] = useState(false);
  const [zoomedImg, setZoomedImg] = useState<{ src: string; alt: string } | null>(null);

  const nextTargetPage = (PROJECT_DETAILS[project.nextSlug as keyof typeof PROJECT_DETAILS]
    ? project.nextSlug
    : "arkade") as GahanPageId;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const vh = window.innerHeight;
      const pageEl = pageRef.current;
      const footerEl = footerRef.current;
      const contentH = pageEl ? pageEl.offsetHeight : document.documentElement.scrollHeight;
      const footerH = footerEl ? footerEl.offsetHeight : vh * 0.8;

      const max = Math.max(1, contentH - vh);
      setScrollRatio(Math.min(1, Math.max(0, y / max)));

      if (metaRef.current) {
        setShowTop(metaRef.current.getBoundingClientRect().bottom < 0);
      } else {
        setShowTop(y > 300);
      }

      const revealed = Math.max(0, y + vh - contentH);
      setBottomReveal(revealed);
      setHideBottomEdge(y + vh > contentH - 40);
      setShowFooter(y + vh > contentH - 2);

      if (footerTextRef.current && footerH > 0) {
        const r = Math.min(1, Math.max(0, revealed / footerH));
        footerTextRef.current.style.transform = `translateY(${(-64 * (1 - r)).toFixed(1)}px)`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [project.slug, circlesUnlocked]);

  useEffect(() => {
    if (!zoomedImg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedImg(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomedImg]);

  if (project.protected && !circlesUnlocked) {
    return (
      <>
        <CirclesPinGate
          onBack={() => onNavigate("home")}
          onUnlockPreview={() => setCirclesUnlocked(true)}
        />
        <SoundToggleButton
          soundOn={soundOn}
          onToggle={onToggleSound}
          variant="detail"
          returning
        />
      </>
    );
  }

  const circumference = 2 * Math.PI * 28;
  const galleryImages = project.blocks.filter((b) => b.type === "image");
  const currentZoomIdx = zoomedImg
    ? galleryImages.findIndex((b) => b.type === "image" && b.src === zoomedImg.src)
    : -1;

  return (
    <div
      className="gn-root relative min-h-screen w-full"
      style={{ "--gn-selection": project.accentColor } as React.CSSProperties}
    >
      <EdgeBlurBars
        hideTop={zoomedImg !== null}
        hideBottom={zoomedImg !== null || hideBottomEdge}
      />

      {/* Main Content sitting above the fixed Up Next footer */}
      <div
        ref={pageRef}
        className="relative z-10 bg-[#F2F2F2]"
        style={{ marginBottom: "80dvh" }}
      >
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
              {project.title}
            </h1>
            <p
              className="mt-2 max-w-[530px] text-[16px] leading-[1.6] tracking-[-0.02em] text-[#82849A] gn-spring-enter"
              style={{ "--gn-i": 2 } as React.CSSProperties}
            >
              {project.summary}{" "}
              {project.summaryLink && (
                <>
                  <LetterRollLink
                    text={project.summaryLink.label}
                    href={`/gahan?page=${project.summaryLink.pageId}`}
                    className="text-[#EC4F10]"
                    onClick={(e) => {
                      e.preventDefault();
                      gahanSound.play("select");
                      onNavigate(project.summaryLink!.pageId);
                    }}
                  />
                  {project.summaryLink.suffix ?? ""}
                </>
              )}
            </p>
          </header>

          <dl
            ref={metaRef}
            className="gn-meta-rule grid grid-cols-2 sm:flex sm:justify-between gap-5 sm:gap-10 flex-wrap mt-6 pt-6"
          >
            {project.meta.map((item, idx) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 gn-spring-enter"
                style={{ "--gn-i": idx + 4 } as React.CSSProperties}
              >
                <dt className="text-[16px] leading-[1.2] tracking-[-0.02em] text-[#82849A]">
                  {item.label}
                </dt>
                <dd className="text-[16px] leading-[1.4] tracking-[-0.02em] text-[#282B32]">
                  {item.links ? (
                    item.links.map((lk, li) => (
                      <React.Fragment key={lk.label}>
                        {li > 0 && ", "}
                        <LetterRollLink
                          text={lk.label}
                          href={lk.href}
                          external
                          className="text-[#EC4F10]"
                        />
                      </React.Fragment>
                    ))
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 sm:mt-16">
            {project.blocks.map((block, idx) => {
              const prev = idx > 0 ? project.blocks[idx - 1] : null;
              const isMedia =
                block.type === "embed" ||
                block.type === "image" ||
                block.type === "video" ||
                block.type === "gestures";
              const prevIsMedia =
                prev !== null &&
                (prev.type === "embed" ||
                  prev.type === "image" ||
                  prev.type === "video" ||
                  prev.type === "gestures");

              const spacing =
                idx === 0 ? "" : isMedia && prevIsMedia ? "mt-4 sm:mt-6" : "mt-16 sm:mt-24";

              if (block.type === "embed") {
                return (
                  <div
                    key={`embed-${idx}`}
                    className={`relative aspect-[952/535] rounded-[16px] sm:rounded-[24px] overflow-hidden bg-[#1C1C1C] ${spacing} ${
                      idx === 0 ? "gn-spring-enter" : ""
                    }`}
                    style={idx === 0 ? ({ "--gn-i": 8 } as React.CSSProperties) : undefined}
                  >
                    <iframe
                      src={block.src}
                      title={block.title}
                      loading="lazy"
                      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full border-0"
                    />
                  </div>
                );
              }

              if (block.type === "image") {
                return (
                  <figure
                    key={`img-${idx}`}
                    className={`rounded-[16px] sm:rounded-[24px] overflow-hidden ${spacing} ${
                      idx === 0 ? "gn-spring-enter" : ""
                    }`}
                    style={idx === 0 ? ({ "--gn-i": 8 } as React.CSSProperties) : undefined}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        gahanSound.play("image-press");
                        setZoomedImg({ src: block.src, alt: block.alt });
                      }}
                      className="block w-full p-0 border-0 bg-transparent cursor-zoom-in"
                    >
                      <img
                        src={block.src}
                        alt={block.alt}
                        width={block.width}
                        height={block.height}
                        loading={idx <= 2 ? "eager" : "lazy"}
                        decoding="async"
                        className="w-full h-auto block"
                      />
                    </button>
                  </figure>
                );
              }

              if (block.type === "video") {
                return (
                  <figure
                    key={`vid-${idx}`}
                    className={`rounded-[16px] sm:rounded-[24px] overflow-hidden ${spacing}`}
                  >
                    <video
                      src={block.src}
                      width={block.width}
                      height={block.height}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-auto block"
                    />
                  </figure>
                );
              }

              if (block.type === "gestures") {
                return (
                  <div
                    key={`gest-${idx}`}
                    className={`grid grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-6 sm:gap-y-10 p-6 sm:p-14 rounded-[16px] sm:rounded-[24px] bg-[#0A0A0A] ${spacing}`}
                  >
                    {block.items.map((g) => (
                      <GestureCard key={g.index} index={g.index} caption={g.caption} />
                    ))}
                  </div>
                );
              }

              return (
                <section
                  key={`txt-${idx}`}
                  className={`flex flex-col md:flex-row gap-3 md:gap-6 items-start ${spacing}`}
                >
                  <h2 className="md:flex-[0_0_400px] font-semibold text-[22px] sm:text-[24px] leading-[1.4] tracking-[-0.02em] text-[#282B32]">
                    {block.heading}
                  </h2>
                  <div className="md:flex-1 max-w-[528px] font-medium text-[16px] leading-[1.6] tracking-[-0.02em] text-[#282B32] space-y-4">
                    {block.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                    {block.notes && (
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-2">
                        {block.notes.map((n, nIdx) => (
                          <div key={nIdx} className="flex flex-col gap-1">
                            <dt className="text-[16px] leading-[1.2] tracking-[-0.02em] text-[#82849A]">
                              {n.term}
                            </dt>
                            <dd className="text-[16px] leading-[1.4] tracking-[-0.02em] text-[#282B32]">
                              {n.detail}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </main>
      </div>

      {/* Fixed Parallax "Up next" Footer revealed beneath .page */}
      <footer
        ref={footerRef}
        className="fixed left-0 right-0 bottom-0 h-[80dvh] z-0 overflow-hidden"
        style={{
          backgroundColor: project.nextColor,
          visibility: showFooter ? "visible" : "hidden",
        }}
      >
        <a
          href={`/gahan?page=${nextTargetPage}`}
          onClick={(e) => {
            e.preventDefault();
            gahanSound.play("select");
            window.scrollTo({ top: 0 });
            onNavigate(nextTargetPage);
          }}
          className="gn-up-next-link group absolute inset-0 block text-[#FDFDFD]"
        >
          <div
            ref={footerTextRef}
            className="absolute left-[24px] sm:left-[14.55%] top-[30%] sm:top-[36.3%] z-10 will-change-transform"
          >
            <p className="gn-up-next-label relative inline-block pb-[9px] text-[16px] leading-[1.6] tracking-[-0.02em] text-white/75">
              Up next
            </p>
            <h2 className="mt-10 sm:mt-16 font-semibold text-[48px] sm:text-[80px] leading-[1.2] tracking-[-0.02em] text-[#FDFDFD]">
              {project.nextTitle}
            </h2>
          </div>

          <img
            src={project.nextImage}
            alt=""
            aria-hidden="true"
            className={`absolute pointer-events-none z-[1] transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              project.nextVariant === "arkade"
                ? "w-[77%] sm:w-[40.6%] max-w-[616px] -right-[8%] sm:-right-[4%] -bottom-[4%] group-hover:scale-[1.03]"
                : project.nextVariant === "circles"
                  ? "w-[77%] sm:w-[42%] max-w-[616px] -right-[28%] sm:-right-[12%] -bottom-[21%] -rotate-[15deg] group-hover:-rotate-[12deg] group-hover:scale-[1.03]"
                  : "w-[63%] sm:w-[36.4%] max-w-[616px] -right-[14%] sm:-right-[6%] -bottom-[8%] -rotate-[15deg] group-hover:-rotate-[12deg] group-hover:scale-[1.03]"
            }`}
          />
        </a>
      </footer>

      {/* Circular Scroll Progress To-Top Button */}
      <button
        type="button"
        aria-label="Scroll to top"
        onClick={() => {
          gahanSound.play("to-top");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className={`hidden md:flex fixed right-6 z-20 w-[80px] h-[80px] rounded-full bg-white items-center justify-center cursor-pointer transition-transform duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] ${
          showTop
            ? "translate-y-0 pointer-events-auto hover:-translate-y-1"
            : "translate-y-[150px] pointer-events-none"
        }`}
        style={{
          bottom: `${24 + bottomReveal}px`,
          boxShadow: "0 4px 20px rgba(26, 27, 33, 0.08)",
        }}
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
            stroke={project.accentColor}
            strokeWidth="4"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={circumference * (1 - scrollRatio)}
          />
        </svg>
        <TopArrowIcon className="relative" />
      </button>

      {zoomedImg && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomedImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101012]/90 backdrop-blur-[12px]"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setZoomedImg(null)}
            className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {galleryImages.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous"
                onClick={(e) => {
                  e.stopPropagation();
                  const nextIdx =
                    (currentZoomIdx - 1 + galleryImages.length) % galleryImages.length;
                  const nextItem = galleryImages[nextIdx];
                  if (nextItem.type === "image") {
                    setZoomedImg({ src: nextItem.src, alt: nextItem.alt });
                  }
                }}
                className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={(e) => {
                  e.stopPropagation();
                  const nextIdx = (currentZoomIdx + 1) % galleryImages.length;
                  const nextItem = galleryImages[nextIdx];
                  if (nextItem.type === "image") {
                    setZoomedImg({ src: nextItem.src, alt: nextItem.alt });
                  }
                }}
                className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <img
            src={zoomedImg.src}
            alt={zoomedImg.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[92vw] max-h-[84vh] rounded-[12px] object-contain"
          />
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
