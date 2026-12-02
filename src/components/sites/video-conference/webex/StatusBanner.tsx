"use client";

import type { WebexBannerVariant } from "./types";
import { CloseIcon, InfoCircleIcon } from "./icons";

interface StatusBannerProps {
  variant: WebexBannerVariant;
  infoText: string;
  warningText: string;
  onDismiss: () => void;
  onRetry?: () => void;
}

export function StatusBanner({
  variant,
  infoText,
  warningText,
  onDismiss,
  onRetry,
}: StatusBannerProps) {
  if (variant === "none") return null;

  const isWarning = variant === "warning";

  return (
    <section
      aria-live="polite"
      className="z-10 w-full shrink-0 px-2 pb-1"
    >
      <div
        className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium shadow-[var(--wx-elevation-2)] ${
          isWarning
            ? "border-[var(--wx-alert-warn)] bg-[var(--wx-alert-warn-bg)] text-[var(--wx-text-primary)]"
            : "border-[#64b4fa] bg-[var(--wx-alert-info-bg)] text-[var(--wx-text-primary)]"
        }`}
      >
        <div className="flex items-center gap-2.5">
          {isWarning ? (
            <InfoCircleIcon className="h-4 w-4 shrink-0 text-[var(--wx-alert-warn)]" />
          ) : (
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-2 border-[#64b4fa] border-t-transparent"
            />
          )}
          <span>{isWarning ? warningText : infoText}</span>
        </div>

        <div className="flex items-center gap-2">
          {isWarning && onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="rounded-full border border-[var(--wx-border-button)] px-2.5 py-0.5 text-xs font-medium text-[var(--wx-text-primary)] hover:bg-[var(--wx-btn-ghost-hover)]"
            >
              Retry
            </button>
          )}
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss status banner"
            className="rounded-full p-1 text-[var(--wx-text-secondary)] hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
