"use client";

import { useState } from "react";
import type { WebexSuiteData } from "./types";
import { ChevronIcon, PlusIcon, TeamsEmptyIllustration } from "./icons";

interface TeamsViewProps {
  data: WebexSuiteData["teams"];
  onCreateTeam: () => void;
}

export function TeamsView({ data, onCreateTeam }: TeamsViewProps) {
  const [showArchived, setShowArchived] = useState(false);

  return (
    <section
      id="teams-section"
      aria-label="Teams"
      className="flex h-full w-full flex-col justify-between px-6 py-5 text-[var(--wx-text-primary)]"
    >
      <div>
        <h1 className="text-xl font-medium leading-7 text-[var(--wx-text-primary)]">
          {data.title}
        </h1>

        <button
          type="button"
          onClick={onCreateTeam}
          aria-label={data.createLabel}
          className="mt-4 flex h-[88px] w-[200px] items-center justify-center rounded-lg bg-[var(--wx-bg-glass)] text-[var(--wx-text-primary)] transition-colors hover:bg-[#ffffff29]"
        >
          <PlusIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Center Empty Illustration */}
      <div className="mx-auto flex max-w-[540px] flex-col items-center px-4 text-center">
        <TeamsEmptyIllustration className="h-[172px] w-[220px]" />
        <h2 className="mt-2 text-sm font-semibold text-[var(--wx-text-primary)]">
          {data.title}
        </h2>
        <p className="mt-2 text-xs leading-[18px] text-[var(--wx-text-secondary)]">
          {data.emptyDescription}
        </p>
      </div>

      {/* Bottom Archived Toggle */}
      <div>
        <button
          type="button"
          onClick={() => setShowArchived((v) => !v)}
          className="inline-flex h-8 items-center gap-1.5 rounded-[20px] px-2 text-base font-medium text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)]"
        >
          <span>{data.archivedLabel}</span>
          <ChevronIcon direction={showArchived ? "up" : "down"} className="h-3.5 w-3.5" />
        </button>
        {showArchived && (
          <p className="mt-1 px-2 text-xs text-[var(--wx-text-secondary)]">
            {data.archivedEmptyText}
          </p>
        )}
      </div>
    </section>
  );
}
