"use client";

import { useEffect, useState } from "react";
import { CloseIcon, CopyIcon } from "./icons";

interface JoiningInfoModalProps {
  open: boolean;
  title: string;
  subtitle: string;
  link: string;
  onClose: () => void;
}

export function JoiningInfoModal({
  open,
  title,
  subtitle,
  link,
  onClose,
}: JoiningInfoModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(`https://${link}`).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/38 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gm-joining-title"
        className="w-full max-w-[360px] rounded-[28px] bg-[var(--gm-surface-high)] p-6 text-[var(--gm-ink)] shadow-[var(--gm-shadow-dialog)]"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="gm-joining-title" className="text-2xl font-normal leading-8">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f12]"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-5 text-[var(--gm-ink-muted)]">{subtitle}</p>

        <div className="mt-4 flex h-[42px] items-center justify-between gap-2 rounded bg-[#1f1f1f0f] px-3">
          <span className="truncate text-sm text-[var(--gm-ink)]">{link}</span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy link"
            className="flex h-8 shrink-0 items-center gap-1 rounded-full px-2 text-[var(--gm-ink-muted)] hover:bg-[#1f1f1f12]"
          >
            <CopyIcon className="h-[18px] w-[18px]" />
            {copied && (
              <span className="text-xs font-medium text-[var(--gm-primary)]">
                Copied
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
