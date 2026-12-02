import React from "react";

export function ZoomBrandLockup({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-2 select-none shrink-0">
      <img
        src="/sites/zoom/zoom-logo.svg"
        alt="Zoom"
        className="h-[18px] w-auto"
        draggable={false}
      />
      <span
        className={`h-4 w-px ${dark ? "bg-white/20" : "bg-[#dfe3e8]"}`}
      />
      <span
        className={`text-[15px] font-medium tracking-tight ${
          dark ? "text-white" : "text-[#555b62]"
        }`}
      >
        Workplace
      </span>
    </div>
  );
}

export function ZoomUserAvatar({
  size = "sm",
  showStatusDot = false,
}: {
  size?: "xs" | "sm" | "md" | "lg";
  showStatusDot?: boolean;
}) {
  const sizes = {
    xs: "w-6 h-6 text-[10px]",
    sm: "w-7 h-7 text-[11px]",
    md: "w-9 h-9 text-[13px]",
    lg: "w-16 h-16 text-[20px]",
  };

  return (
    <div className={`relative shrink-0 inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#2d8cff] to-[#084085] text-white font-semibold ${sizes[size]}`}>
      <span>MS</span>
      {showStatusDot && (
        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#247f40] border-2 border-white" />
      )}
    </div>
  );
}

export function ZoomCalendarBeachUmbrellaSVG({
  className = "w-20 h-20",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="48" cy="74" rx="26" ry="5.5" fill="#E6EAF0" />
      <path
        d="M50 32L44 73"
        stroke="#9BA4B5"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M22 44C26 29 42 23 56 26C69 29 77 41 75 54L22 44Z"
        fill="#DCE2EC"
      />
      <path
        d="M36 46.8C40 31.5 48 25 56 26C52 34 49 42 48 49L36 46.8Z"
        fill="#BCC5D6"
      />
      <path
        d="M54 21L53 26"
        stroke="#9BA4B5"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ZoomAiSparkleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="zm-ai-spark" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#97D2EC" />
          <stop offset="40%" stopColor="#4E89FF" />
          <stop offset="75%" stopColor="#7B77F2" />
          <stop offset="100%" stopColor="#A864E4" />
        </linearGradient>
      </defs>
      <path
        d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
        fill="url(#zm-ai-spark)"
      />
    </svg>
  );
}
