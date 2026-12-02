import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function MessagingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 3.25c4.004 0 7.25 2.845 7.25 6.355 0 3.51-3.246 6.355-7.25 6.355-1.11 0-2.162-.22-3.103-.61L3.25 16.75l1.106-3.097A5.95 5.95 0 0 1 2.75 9.605C2.75 6.095 5.996 3.25 10 3.25Z"
      />
    </svg>
  );
}

export function MeetingsIcon({ active, ...props }: IconProps & { active?: boolean }) {
  return active ? (
    <svg viewBox="0 0 20 20" fill="currentColor" {...props}>
      <path d="M6 2.75a.75.75 0 0 1 .75.75V4h6.5v-.5a.75.75 0 0 1 1.5 0V4h.5A2.25 2.25 0 0 1 17.5 6.25v8.5A2.25 2.25 0 0 1 15.25 17H4.75A2.25 2.25 0 0 1 2.5 14.75v-8.5A2.25 2.25 0 0 1 4.75 4h.5v-.5A.75.75 0 0 1 6 2.75Zm-1.75 5v7c0 .414.336.75.75.75h10a.75.75 0 0 0 .75-.75v-7H4.25Zm2.5 2a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm3.25 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm3.25 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5ZM6.75 12.75a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm3.25 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.45} {...props}>
      <rect x="2.75" y="4" width="14.5" height="12.75" rx="2" />
      <path strokeLinecap="round" d="M6 2.5v2.25M14 2.5v2.25M2.75 7.5h14.5" />
      <circle cx="6.75" cy="10.5" r="0.65" fill="currentColor" stroke="none" />
      <circle cx="10" cy="10.5" r="0.65" fill="currentColor" stroke="none" />
      <circle cx="13.25" cy="10.5" r="0.65" fill="currentColor" stroke="none" />
      <circle cx="6.75" cy="13.5" r="0.65" fill="currentColor" stroke="none" />
      <circle cx="10" cy="13.5" r="0.65" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function CallsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.45} {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 3.25h2.3c.45 0 .84.31.94.75l.55 2.4a.95.95 0 0 1-.27.91l-1.15 1.15a10.6 10.6 0 0 0 4.67 4.67l1.15-1.15a.95.95 0 0 1 .91-.27l2.4.55c.44.1.75.49.75.94v2.3a1.25 1.25 0 0 1-1.36 1.24C8.4 16.16 3.84 11.6 3.26 4.61A1.25 1.25 0 0 1 4.5 3.25Z"
      />
    </svg>
  );
}

export function WhiteboardsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.45} {...props}>
      <rect x="2.75" y="4.25" width="14.5" height="11.5" rx="1.75" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m12.8 7.5-4.3 4.3-1.45.35.35-1.45 4.3-4.3a.8.8 0 0 1 1.1 1.1Z" />
    </svg>
  );
}

export function TeamsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.45} {...props}>
      <circle cx="8" cy="7" r="2.35" />
      <path strokeLinecap="round" d="M3.5 15.25c0-2.1 2-3.5 4.5-3.5s4.5 1.4 4.5 3.5" />
      <circle cx="13.5" cy="7.75" r="1.75" />
      <path strokeLinecap="round" d="M13.5 11.75c1.7 0 3 .95 3 2.75" />
    </svg>
  );
}

export function DownloadCircleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.45} {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6.5v5.75m0 0-2.25-2.25M10 12.25l2.25-2.25" />
    </svg>
  );
}

export function UpgradeRocketIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.45} {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.75 3.5c2.25-.4 4.1-.25 4.75.4.65.65.8 2.5.4 4.75-.45 2.4-2.1 4.45-4.4 5.95l-2.35-.75-3.95-3.95-.75-2.35c1.5-2.3 3.55-3.95 5.95-4.4Z"
      />
      <circle cx="12.25" cy="7.75" r="1" fill="currentColor" stroke="none" />
      <path strokeLinecap="round" d="M5.5 14.5 3.75 16.25M7.25 16.25l-1-1" />
    </svg>
  );
}

export function InvitePeopleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.45} {...props}>
      <circle cx="8" cy="7" r="2.35" />
      <path strokeLinecap="round" d="M3.5 15.25c0-2.1 2-3.5 4.5-3.5s4.5 1.4 4.5 3.5" />
      <path strokeLinecap="round" d="M15.25 8.5v4M13.25 10.5h4" />
    </svg>
  );
}

