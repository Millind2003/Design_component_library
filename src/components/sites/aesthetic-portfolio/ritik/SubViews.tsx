"use client";

import React, { useState } from "react";
import {
  AI_TOOLS,
  ALL_WORK_PROJECTS,
  CONTACT_MAILTO,
  LINKEDIN_URL,
  X_URL,
  getCaseStudy,
} from "./data";
import { ProjectVideo, SkimParagraph, TldrToggle } from "./effects";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, NoteIcon } from "./icons";
import type { CaseMedia, RitikPageId, WorkCategoryFilter } from "./types";

/* --------------------------------------------------------------------------
 * /work Page
 * ------------------------------------------------------------------------ */
const FILTERS: { id: WorkCategoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "product-design", label: "Product design" },
  { id: "website-design", label: "Website design" },
  { id: "others", label: "Others" },
];

export function WorkView({
  activeFilter,
  onFilterChange,
  onNavigate,
}: {
  activeFilter: WorkCategoryFilter;
  onFilterChange: (f: WorkCategoryFilter) => void;
  onNavigate: (page: RitikPageId, hash?: string) => void;
}) {
  const visible =
    activeFilter === "all"
      ? ALL_WORK_PROJECTS
      : ALL_WORK_PROJECTS.filter((p) => p.filterKey === activeFilter);

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-10 pb-20 sm:px-8 md:pt-16 md:pb-28">
      <div className="md:grid md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="mb-8 md:sticky md:top-8 md:mb-0 md:self-start">
          <h1 className="font-rg-display text-[2rem] leading-tight font-medium">
            Work
          </h1>
          <div
            role="tablist"
            aria-label="Filter projects"
            className="mt-6 flex flex-wrap gap-2 md:flex-col md:items-start md:gap-2.5"
          >
            {FILTERS.map((f) => {
              const selected = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onFilterChange(f.id)}
                  className={`cursor-pointer text-left font-rg-label text-[0.8125rem] tracking-[0.05em] uppercase transition-colors duration-150 ${
                    selected
                      ? "font-semibold text-[var(--rg-accent)] underline underline-offset-4"
                      : "text-[var(--rg-muted)] hover:text-[var(--rg-ink)]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {visible.map((proj) => (
            <button
              key={proj.id}
              type="button"
              data-cursor-label={proj.cursorLabel}
              onClick={() => onNavigate(proj.id)}
              className="group block cursor-pointer text-left"
            >
              <p className="font-rg-label text-[0.8125rem] font-semibold tracking-[0.05em] text-[var(--rg-accent)] uppercase">
                {proj.categoryLabel}{" "}
                <span className="text-[var(--rg-accent)]/40">/</span> {proj.title}{" "}
                <span className="text-[var(--rg-accent)]/40">/</span> {proj.year}
              </p>
              <div className="mt-3 aspect-[16/10] overflow-hidden border border-[var(--rg-hairline)] shadow-[0_1px_12px_rgba(28,27,23,0.07)]">
                <img
                  src={proj.thumbnail}
                  alt={proj.thumbnailAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-[1rem] leading-[1.55] text-[var(--rg-muted)]">
                {proj.summary}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
 * /ai Page
 * ------------------------------------------------------------------------ */
export function AiView({
  onNavigate,
}: {
  onNavigate: (page: RitikPageId, hash?: string) => void;
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-10 pb-20 sm:px-8 md:pt-16 md:pb-24">
      <div className="grid grid-cols-1 gap-y-4 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="md:sticky md:top-8 md:self-start">
          <img
            src="/sites/ritik/images/ai-mark.gif"
            alt=""
            width={56}
            height={56}
            className="mb-4 h-12 w-12 object-contain"
          />
          <h1 className="font-rg-display text-[1.5rem] leading-snug font-medium">
            How I use AI to be the fastest version of myself
          </h1>
        </div>

        <div>
          <div className="max-w-[54ch] space-y-2 text-[17px] leading-[1.6]">
            <p className="text-[var(--rg-muted)]">
              <span className="font-normal text-[var(--rg-ink)]">
                What AI does for me:
              </span>{" "}
              sets things up, finds the options, handles the ad-hoc work, catches
              the ideas I missed.
            </p>
            <p className="text-[var(--rg-muted)]">
              <span className="font-normal text-[var(--rg-ink)]">
                What it doesn&apos;t:
              </span>{" "}
              decide what to build, know what a user meant, have my taste, know
              what good looks like.
            </p>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {AI_TOOLS.map((tool) => (
              <button
                key={tool.id}
                type="button"
                data-cursor-label="Know more"
                onClick={() => onNavigate(tool.id)}
                className="group block cursor-pointer text-left"
              >
                <p className="font-rg-label text-[0.8125rem] font-semibold tracking-[0.05em] text-[var(--rg-accent)] uppercase">
                  {tool.tag} <span className="text-[var(--rg-accent)]/40">/</span>{" "}
                  {tool.title}
                </p>
                <div className="mt-3 aspect-[4/3] overflow-hidden border border-[var(--rg-hairline)] shadow-[0_1px_12px_rgba(28,27,23,0.07)]">
                  <img
                    src={tool.image}
                    alt={tool.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-[1rem] leading-[1.55] text-[var(--rg-muted)]">
                  {tool.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
 * /about Page
 * ------------------------------------------------------------------------ */
export function AboutView() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-12 pb-24 sm:px-8 md:pt-20 md:pb-32">
      <div className="md:grid md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="mb-6 md:mb-0">
          <h1 className="font-rg-display text-[2rem] leading-tight font-medium">
            Hey there!
          </h1>
        </div>
        <div className="max-w-[60ch] space-y-6 text-[1.125rem] leading-[1.7] text-[var(--rg-muted)]">
          <p>
            I am a Product designer, based in Bengaluru. People, products, and AI
            are what I think deeply about. Lately, I&apos;ve been pushing AI as
            far as it goes and using it to move faster on whatever I&apos;m
            working on.
          </p>
          <p>
            When I&apos;m not designing, I&apos;m traveling. New cities, places
            I&apos;ve never heard of, the food, the culture, long conversations
            with people I&apos;ve just met. That&apos;s my favorite part.
          </p>
          <p className="text-[var(--rg-ink)]">
            Say hi on{" "}
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-1 underline-offset-[3px] hover:text-[var(--rg-accent)]"
            >
              LinkedIn
            </a>
            ,{" "}
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-1 underline-offset-[3px] hover:text-[var(--rg-accent)]"
            >
              X
            </a>{" "}
            or over{" "}
            <a
              href={CONTACT_MAILTO}
              className="underline decoration-1 underline-offset-[3px] hover:text-[var(--rg-accent)]"
            >
              email
            </a>
            . Can&apos;t wait to talk :)
          </p>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
 * Case Study View (/work/photon-pulse, /work/sana, /ai/*, etc.)
 * ------------------------------------------------------------------------ */
function CaseMediaBlock({ item }: { item: CaseMedia }) {
  if (item.kind === "video") {
    return (
      <div className="my-6">
        <ProjectVideo
          src={item.video.src}
          poster={item.video.poster}
          width={item.video.width}
          height={item.video.height}
          caption={item.video.caption}
          replay={item.video.replay}
        />
      </div>
    );
  }
  return (
    <figure className="my-6">
      <img
        src={item.image.src}
        alt={item.image.alt}
        width={item.image.width}
        height={item.image.height}
        className="h-auto w-full border border-[var(--rg-hairline)] object-contain"
      />
      {item.image.caption && (
        <figcaption className="mt-3 text-[0.9375rem] leading-[1.5] text-[var(--rg-muted)] italic">
          {item.image.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function CaseStudyView({
  pageId,
  onNavigate,
}: {
  pageId: RitikPageId;
  onNavigate: (page: RitikPageId, hash?: string) => void;
}) {
  const data = getCaseStudy(pageId);
  const [noteOpen, setNoteOpen] = useState(true);

  if (!data) return null;

  return (
    <section
      data-case-bar="true"
      className="mx-auto w-full max-w-6xl px-5 pt-8 pb-20 sm:px-8 md:pt-12 md:pb-28"
    >
      {/* Back button */}
      <button
        type="button"
        onClick={() => onNavigate(data.backTarget)}
        className="group mb-10 inline-flex cursor-pointer items-center gap-2 font-rg-label text-[0.8125rem] tracking-[0.05em] text-[var(--rg-muted)] uppercase transition-colors hover:text-[var(--rg-ink)]"
      >
        <ArrowLeftIcon className="transition-transform duration-150 group-hover:-translate-x-0.5" />
        {data.backLabel}
      </button>

      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-14">
        {/* Left sticky sidebar with blue cat mark, TOC, and TL;DR */}
        <aside className="hidden lg:block">
          <div className="sticky top-8 space-y-6">
            <img
              src="/sites/ritik/images/case-mark.gif"
              alt=""
              width={56}
              height={56}
              className="h-12 w-12 object-contain"
            />
            {data.sections.length > 1 && (
              <nav aria-label="Case study sections" className="space-y-2.5">
                {data.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#rg-${sec.id}`}
                    className="block text-[0.9375rem] leading-snug text-[var(--rg-muted)] transition-colors hover:text-[var(--rg-ink)]"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
            )}
            <div className="pt-2">
              <TldrToggle />
            </div>
          </div>
        </aside>

        {/* Main case study body */}
        <div className="min-w-0">
          <div className="border-b border-[var(--rg-hairline)] pb-10">
            <p className="font-rg-label text-[0.8125rem] font-semibold tracking-[0.05em] text-[var(--rg-accent)] uppercase">
              {data.title} <span className="text-[var(--rg-accent)]/40">·</span>{" "}
              {data.category} <span className="text-[var(--rg-accent)]/40">·</span>{" "}
              {data.year}
            </p>
            <h1 className="mt-4 max-w-[30ch] font-rg-display text-[2rem] leading-[1.15] font-medium sm:text-[2.75rem]">
              {data.subtitle}
            </h1>

            {/* Mobile TL;DR */}
            <div className="mt-6 lg:hidden">
              <TldrToggle className="px-4 py-2 text-[0.8125rem]" />
            </div>

            {/* Metadata row */}
            <div
              className={`mt-10 grid gap-6 ${
                data.meta.length === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"
              }`}
            >
              {data.meta.map((m) => (
                <div key={m.label}>
                  <p className="font-rg-label text-[0.75rem] tracking-[0.05em] text-[var(--rg-muted)] uppercase">
                    {m.label}
                  </p>
                  <div className="mt-1.5 text-[1rem] leading-snug text-[var(--rg-ink)]">
                    {m.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Metrics strip */}
            {data.metrics && (
              <div className="mt-10 grid gap-8 border-t border-[var(--rg-hairline)] pt-8 sm:grid-cols-3">
                {data.metrics.map((metric) => (
                  <div key={metric.value}>
                    <p className="font-rg-display text-[2.25rem] leading-none font-medium text-[var(--rg-accent)] sm:text-[2.625rem]">
                      {metric.value}
                    </p>
                    <p className="mt-2.5 text-[0.9375rem] leading-[1.45] text-[var(--rg-muted)]">
                      {metric.caption}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sections */}
          <div className="mt-14 space-y-16 md:space-y-24">
            {data.sections.map((sec) => (
              <div key={sec.id} id={`rg-${sec.id}`} className="scroll-mt-10">
                <h2 className="font-rg-display text-[1.625rem] leading-snug font-medium text-[var(--rg-ink)]">
                  {sec.title}
                </h2>

                {sec.introParagraphs && sec.introParagraphs.length > 0 && (
                  <div className="mt-4 max-w-[65ch] space-y-4 text-[1.0625rem] leading-[1.7] text-[var(--rg-casebody)]">
                    {sec.introParagraphs.map((para, pi) => (
                      <p key={pi}>
                        <SkimParagraph runs={para} />
                      </p>
                    ))}
                  </div>
                )}

                {sec.media &&
                  sec.media.map((m, mi) => <CaseMediaBlock key={mi} item={m} />)}

                {sec.numberedSteps && sec.numberedSteps.length > 0 && (
                  <div className="mt-8 space-y-10">
                    {sec.numberedSteps.map((step) => (
                      <div key={step.num}>
                        <h3 className="font-rg-display text-[1.25rem] leading-snug font-medium text-[var(--rg-ink)]">
                          <span className="mr-2 font-rg-label text-[0.875rem] text-[var(--rg-accent)]">
                            {step.num}
                          </span>
                          {step.title}
                        </h3>
                        <div className="mt-2.5 max-w-[65ch] space-y-3 text-[1.0625rem] leading-[1.65] text-[var(--rg-casebody)]">
                          {step.paragraphs.map((p, idx) => (
                            <p key={idx}>
                              <SkimParagraph runs={p} />
                            </p>
                          ))}
                        </div>
                        {step.media &&
                          step.media.map((m, mi) => (
                            <CaseMediaBlock key={mi} item={m} />
                          ))}
                      </div>
                    ))}
                  </div>
                )}

                {sec.subBlocks && sec.subBlocks.length > 0 && (
                  <div className="mt-8 space-y-6">
                    {sec.subBlocks.map((sb, idx) => (
                      <div key={idx}>
                        {sb.eyebrow && (
                          <p className="font-rg-label text-[0.8125rem] font-semibold tracking-[0.05em] text-[var(--rg-ink)] uppercase">
                            {sb.eyebrow}
                          </p>
                        )}
                        <div className="mt-1.5 max-w-[65ch] space-y-3 text-[1.0625rem] leading-[1.65] text-[var(--rg-casebody)]">
                          {sb.paragraphs.map((p, pi) => (
                            <p key={pi}>
                              <SkimParagraph runs={p} />
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Previous / Next Navigation */}
          {(data.prev || data.next) && (
            <div className="mt-20 flex flex-col gap-6 border-t border-[var(--rg-hairline)] pt-10 sm:flex-row sm:items-center sm:justify-between">
              {data.prev ? (
                <button
                  type="button"
                  onClick={() => onNavigate(data.prev!.id)}
                  className="group cursor-pointer text-left"
                >
                  <p className="font-rg-label text-[0.75rem] tracking-[0.05em] text-[var(--rg-muted)] uppercase">
                    Previous
                  </p>
                  <p className="mt-1 flex items-center gap-2 font-rg-display text-[1.25rem] text-[var(--rg-ink)] group-hover:text-[var(--rg-accent)]">
                    <ArrowLeftIcon />
                    {data.prev.label}
                  </p>
                </button>
              ) : (
                <div />
              )}

              {data.next && (
                <button
                  type="button"
                  onClick={() => onNavigate(data.next!.id)}
                  className="group cursor-pointer text-left sm:text-right"
                >
                  <p className="font-rg-label text-[0.75rem] tracking-[0.05em] text-[var(--rg-muted)] uppercase">
                    Next
                  </p>
                  <p className="mt-1 flex items-center gap-2 font-rg-display text-[1.25rem] text-[var(--rg-ink)] group-hover:text-[var(--rg-accent)] sm:justify-end">
                    {data.next.label}
                    <ArrowRightIcon />
                  </p>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Photon Pulse Confidential Standing Note Card */}
      {data.confidentialNote && noteOpen && (
        <div
          role="note"
          aria-label="Confidentiality note"
          className="fixed bottom-4 left-1/2 z-50 w-[min(92vw,34rem)] -translate-x-1/2 border border-[var(--rg-hairline)] bg-[var(--rg-paper)] p-5 shadow-[0_6px_30px_rgba(28,27,23,0.12)] sm:bottom-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-2.5 text-[0.9375rem] leading-[1.55] text-[var(--rg-casebody)]">
              <NoteIcon className="mt-1 shrink-0 text-[var(--rg-accent)]" />
              <p>{data.confidentialNote}</p>
            </div>
            <button
              type="button"
              onClick={() => setNoteOpen(false)}
              aria-label="Dismiss confidentiality note"
              className="-m-1 shrink-0 cursor-pointer p-1 text-[var(--rg-muted)] hover:text-[var(--rg-ink)]"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
