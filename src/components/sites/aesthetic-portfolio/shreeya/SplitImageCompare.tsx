"use client";

import React, { useRef, useState } from "react";

interface SplitImageCompareProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function SplitImageCompare({
  beforeSrc,
  afterSrc,
  beforeLabel = "Before",
  afterLabel = "After",
}: SplitImageCompareProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(50);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(4, Math.min(96, raw)));
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      aria-label="Before and after comparison"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
      tabIndex={0}
      onPointerDown={(e) => {
        draggingRef.current = true;
        updateFromClientX(e.clientX);
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (draggingRef.current) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          setPercent((p) => Math.max(4, p - 4));
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          setPercent((p) => Math.min(96, p + 4));
        }
      }}
      className="relative w-full aspect-[16/10] rounded-[16px] overflow-hidden bg-[#1F1F1F] select-none cursor-ew-resize touch-none border border-white/10"
    >
      <img
        src={afterSrc}
        alt={afterLabel}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <img
        src={beforeSrc}
        alt={beforeLabel}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ clipPath: `inset(0 ${(100 - percent).toFixed(2)}% 0 0)` }}
      />

      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/65 text-white text-[11px] font-medium backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/65 text-white text-[11px] font-medium backdrop-blur-sm">
        {afterLabel}
      </span>

      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)] pointer-events-none"
        style={{ left: `${percent}%`, transform: "translateX(-50%)" }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2 py-3 rounded-full bg-white text-[#161616] shadow-lg flex flex-col items-center gap-[3px]">
          <span className="w-1 h-1 rounded-full bg-[#161616]" />
          <span className="w-1 h-1 rounded-full bg-[#161616]" />
          <span className="w-1 h-1 rounded-full bg-[#161616]" />
        </div>
      </div>
    </div>
  );
}
