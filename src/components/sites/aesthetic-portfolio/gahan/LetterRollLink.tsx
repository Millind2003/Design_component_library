"use client";

import React, { useEffect, useState } from "react";
import { gahanSound } from "./sound";

interface LetterRollLinkProps {
  text: string;
  href?: string;
  external?: boolean;
  className?: string;
  copyEmail?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
}

export function LetterRollLink({
  text,
  href,
  external = false,
  className = "",
  copyEmail,
  onClick,
}: LetterRollLinkProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const activeText = copied ? "Copied" : text;

  const content = (
    <span className="gn-roll-word" aria-hidden="true">
      {Array.from(activeText).map((ch, idx) => {
        const char = ch === " " ? "\u00A0" : ch;
        return (
          <span
            key={`${activeText}-${idx}`}
            className="gn-roll-letter"
            style={{ "--gn-ci": idx } as React.CSSProperties}
          >
            <span className="gn-roll-a">{char}</span>
            <span className="gn-roll-b">{char}</span>
          </span>
        );
      })}
    </span>
  );

  const handleMouseEnter = () => {
    gahanSound.play("link-hover");
  };

  if (copyEmail) {
    return (
      <button
        type="button"
        aria-label={activeText}
        onMouseEnter={handleMouseEnter}
        onClick={(e) => {
          onClick?.(e);
          if (navigator.clipboard && window.isSecureContext) {
            void navigator.clipboard.writeText(copyEmail).then(() => setCopied(true));
          } else {
            window.location.href = `mailto:${copyEmail}`;
          }
        }}
        className={`gn-roll cursor-pointer bg-transparent border-0 p-0 text-left ${
          copied ? "text-[var(--gn-ink)]" : ""
        } ${className}`}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={href ?? "#"}
      aria-label={activeText}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
      className={`gn-roll ${className}`}
    >
      {content}
    </a>
  );
}
