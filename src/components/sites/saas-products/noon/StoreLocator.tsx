"use client";

import { storeLocator } from "./data";

/**
 * `.locator` — the Find Us page. Live, the map is Google Maps (keyed API +
 * marker clustering) with the stockist list in a floating panel; here the map
 * canvas is the theme's grey placeholder and the panel shows its initial
 * loading state, which is also what the page renders before the SDK resolves.
 */
export function StoreLocator() {
  return (
    <div className="relative px-10 pt-5 pb-10 md:h-svh md:p-0">
      <h1 className="nw-ui mb-4 text-center text-[24px] font-bold text-[var(--nw-clay)] md:sr-only">{storeLocator.title}</h1>
      <div
        className="mb-10 h-[60vh] w-full rounded-[12px] bg-[#ebebeb] md:absolute md:inset-0 md:m-0 md:h-full md:rounded-none"
        role="img"
        aria-label="Map of stockists"
      />
      <aside className="flex flex-col overflow-hidden rounded-[12px] bg-[#f9f9f7] shadow-[0_4px_4px_#00000040] md:fixed md:top-[140px] md:bottom-20 md:left-8 md:z-10 md:w-[260px]">
        <div className="pb-[10px] md:bg-white">
          <p className="nw-ui mx-5 mt-4 hidden text-[12px] leading-[14px] font-semibold tracking-[-0.02em] text-[var(--nw-clay)] md:block">
            {storeLocator.title} · <span>…</span> {storeLocator.countLabel}
          </p>
          <form className="mx-4 my-3 mb-[6px] ml-2 flex h-[41px] items-stretch gap-3" onSubmit={(e) => e.preventDefault()}>
            <label className="sr-only" htmlFor="nw-locator-search">
              Search a place
            </label>
            <input
              id="nw-locator-search"
              type="search"
              placeholder={storeLocator.searchPlaceholder}
              className="nw-ui min-w-0 flex-1 rounded-[12px] border border-[var(--nw-clay)] px-[10px] text-[14px] font-semibold"
            />
            <button type="submit" className="flex items-center rounded-[8px] bg-[var(--nw-clay)] px-3 text-white" aria-label="Search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </form>
        </div>
        <div className="max-h-[60vh] flex-1 overflow-y-auto md:max-h-none" aria-live="polite">
          <div className="nw-ui p-6 text-center text-[14px] text-[#6b7280]">{storeLocator.loading}</div>
        </div>
      </aside>
    </div>
  );
}
