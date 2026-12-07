"use client";

import React, { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let velX = 0;
    let velY = 0;
    let hovering = false;
    let rafId = 0;
    let lastTime = performance.now();

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      const el = document.elementFromPoint(e.clientX, e.clientY);
      hovering = Boolean(el?.closest("a, button, [role='button'], input, [data-sd-interactive]"));
    };

    const onLeave = () => setVisible(false);

    const step = (now: number) => {
      rafId = window.requestAnimationFrame(step);
      const dt = Math.min(0.04, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const k = 420;
      const c = 38;
      const ax = -k * (currentX - targetX) - c * velX;
      const ay = -k * (currentY - targetY) - c * velY;
      velX += ax * dt;
      velY += ay * dt;
      currentX += velX * dt;
      currentY += velY * dt;

      const dot = dotRef.current;
      if (dot) {
        const s = hovering ? 1.35 : 1;
        dot.style.transform = `translate3d(${(currentX - 10).toFixed(1)}px, ${(
          currentY - 10
        ).toFixed(1)}px, 0) scale(${s})`;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block w-[18px] h-[18px] rounded-full bg-[#0A0A0A] transition-opacity duration-200"
      style={{ willChange: "transform" }}
    />
  );
}
