"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { gahanSound } from "./sound";
import type { CarouselEffectId, EffectTabLabel } from "./types";

interface TabOption {
  label: EffectTabLabel;
  id: CarouselEffectId;
}

interface SegmentedControlProps {
  options: TabOption[];
  value: CarouselEffectId;
  onChange: (effect: CarouselEffectId) => void;
  className?: string;
}

interface SpringState {
  v: number;
  t: number;
  vel: number;
  k: number;
  c: number;
  active: boolean;
}

function springConstants(preset: "snap" | "morph" | "pop"): { k: number; c: number } {
  const presets = {
    pop: [0.5, 0.5],
    morph: [0.4, 0.36],
    snap: [0.38, 0.25],
  } as const;
  const [period, bounce] = presets[preset];
  const k = (2 * Math.PI) / period;
  const c = (4 * Math.PI * (1 - bounce)) / period;
  return { k: k * k, c };
}

function makeSpring(initial = 0): SpringState {
  const { k, c } = springConstants("morph");
  return { v: initial, t: initial, vel: 0, k, c, active: false };
}

export function SegmentedControl({
  options,
  value,
  onChange,
  className = "",
}: SegmentedControlProps) {
  const trayRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const metricsRef = useRef<{ xs: number[]; ws: number[] }>({ xs: [], ws: [] });
  const springsRef = useRef<{ L: SpringState; R: SpringState }>({
    L: makeSpring(0),
    R: makeSpring(0),
  });
  const curIdxRef = useRef(0);
  const rafRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.id === value)
  );

  const applyPill = () => {
    const pill = pillRef.current;
    if (!pill) return;
    const { L, R } = springsRef.current;
    const width = Math.max(0, R.v - L.v);
    pill.style.transform = `translate3d(${L.v.toFixed(2)}px, 4.5px, 0)`;
    pill.style.width = `${width.toFixed(2)}px`;
  };

  const measureTabs = useCallback(() => {
    const xs: number[] = [];
    const ws: number[] = [];
    for (const btn of btnRefs.current) {
      if (!btn) continue;
      xs.push(btn.offsetLeft);
      ws.push(btn.offsetWidth);
    }
    if (xs.length === options.length) {
      metricsRef.current = { xs, ws };
      return true;
    }
    return false;
  }, [options.length]);

  const startLoop = useCallback(() => {
    if (rafRef.current) return;
    let last = performance.now();

    const tick = (now: number) => {
      rafRef.current = 0;
      const dt = Math.min(Math.max(0, (now - last) / 1000), 1 / 30);
      last = now;
      const { L, R } = springsRef.current;
      let anyActive = false;

      for (const s of [L, R]) {
        if (!s.active) continue;
        let rem = dt;
        while (rem > 1e-6) {
          const step = Math.min(1 / 600, rem);
          const acc = -s.k * (s.v - s.t) - s.c * s.vel;
          s.vel += acc * step;
          s.v += s.vel * step;
          rem -= step;
        }
        if (Math.abs(s.v - s.t) < 0.05 && Math.abs(s.vel) < 0.6) {
          s.v = s.t;
          s.vel = 0;
          s.active = false;
        } else {
          anyActive = true;
        }
      }

      applyPill();
      if (anyActive) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, []);

  useLayoutEffect(() => {
    if (!measureTabs()) return;
    const { xs, ws } = metricsRef.current;
    const x = xs[selectedIndex] ?? 4.5;
    const w = ws[selectedIndex] ?? 80;
    springsRef.current.L.v = x;
    springsRef.current.L.t = x;
    springsRef.current.R.v = x + w;
    springsRef.current.R.t = x + w;
    curIdxRef.current = selectedIndex;
    applyPill();
  }, [measureTabs, selectedIndex]);

  useEffect(() => {
    if (!measureTabs()) return;
    if (selectedIndex === curIdxRef.current) return;

    const dir = selectedIndex > curIdxRef.current ? 1 : -1;
    curIdxRef.current = selectedIndex;
    const { xs, ws } = metricsRef.current;
    const targetL = xs[selectedIndex] ?? 4.5;
    const targetR = targetL + (ws[selectedIndex] ?? 80);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const snap = springConstants("snap");
    const morph = springConstants("morph");
    const { L, R } = springsRef.current;

    if (dir > 0) {
      R.t = targetR;
      R.k = snap.k;
      R.c = snap.c;
      R.active = true;
      startLoop();

      timerRef.current = window.setTimeout(() => {
        L.t = targetL;
        L.k = morph.k;
        L.c = morph.c;
        L.active = true;
        startLoop();
      }, 55);
    } else {
      L.t = targetL;
      L.k = snap.k;
      L.c = snap.c;
      L.active = true;
      startLoop();

      timerRef.current = window.setTimeout(() => {
        R.t = targetR;
        R.k = morph.k;
        R.c = morph.c;
        R.active = true;
        startLoop();
      }, 55);
    }
  }, [measureTabs, selectedIndex, startLoop]);

  useEffect(() => {
    const onResize = () => {
      if (!measureTabs()) return;
      const { xs, ws } = metricsRef.current;
      const x = xs[curIdxRef.current] ?? 4.5;
      const w = ws[curIdxRef.current] ?? 80;
      springsRef.current.L.v = x;
      springsRef.current.L.t = x;
      springsRef.current.L.vel = 0;
      springsRef.current.L.active = false;
      springsRef.current.R.v = x + w;
      springsRef.current.R.t = x + w;
      springsRef.current.R.vel = 0;
      springsRef.current.R.active = false;
      applyPill();
    };

    window.addEventListener("resize", onResize);
    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(onResize);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [measureTabs]);

  return (
    <div
      ref={trayRef}
      role="tablist"
      aria-label="Carousel transition effect"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const next =
            (selectedIndex + (e.key === "ArrowRight" ? 1 : -1) + options.length) %
            options.length;
          gahanSound.play("tab-select");
          onChange(options[next].id);
          btnRefs.current[next]?.focus();
        }
      }}
      className={`relative inline-flex items-center p-[4.5px] rounded-full bg-white select-none ${className}`}
      style={{
        boxShadow:
          "0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 4px 20px rgba(26, 27, 33, 0.08)",
      }}
    >
      <div
        ref={pillRef}
        aria-hidden="true"
        className="absolute left-0 top-0 h-[36px] rounded-full bg-[#282B32] pointer-events-none"
        style={{ willChange: "transform, width" }}
      />
      {options.map((opt, idx) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onMouseEnter={() => {
              if (!active) gahanSound.play("tab-hover");
            }}
            onClick={() => {
              if (!active) {
                gahanSound.play("tab-select");
                onChange(opt.id);
              }
            }}
            className="relative z-10 h-[36px] px-[20px] rounded-full bg-transparent border-0 cursor-pointer inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#EC4F10] focus-visible:outline-offset-2"
          >
            <span
              className={`text-[14px] leading-[1.2] tracking-[-0.02em] transition-colors duration-250 ${
                active
                  ? "text-white font-medium"
                  : "text-[#82849A] font-normal hover:text-[#282B32]"
              }`}
            >
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
