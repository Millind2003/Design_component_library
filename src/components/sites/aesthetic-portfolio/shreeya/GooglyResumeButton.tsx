"use client";

import React, { useEffect, useRef, useState } from "react";
import { RESUME_DOWNLOAD_URL } from "./data";

export function GooglyResumeButton() {
  const btnRef = useRef<HTMLAnchorElement | null>(null);
  const leftPupilRef = useRef<HTMLSpanElement | null>(null);
  const rightPupilRef = useRef<HTMLSpanElement | null>(null);
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 180);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let targetDx = 2.5;
    let targetDy = -1.0;
    let curDx = 2.5;
    let curDy = -1.0;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      const btn = btnRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width - 34;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const dist = Math.min(4.2, Math.hypot(e.clientX - cx, e.clientY - cy) * 0.04);
      targetDx = Math.cos(angle) * dist;
      targetDy = Math.sin(angle) * dist;
    };

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      curDx += (targetDx - curDx) * 0.18;
      curDy += (targetDy - curDy) * 0.18;
      const tr = `translate3d(${curDx.toFixed(2)}px, ${curDy.toFixed(2)}px, 0)`;
      if (leftPupilRef.current) leftPupilRef.current.style.transform = tr;
      if (rightPupilRef.current) rightPupilRef.current.style.transform = tr;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <a
      ref={btnRef}
      href={RESUME_DOWNLOAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="sd-manrope inline-flex items-center justify-between h-[52px] min-w-[236px] pl-5 pr-1.5 gap-5 rounded-[30px] bg-[#1A1A1A] text-[#FDFDF5] text-[16px] font-bold leading-[1.4] tracking-[-0.02em] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
      style={{
        boxShadow:
          "0.4px 0.4px 0.56px -0.31px rgba(0, 0, 0, 0.07), 1.2px 1.2px 1.7px -0.63px rgba(0, 0, 0, 0.08), 3.19px 3.19px 4.51px -0.94px rgba(0, 0, 0, 0.10), 10px 10px 14.14px -1.25px rgba(0, 0, 0, 0.19)",
      }}
    >
      <span>Download Resume</span>
      <span className="inline-flex items-center gap-[3px] pr-1" aria-hidden="true">
        <span
          className="relative inline-flex items-center justify-center w-[22px] h-[22px] rounded-full bg-white overflow-hidden transition-transform duration-150"
          style={{ transform: blink ? "scaleY(0.22)" : "scaleY(1)" }}
        >
          <span
            ref={leftPupilRef}
            className="w-[10px] h-[10px] rounded-full bg-[#1A1A1A]"
          />
        </span>
        <span
          className="relative inline-flex items-center justify-center w-[22px] h-[22px] rounded-full bg-white overflow-hidden transition-transform duration-150"
          style={{ transform: blink ? "scaleY(0.22)" : "scaleY(1)" }}
        >
          <span
            ref={rightPupilRef}
            className="w-[10px] h-[10px] rounded-full bg-[#1A1A1A]"
          />
        </span>
      </span>
    </a>
  );
}