export function SettingsGearIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.45} {...props}>
      <circle cx="10" cy="10" r="2.6" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 3v1.6m0 10.8V17m7-7h-1.6M4.6 10H3m11.95-4.95-1.13 1.13M6.18 13.82l-1.13 1.13m9.9 0-1.13-1.13M6.18 6.18 5.05 5.05"
      />
    </svg>
  );
}

export function HelpCircleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.45} {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <path strokeLinecap="round" d="M8.1 7.8a1.95 1.95 0 0 1 3.7.7c0 1.2-1.8 1.5-1.8 2.8" />
      <circle cx="10" cy="14" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <circle cx="8.75" cy="8.75" r="5.25" />
      <path strokeLinecap="round" d="m12.75 12.75 4 4" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path strokeLinecap="round" d="M10 4.5v11M4.5 10h11" />
    </svg>
  );
}

export function CiscoAiMarkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <defs>
        <linearGradient id="wxAiGrad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1869ff" />
          <stop offset="52%" stopColor="#22c7d6" />
          <stop offset="100%" stopColor="#68debd" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="8" stroke="url(#wxAiGrad)" strokeWidth="2.8" strokeDasharray="36 14" strokeLinecap="round" />
      <circle cx="12" cy="12" r="5.2" stroke="#1170cf" strokeWidth="1.6" strokeOpacity="0.65" />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.35} {...props}>
      <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
      <path strokeLinecap="round" d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.35} {...props}>
      <rect x="5.5" y="5.5" width="7.5" height="8" rx="1.25" />
      <path strokeLinecap="round" d="M3.5 10.5V3.75c0-.69.56-1.25 1.25-1.25H10" />
    </svg>
  );
}

export function VideoCameraIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} {...props}>
      <rect x="3" y="6.5" width="12.5" height="11" rx="2.2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m15.5 10.25 4.7-2.7a.75.75 0 0 1 1.13.65v7.6a.75.75 0 0 1-1.13.65l-4.7-2.7" />
    </svg>
  );
}

export function JoinDoorIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 4.5h6.75a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H10.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h9.5m0 0-3-3m3 3-3 3" />
    </svg>
  );
}

export function CalendarPlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} {...props}>
      <rect x="3.75" y="5" width="16.5" height="15" rx="2.25" />
      <path strokeLinecap="round" d="M8 3v3M16 3v3M3.75 9.25h16.5M12 12.25v4.5M9.75 14.5h4.5" />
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
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      style={rot ? { transform: rot } : undefined}
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m4 6 4 4 4-4" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path strokeLinecap="round" d="m4 4 8 8M12 4l-8 8" />
    </svg>
  );
}

export function StarIcon({ filled, ...props }: IconProps & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill={filled ? "#f2990a" : "none"}
      stroke={filled ? "#f2990a" : "currentColor"}
      strokeWidth={1.4}
      {...props}
    >
      <path
        strokeLinejoin="round"
        d="m8 2 1.82 3.7 4.08.6-2.95 2.87.7 4.06L8 11.3l-3.65 1.93.7-4.06L2.1 6.3l4.08-.6L8 2Z"
      />
    </svg>
  );
}

export function FilterLinesIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.45} {...props}>
      <path strokeLinecap="round" d="M2.5 4.5h11M4.5 8h7M6.5 11.5h3" />
    </svg>
  );
}

export function SendIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m3 3.5 12 5.5-12 5.5 2.2-5.5L3 3.5Zm2.2 5.5H10"
      />
    </svg>
  );
}

export function LightbulbIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.35} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.25 11.25h3.5M6.75 13.25h2.5M8 2.25a4 4 0 0 0-2.3 7.27c.4.3.7.73.8 1.23h3c.1-.5.4-.93.8-1.23A4 4 0 0 0 8 2.25Z" />
    </svg>
  );
}

export function InfoCircleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} {...props}>
      <circle cx="8" cy="8" r="6" />
      <path strokeLinecap="round" d="M8 7.5v3.25" />
      <circle cx="8" cy="5.25" r="0.65" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ExternalArrowIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 3.25h3.25V6.5M12.75 3.25 7.5 8.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12.25 9.25v2.5a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h2.5" />
    </svg>
  );
}

