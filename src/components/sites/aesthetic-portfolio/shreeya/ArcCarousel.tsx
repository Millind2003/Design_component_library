"use client";

import React, { useEffect, useRef, useState } from "react";

interface ArcCarouselProps {
  images: string[];
}

export function ArcCarousel({ images }: ArcCarouselProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [dragging, setDragging] = useState(false);

  const rotationRef = useRef(0);
  const velRef = useRef(0);
  const isDragRef = useRef(false);
  const prevXRef = useRef(0);

  const count = images.length;
  const radius = 1200;
  const spacingDeg = 13.5;

  const updateTransforms = () => {
    const baseRot = rotationRef.current;
    const totalArc = count * spacingDeg;

    for (let i = 0; i < count; i++) {
      const card = cardRefs.current[i];
      if (!card) continue;

      let deg = (i * spacingDeg + baseRot) % totalArc;
      if (deg > totalArc / 2) deg -= totalArc;
      if (deg < -totalArc / 2) deg += totalArc;

      const absDeg = Math.abs(deg);
      const visible = absDeg < 48;
      card.style.opacity = visible ? String(Math.max(0, 1 - absDeg / 50)) : "0";
      card.style.pointerEvents = visible ? "auto" : "none";
      card.style.transform = `translate3d(-50%, 0, 0) rotate(${deg.toFixed(2)}deg)`;
      card.style.zIndex = String(Math.round(100 - absDeg));
    }
  };

  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      if (!isDragRef.current) {
        if (Math.abs(velRef.current) > 0.02) {
          rotationRef.current += velRef.current * dt * 60;
          velRef.current *= Math.pow(0.92, dt * 60);
        } else {
          // Subtle ambient auto-drift when idle
          rotationRef.current -= dt * 2.1;
        }
      }
      updateTransforms();
    };

    updateTransforms();
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragRef.current = true;
    setDragging(true);
    prevXRef.current = e.clientX;
    velRef.current = 0;
    containerRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragRef.current) return;
    const dx = e.clientX - prevXRef.current;
    prevXRef.current = e.clientX;
    const deltaDeg = dx * 0.085;
    rotationRef.current += deltaDeg;
    velRef.current = deltaDeg;
    updateTransforms();
  };

  const handlePointerUp = () => {
    isDragRef.current = false;
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      velRef.current = 0.9;
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      velRef.current = -0.9;
    }
  };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      aria-label="Personal life photography arc — drag or use left and right arrows"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative w-full h-[360px] sm:h-[440px] md:h-[500px] overflow-hidden outline-none select-none touch-pan-y"
      style={{
        perspective: "1000px",
        cursor: dragging ? "grabbing" : "grab",
      }}
    >
      {images.map((src, i) => (
        <div
          key={src}
          ref={(el) => {
            cardRefs.current[i] = el;
          }}
          className="absolute left-1/2 top-[36px] sm:top-[48px] w-[148px] sm:w-[192px] h-[206px] sm:h-[268px] rounded-[18px] sm:rounded-[22px] overflow-hidden shadow-md bg-[#e8e8dc]"
          style={{
            transformOrigin: `50% ${radius}px`,
            willChange: "transform, opacity",
          }}
        >
          <img
            src={src}
            alt={`Personal moment ${i + 1}`}
            loading={i < 6 ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover pointer-events-none select-none"
          />
        </div>
      ))}
    </div>
  );
}
