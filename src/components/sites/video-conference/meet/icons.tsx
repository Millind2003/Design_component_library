import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function HamburgerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function KeyboardIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path strokeLinecap="round" d="M6.5 9.5h1M10 9.5h1M13.5 9.5h1M17 9.5h.5M6.5 12.5h1M10 12.5h1M13.5 12.5h1M17 12.5h.5M8 15.5h8" />
    </svg>
  );
}

export function VideoPlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m16 10.2 5-2.7v9l-5-2.7" />
      <path strokeLinecap="round" d="M9.5 9.5v5M7 12h5" />
    </svg>
  );
}

export function MicSparkleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} {...props}>
      <rect x="7" y="4" width="5" height="9.5" rx="2.5" />
      <path strokeLinecap="round" d="M4.5 11.5a5 5 0 0 0 10 0M9.5 16.5v3.5M7 20h5" />
      <path fill="currentColor" stroke="none" d="m18.5 4.5.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} {...props}>
      <rect x="3.5" y="4.5" width="17" height="16" rx="2" />
      <path strokeLinecap="round" d="M8 2.5v3M16 2.5v3M3.5 9.5h17" />
      <rect x="7.5" y="12.5" width="3" height="3" rx="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5.5 4.5h2.7l1.1 3.7-1.7 1.7a13 13 0 0 0 6.5 6.5l1.7-1.7 3.7 1.1v2.7a1.5 1.5 0 0 1-1.6 1.5C10.1 19.3 4.7 13.9 4 6.1A1.5 1.5 0 0 1 5.5 4.5Z"
      />
    </svg>
  );
}

export function HelpCircleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" d="M9.6 9.3a2.4 2.4 0 0 1 4.6.8c0 1.4-2.2 1.8-2.2 3.3" />
      <circle cx="12" cy="16.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GearIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} {...props}>
      <circle cx="12" cy="12" r="3" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M5.9 5.9l1.4 1.4M16.7 16.7l1.4 1.4M18.1 5.9l-1.4 1.4M7.3 16.7l-1.4 1.4"
      />
    </svg>
  );
}

export function AppsGridIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      {[5, 11, 17].flatMap((y) =>
        [5, 11, 17].map((x) => <circle key={`${x}-${y}`} cx={x + 1} cy={y + 1} r="1.6" />)
      )}
    </svg>
  );
}

export function ChevronIcon({
  direction = "down",
  ...props
}: IconProps & { direction?: "up" | "down" | "left" | "right" }) {
  const rot =
    direction === "up"
      ? "rotate(180deg)"
      : direction === "left"
        ? "rotate(90deg)"
        : direction === "right"
          ? "rotate(-90deg)"
          : undefined;
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      style={rot ? { transform: rot } : undefined}
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m5.5 7.5 4.5 4.5 4.5-4.5" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <path strokeLinecap="round" d="m5 5 10 10M15 5 5 15" />
    </svg>
  );
}

export function LinkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.7} {...props}>
      <path strokeLinecap="round" d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2-2a3.5 3.5 0 0 0-5-5l-1 1" />
      <path strokeLinecap="round" d="M11.5 8.5a3.5 3.5 0 0 0-5 0l-2 2a3.5 3.5 0 0 0 5 5l1-1" />
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <rect x="7" y="7" width="9" height="10" rx="1.5" />
      <path strokeLinecap="round" d="M4.5 13V4.5A1.5 1.5 0 0 1 6 3h7" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.7} {...props}>
      <circle cx="8.75" cy="8.75" r="5.25" />
      <path strokeLinecap="round" d="m12.75 12.75 4 4" />
    </svg>
  );
}

export function DotsVerticalIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" {...props}>
      <circle cx="10" cy="4.5" r="1.4" />
      <circle cx="10" cy="10" r="1.4" />
      <circle cx="10" cy="15.5" r="1.4" />
    </svg>
  );
}

export function SpeakerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path strokeLinejoin="round" d="M4 8.25h3l4.25-3.5v10.5L7 11.75H4v-3.5Z" />
      <path strokeLinecap="round" d="M14 7.5a3.5 3.5 0 0 1 0 5M16 5.5a6.5 6.5 0 0 1 0 9" />
    </svg>
  );
}

export function MicIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <rect x="7.5" y="3" width="5" height="8.5" rx="2.5" />
      <path strokeLinecap="round" d="M4.5 10a5.5 5.5 0 0 0 11 0M10 15.5V18M7.5 18h5" />
    </svg>
  );
}

export function CameraIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <rect x="2.75" y="5.25" width="10.5" height="9.5" rx="1.75" />
      <path strokeLinejoin="round" d="m13.25 8.5 4-2.25v7.5l-4-2.25" />
    </svg>
  );
}