export function CallsEmptyIllustration(props: IconProps) {
  return (
    <svg viewBox="0 0 180 180" fill="none" {...props}>
      <defs>
        <linearGradient id="wxCallsEmptyGrad" x1="90" y1="18" x2="90" y2="162" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93C437" />
          <stop offset="100%" stopColor="#279BE8" />
        </linearGradient>
      </defs>
      <circle cx="90" cy="90" r="68" stroke="url(#wxCallsEmptyGrad)" strokeWidth="2.2" />
      <path
        stroke="url(#wxCallsEmptyGrad)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M52 135c0-18 11-28 24-28 11 0 18 6 23 16m-22-41a13 13 0 1 1 0-26 13 13 0 0 1 0 26Zm-10 3v20c0 6-6 9-11 9m38-12h40v31H98v-31Z"
      />
      <path
        stroke="url(#wxCallsEmptyGrad)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M111 47h7.5l2.5 7.5-4.5 3.5a22 22 0 0 0 9.5 9.5l3.5-4.5 7.5 2.5V73c0 3-2.5 5-5.5 5-17.5-1.5-29-13-30.5-30.5 0-3 2-5.5 5-5.5Z"
      />
    </svg>
  );
}

export function TeamsEmptyIllustration(props: IconProps) {
  return (
    <svg viewBox="0 0 220 176" fill="none" {...props}>
      <defs>
        <linearGradient id="wxTeamsEmptyGrad" x1="110" y1="20" x2="110" y2="156" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#279BE8" />
          <stop offset="100%" stopColor="#875AE0" />
        </linearGradient>
      </defs>
      <rect x="44" y="24" width="152" height="128" rx="14" stroke="url(#wxTeamsEmptyGrad)" strokeWidth="2.2" />
      <circle cx="42" cy="72" r="24" fill="#141414" stroke="url(#wxTeamsEmptyGrad)" strokeWidth="2.2" />
      <circle cx="42" cy="67" r="4.5" stroke="url(#wxTeamsEmptyGrad)" strokeWidth="1.9" />
      <path stroke="url(#wxTeamsEmptyGrad)" strokeWidth="1.9" strokeLinecap="round" d="M33.5 81c1.2-3.5 4.4-5.5 8.5-5.5s7.3 2 8.5 5.5" />
      <circle cx="31" cy="70" r="3" stroke="url(#wxTeamsEmptyGrad)" strokeWidth="1.7" />
      <circle cx="53" cy="70" r="3" stroke="url(#wxTeamsEmptyGrad)" strokeWidth="1.7" />
      <rect x="74" y="42" width="32" height="28" rx="4" stroke="url(#wxTeamsEmptyGrad)" strokeWidth="1.9" />
      <path stroke="url(#wxTeamsEmptyGrad)" strokeWidth="1.9" strokeLinecap="round" d="M90 50v12M84 56h12" />
      {[114, 152].map((x) => (
        <g key={`r1-${x}`}>
          <rect x={x} y="42" width="32" height="28" rx="4" stroke="url(#wxTeamsEmptyGrad)" strokeWidth="1.9" />
          <path stroke="url(#wxTeamsEmptyGrad)" strokeWidth="1.8" strokeLinecap="round" d={`M${x + 7} 52h18M${x + 7} 59h12`} />
        </g>
      ))}
      {[74, 114, 152].map((x) => (
        <g key={`r2-${x}`}>
          <rect x={x} y="76" width="32" height="28" rx="4" stroke="url(#wxTeamsEmptyGrad)" strokeWidth="1.9" />
          <path stroke="url(#wxTeamsEmptyGrad)" strokeWidth="1.8" strokeLinecap="round" d={`M${x + 7} 86h18M${x + 7} 93h12`} />
        </g>
      ))}
      {[74, 114, 152].map((x) => (
        <g key={`r3-${x}`}>
          <rect x={x} y="110" width="32" height="28" rx="4" stroke="url(#wxTeamsEmptyGrad)" strokeWidth="1.9" />
          <path stroke="url(#wxTeamsEmptyGrad)" strokeWidth="1.8" strokeLinecap="round" d={`M${x + 7} 120h18M${x + 7} 127h12`} />
        </g>
      ))}
    </svg>
  );
}
