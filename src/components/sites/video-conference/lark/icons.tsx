import React from "react";

export function LarkLogoIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <img
      src="/sites/lark/lark-logo.svg"
      alt="Lark"
      className={className}
      draggable={false}
    />
  );
}

export function LarkAvatarCircle({
  size = "md",
  className = "",
}: {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const sizeMap = {
    xs: "w-5 h-5",
    sm: "w-7 h-7",
    md: "w-8 h-8",
    lg: "w-14 h-14",
    xl: "w-28 h-28",
  };

  return (
    <div
      className={`rounded-full overflow-hidden shrink-0 flex items-center justify-center ${sizeMap[size]} ${className}`}
      aria-label="Millind Sinha avatar"
    >
      <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="lk-avatar-grad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6546ee" />
            <stop offset="55%" stopColor="#8f63e6" />
            <stop offset="100%" stopColor="#dd94e8" />
          </linearGradient>
          <linearGradient id="lk-avatar-silhouette" x1="60" y1="30" x2="60" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(255,255,255,0.34)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.58)" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="60" fill="url(#lk-avatar-grad)" />
        <ellipse cx="60" cy="48" rx="18" ry="21" fill="url(#lk-avatar-silhouette)" />
        <path
          d="M24 106C25.5 85 40 73 60 73C80 73 94.5 85 96 106C86.5 114.5 73.8 120 60 120C46.2 120 33.5 114.5 24 106Z"
          fill="url(#lk-avatar-silhouette)"
        />
      </svg>
    </div>
  );
}

export function LarkSparkleBrandSVG({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="52" fill="rgba(76, 136, 255, 0.08)" />
      <path
        d="M35 55C35 45.6 42.6 38 52 38H74C83.4 38 91 45.6 91 55C91 64.4 83.4 72 74 72H56L42 82V69.2C37.7 66.1 35 60.9 35 55Z"
        fill="#292929"
        stroke="#434343"
        strokeWidth="2"
      />
      <circle cx="52" cy="55" r="3.5" fill="#4c88ff" />
      <circle cx="63" cy="55" r="3.5" fill="#4c88ff" opacity="0.7" />
      <circle cx="74" cy="55" r="3.5" fill="#4c88ff" opacity="0.45" />
      <path
        d="M89 24L91.2 29.8L97 32L91.2 34.2L89 40L86.8 34.2L81 32L86.8 29.8L89 24Z"
        fill="#3370eb"
      />
    </svg>
  );
}

export function LarkSignalBarsIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 14" fill="none" className={className} aria-hidden="true">
      <rect x="1" y="9" width="2.2" height="4" rx="0.8" fill="#51ba43" />
      <rect x="4.8" y="6.5" width="2.2" height="6.5" rx="0.8" fill="#51ba43" />
      <rect x="8.6" y="4" width="2.2" height="9" rx="0.8" fill="#51ba43" />
      <rect x="12.4" y="1.5" width="2.2" height="11.5" rx="0.8" fill="#51ba43" />
    </svg>
  );
}