export function DocumentNotesIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path strokeLinejoin="round" d="M5 3.25h6.5l3.5 3.5v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4.25a1 1 0 0 1 1-1Z" />
      <path strokeLinecap="round" d="M7.25 10h5.5M7.25 13h3.5" />
    </svg>
  );
}

export function MicOffIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path strokeLinecap="round" d="M3 3l14 14" />
      <rect x="7.5" y="3" width="5" height="8.5" rx="2.5" />
      <path strokeLinecap="round" d="M4.5 10a5.5 5.5 0 0 0 8.9 4.3M10 15.5V18M7.5 18h5" />
    </svg>
  );
}

export function CameraOffIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path strokeLinecap="round" d="M3 3l14 14" />
      <rect x="2.75" y="5.25" width="10.5" height="9.5" rx="1.75" />
      <path strokeLinejoin="round" d="m13.25 8.5 4-2.25v7.5l-4-2.25" />
    </svg>
  );
}

export function PresentScreenIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <rect x="2.75" y="4" width="14.5" height="10.5" rx="1.75" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 11.5V7m0 0L7.75 9.25M10 7l2.25 2.25M6.5 17h7" />
    </svg>
  );
}

export function EmojiSmileIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <circle cx="7.5" cy="8.5" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="12.5" cy="8.5" r="0.8" fill="currentColor" stroke="none" />
      <path strokeLinecap="round" d="M7 12a3.4 3.4 0 0 0 6 0" />
    </svg>
  );
}

export function CaptionsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <rect x="2.75" y="4.5" width="14.5" height="11" rx="2" />
      <path strokeLinecap="round" d="M8.5 8.75a1.5 1.5 0 0 0-2.5 1.1c0 .9.6 1.65 1.5 1.65.4 0 .75-.15 1-.4M14 8.75a1.5 1.5 0 0 0-2.5 1.1c0 .9.6 1.65 1.5 1.65.4 0 .75-.15 1-.4" />
    </svg>
  );
}

export function HandRaiseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.5 10.5V5.25a1 1 0 0 1 2 0V9.5m0-5.25a1 1 0 0 1 2 0V9.5m0-4.5a1 1 0 0 1 2 0v5.5m0-3.75a1 1 0 0 1 2 0v5.25a4.5 4.5 0 0 1-9 0V9.5a1 1 0 0 1 2 0"
      />
    </svg>
  );
}

export function PhoneHangupIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.956.956 0 0 1-.29-.7c0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.1-.7-.28a11.27 11.27 0 0 0-2.67-1.85.996.996 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9Z" />
    </svg>
  );
}

export function InfoOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <path strokeLinecap="round" d="M10 9.25v4" />
      <circle cx="10" cy="6.75" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ChatBubbleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path strokeLinejoin="round" d="M3.5 4.75h13a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H7l-3.5 2.75V5.75a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

export function ToolsShapesIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path strokeLinejoin="round" d="M10 3.25 13.5 9h-7L10 3.25Z" />
      <circle cx="14" cy="13.5" r="2.75" />
      <rect x="3.5" y="11" width="5" height="5" rx="0.75" />
    </svg>
  );
}

export function HostLockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <rect x="4" y="8.5" width="12" height="8" rx="1.5" />
      <path strokeLinecap="round" d="M6.75 8.5V6.25a3.25 3.25 0 0 1 6.5 0V8.5" />
    </svg>
  );
}

export function GeminiSparkleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <defs>
        <linearGradient id="gmSparkle" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285f4" />
          <stop offset="50%" stopColor="#34a853" />
          <stop offset="100%" stopColor="#fbbc05" />
        </linearGradient>
      </defs>
      <path
        fill="url(#gmSparkle)"
        d="M12 2c.6 5.1 4.9 9.4 10 10-5.1.6-9.4 4.9-10 10-.6-5.1-4.9-9.4-10-10 5.1-.6 9.4-4.9 10-10Z"
      />
    </svg>
  );
}

export function GeminiPenNotesIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m11.5 4.5 4 4L7.25 16.75H3.25v-4L11.5 4.5Z" />
      <path fill="currentColor" stroke="none" d="m5 2.5.6 1.4L7 4.5l-1.4.6L5 6.5l-.6-1.4L3 4.5l1.4-.6L5 2.5Z" />
    </svg>
  );
}

export function PeopleGroupIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <circle cx="8" cy="7" r="2.5" />
      <path strokeLinecap="round" d="M3.5 16c0-2.2 2-3.75 4.5-3.75s4.5 1.55 4.5 3.75" />
      <path strokeLinecap="round" d="M13.5 10.5v4M11.5 12.5h4" />
    </svg>
  );
}

export function SendArrowIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.7} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m3 3.75 14 6.25-14 6.25 2.5-6.25L3 3.75Zm2.5 6.25H11" />
    </svg>
  );
}

