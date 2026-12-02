"use client";

import { useEffect, useState } from "react";
import type { MeetSuiteData } from "./types";

interface PostCallViewProps {
  data: MeetSuiteData["postCall"];
  shieldIconSrc: string;
  onRejoin: () => void;
  onReturnHome: () => void;
  onNotice: (msg: string) => void;
}

export function PostCallView({
  data,
  shieldIconSrc,
  onRejoin,
  onReturnHome,
  onNotice,
}: PostCallViewProps) {
  const [seconds, setSeconds] = useState(58);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((s) => (s > 1 ? s - 1 : 58));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="gm-root flex min-h-screen w-full flex-col bg-white px-6 py-5 text-[#1f1f1f]">
      {/* Top-Left Countdown */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0b57d0] text-xs font-medium text-[#1f1f1f]">
          {seconds}
        </div>
        <span className="text-sm text-[#444746]">Returning to home screen</span>
      </div>

      {/* Centered Post-Call Card */}
      <div className="mx-auto flex flex-1 flex-col items-center justify-center pb-16 text-center">
        <h1 className="text-4xl font-normal leading-[44px] text-[#3c4043]">
          {data.title}
        </h1>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onRejoin}
            className="h-10 rounded-[20px] border border-[#747775] px-6 text-sm font-medium text-[#0b57d0] transition-colors hover:bg-[#0b57d00a]"
          >
            {data.rejoinLabel}
          </button>
          <button
            type="button"
            onClick={onReturnHome}
            className="h-10 rounded-[20px] bg-[#0b57d0] px-6 text-sm font-medium text-white transition-all hover:brightness-95"
          >
            {data.returnLabel}
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNotice("Feedback form")}
          className="mt-4 text-sm font-medium text-[#0b57d0] hover:underline"
        >
          {data.feedbackLabel}
        </button>

        <div className="mt-10 flex w-full max-w-[392px] items-start gap-4 rounded-lg border border-[#dadce0] p-4 text-left">
          <img src={shieldIconSrc} alt="" className="h-10 w-10 shrink-0" />
          <div>
            <p className="text-sm font-medium text-[#3c4043]">
              {data.safetyTitle}
            </p>
            <p className="mt-1 text-xs leading-4 text-[#5f6368]">
              {data.safetyBody}
            </p>
            <div className="mt-2 flex justify-end">
              <button
                type="button"
                onClick={() => onNotice("Meet safety & security details")}
                className="text-xs font-medium text-[#0b57d0] hover:underline"
              >
                Learn more
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
