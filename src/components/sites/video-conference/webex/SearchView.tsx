"use client";

import { useState } from "react";
import type { WebexSearchTab, WebexSuiteData } from "./types";

interface SearchViewProps {
  query: string;
  data: WebexSuiteData["search"];
  assets: WebexSuiteData["assets"];
  userName: string;
  spaceNames: string[];
}

export function SearchView({
  query,
  data,
  assets,
  userName,
  spaceNames,
}: SearchViewProps) {
  const [tab, setTab] = useState<WebexSearchTab>("people");
  const trimmed = query.trim().toLowerCase();

  const matchingPeople =
    trimmed.length >= 2 && userName.toLowerCase().includes(trimmed)
      ? [userName]
      : [];
  const matchingSpaces =
    trimmed.length >= 2
      ? spaceNames.filter((name) => name.toLowerCase().includes(trimmed))
      : [];

  return (
    <div className="flex h-full w-full overflow-hidden text-[var(--wx-text-primary)]">
      {/* Left Search Results Pane (348px) */}
      <section
        aria-label="Search results"
        className="flex h-full w-[280px] shrink-0 flex-col rounded-tl-2xl rounded-tr-2xl bg-[linear-gradient(180deg,#262626,#0f0f0f)] p-4 sm:w-[348px]"
      >
        <h1 className="text-xl font-medium leading-7 text-[var(--wx-text-primary)]">
          {data.title}
        </h1>

        <div role="tablist" className="mt-3 flex flex-wrap items-center gap-1">
          {(
            [
              { id: "people", label: "People" },
              { id: "spaces", label: "Spaces" },
              { id: "messages", label: "Messages" },
              { id: "files", label: "Files" },
            ] as const
          ).map((item) => {
            const selected = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTab(item.id)}
                className={`h-7 rounded-[20px] px-3 text-sm font-medium transition-colors ${
                  selected
                    ? "bg-[var(--wx-nav-active)] text-[var(--wx-text-primary)]"
                    : "text-[var(--wx-text-secondary)] hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="wx-scroll mt-5 flex flex-1 flex-col gap-6 overflow-y-auto">
          {tab === "people" && (
            <>
              <div>
                <h2 className="text-xs font-semibold text-[var(--wx-text-primary)]">
                  People
                </h2>
                {matchingPeople.length > 0 ? (
                  <div className="mt-2 flex flex-col gap-1">
                    {matchingPeople.map((person) => (
                      <div
                        key={person}
                        className="rounded-lg bg-[#ffffff12] px-3 py-2 text-sm"
                      >
                        {person}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-2 flex items-center justify-between gap-3 py-3">
                    <p className="text-xs leading-4 text-[var(--wx-text-secondary)]">
                      {data.emptyPrompt}
                    </p>
                    <img
                      src={assets.desertEmpty}
                      alt=""
                      className="h-14 w-14 shrink-0"
                    />
                  </div>
                )}
              </div>

              <div>
                <h2 className="text-xs font-semibold text-[var(--wx-text-primary)]">
                  Bots
                </h2>
                <div className="mt-2 flex items-center justify-between gap-3 py-3">
                  <p className="text-xs leading-4 text-[var(--wx-text-secondary)]">
                    {data.emptyPrompt}
                  </p>
                  <img
                    src={assets.desertEmpty}
                    alt=""
                    className="h-14 w-14 shrink-0"
                  />
                </div>
              </div>
            </>
          )}

          {tab === "spaces" && (
            <div>
              <h2 className="text-xs font-semibold text-[var(--wx-text-primary)]">
                Spaces
              </h2>
              {matchingSpaces.length > 0 ? (
                <div className="mt-2 flex flex-col gap-1">
                  {matchingSpaces.map((name) => (
                    <div
                      key={name}
                      className="rounded-lg bg-[#ffffff12] px-3 py-2 text-sm"
                    >
                      {name}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-2 flex items-center justify-between gap-3 py-3">
                  <p className="text-xs leading-4 text-[var(--wx-text-secondary)]">
                    {data.emptyPrompt}
                  </p>
                  <img
                    src={assets.desertEmpty}
                    alt=""
                    className="h-14 w-14 shrink-0"
                  />
                </div>
              )}
            </div>
          )}

          {(tab === "messages" || tab === "files") && (
            <div className="mt-2 flex items-center justify-between gap-3 py-3">
              <p className="text-xs leading-4 text-[var(--wx-text-secondary)]">
                {data.emptyPrompt}
              </p>
              <img
                src={assets.desertEmpty}
                alt=""
                className="h-14 w-14 shrink-0"
              />
            </div>
          )}
        </div>
      </section>

      {/* Right Empty Illustration */}
      <section className="flex min-w-0 flex-1 flex-col items-center justify-center px-6 text-center">
        <img
          src={assets.catEmpty}
          alt=""
          className="h-28 w-28"
        />
        <h2 className="mt-3 text-xl font-normal leading-7 text-[var(--wx-text-primary)]">
          {data.heroTitle}
        </h2>
        <p className="mt-2 max-w-[520px] text-xs leading-4 text-[var(--wx-text-secondary)]">
          {data.heroSubtitle}
        </p>
      </section>
    </div>
  );
}
