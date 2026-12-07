"use client";

import React, { useEffect, useState } from "react";

interface ImageCyclerProps {
  images: string[];
  delaySec?: number;
  intervalMs?: number;
  className?: string;
}

export function ImageCycler({
  images,
  delaySec = 0.55,
  intervalMs = 2000,
  className = "",
}: ImageCyclerProps) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const id = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % images.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [images.length, intervalMs]);

  return (
    <span
      className={`sd-media-enter relative inline-block align-middle overflow-hidden rounded-[6px] sm:rounded-[8px] mx-1.5 sm:mx-2.5 shadow-sm bg-[#e8e8dc] ${className}`}
      style={{ "--sd-delay": `${delaySec}s` } as React.CSSProperties}
    >
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
          draggable={false}
        />
      ))}
    </span>
  );
}
