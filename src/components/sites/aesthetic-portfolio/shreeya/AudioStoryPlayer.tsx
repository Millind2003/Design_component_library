"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

interface AudioStoryPlayerProps {
  src?: string;
}

const BAR_HEIGHTS = [
  14, 24, 18, 32, 22, 38, 28, 16, 30, 42, 20, 34, 26, 40, 18, 28, 36, 22, 42, 30,
  18, 34, 24, 38, 16, 28, 36, 22, 32, 40, 20, 30, 24, 34, 16, 26, 20, 14,
];

export function AudioStoryPlayer({ src }: AudioStoryPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setProgress(audio.currentTime / audio.duration);
      }
    };
    const onEnded = () => {
      setPlaying(false);
      setProgress(0);
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnded);
    };
  }, [src]);

  if (!src) return null;

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      void audio.play().catch(() => {});
      setPlaying(true);
    }
  };

  return (
    <div className="flex flex-col items-start md:items-end gap-2.5">
      <p className="text-[13px] font-medium text-[#FAFAFA]/65">
        Don&apos;t wanna read? Listen my story!!
      </p>
      <div className="flex items-center gap-3.5">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause story audio" : "Play story audio"}
          className="w-10 h-10 rounded-full bg-white text-[#161616] flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-transform shrink-0"
        >
          {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>

        <div
          role="slider"
          aria-label="Audio progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          tabIndex={0}
          onClick={(e) => {
            const audio = audioRef.current;
            if (!audio || !audio.duration) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            audio.currentTime = frac * audio.duration;
            setProgress(frac);
          }}
          className="flex items-center gap-[3px] h-10 cursor-pointer"
        >
          {BAR_HEIGHTS.map((h, i) => {
            const barPos = i / BAR_HEIGHTS.length;
            const active = barPos <= progress && progress > 0;
            return (
              <span
                key={i}
                className={`w-[2.5px] rounded-full transition-colors duration-150 ${
                  active ? "bg-[#2DD4BF]" : "bg-[#FAFAFA]/35"
                }`}
                style={{ height: `${Math.round(h * 0.72)}px` }}
              />
            );
          })}
        </div>
      </div>
      <audio ref={audioRef} src={src} preload="metadata" />
    </div>
  );
}
