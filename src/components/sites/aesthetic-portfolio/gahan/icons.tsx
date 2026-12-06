import React from "react";

export function LogomarkIcon({
  size = 24,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <path
        d="M12 1.8V7.2M12 16.8V22.2M1.8 12H7.2M16.8 12H22.2M4.78 4.78L8.6 8.6M15.4 15.4L19.22 19.22M19.22 4.78L15.4 8.6M8.6 15.4L4.78 19.22"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BackArrowIcon({ className }: { className?: string }) {
  return (
    <img
      src="/sites/gahan/ui/back-arrow.svg"
      alt=""
      width={40}
      height={40}
      className={className}
      draggable={false}
    />
  );
}

export function TopArrowIcon({ className }: { className?: string }) {
  return (
    <img
      src="/sites/gahan/ui/top-arrow.svg"
      alt=""
      width={36}
      height={36}
      className={className}
      draggable={false}
    />
  );
}

export function SpeakerIcon({ on }: { on: boolean }) {
  return (
    <svg
      className="shrink-0 overflow-visible"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11 4.2L6.6 7.8H3.5C2.95 7.8 2.5 8.25 2.5 8.8V11.2C2.5 11.75 2.95 12.2 3.5 12.2H6.6L11 15.8V4.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {on ? (
        <g>
          <path
            d="M13.8 7.5C14.7 8.4 15.1 9.2 15.1 10C15.1 10.8 14.7 11.6 13.8 12.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M16 5.4C17.4 6.8 18.1 8.3 18.1 10C18.1 11.7 17.4 13.2 16 14.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <path
          d="M14 8.2L17.6 11.8M17.6 8.2L14 11.8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function LockIcon({ className }: { className?: string }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="10.5" width="14" height="9.5" rx="2.6" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </svg>
  );
}
