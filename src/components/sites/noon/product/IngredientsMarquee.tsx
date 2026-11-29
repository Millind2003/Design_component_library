"use client";

import { useEffect, useRef } from "react";
import type { NoonProduct } from "../types";
import { Btn } from "../primitives";

/**
 * `.ingredients--marquee` — an overflow-x rail whose scrollLeft is advanced
 * by requestAnimationFrame (one card every `secondsPerCard`), looping by
 * wrapping scrollLeft once a full set has passed. Clones of the set are
 * appended until the rail is covered; it pauses on hover and for 2s after a
 * touch, and stops while off-screen or when the page is hidden.
 */
export function IngredientsMarquee({
  items,
  cta,
  secondsPerCard = 5,
}: {
  items: NoonProduct["ingredients"];
  cta: NoonProduct["exploreScience"];
  secondsPerCard?: number;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const beltRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const belt = beltRef.current;
    const set = setRef.current;
    if (!rail || !belt || !set || !set.children.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let period = 0,
      speed = 0,
      x = 0,
      last = 0,
      raf = 0,
      visible = false,
      hover = false,
      touching = false,
      resumeAt = 0,
      width = 0;

    const setScroll = () => {
      rail.scrollLeft = Math.round(x);
    };
    const build = () => {
      belt.querySelectorAll("[data-clone]").forEach((c) => c.remove());
      const first = set.children[0] as HTMLElement;
      const second = set.children[1] as HTMLElement | undefined;
      const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
      period = second ? step * set.children.length : set.offsetWidth;
      speed = step / secondsPerCard;
      width = rail.clientWidth;
      const copies = Math.max(1, Math.ceil(width / Math.max(period, 1)));
      for (let i = 0; i < copies; i++) {
        const c = set.cloneNode(true) as HTMLElement;
        c.removeAttribute("data-set");
        c.setAttribute("data-clone", "");
        c.setAttribute("aria-hidden", "true");
        c.setAttribute("inert", "");
        belt.appendChild(c);
      }
      if (period) x = ((x % period) + period) % period;
      setScroll();
    };
    const onScroll = () => {
      const sl = rail.scrollLeft;
      if (!period || Math.abs(sl - Math.round(x)) <= 1) return;
      if (sl >= period) {
        x = sl - period;
        setScroll();
      } else x = sl;
    };
    const running = () => visible && !reduce.matches && !document.hidden;
    const frame = (t: number) => {
      raf = 0;
      if (!running()) return;
      const dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
      last = t;
      if (!hover && !touching && t >= resumeAt && period > 0) {
        x += speed * dt;
        if (x >= period) x -= period;
        setScroll();
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (running() && !raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    build();
    if (reduce.matches) return;
    rail.addEventListener("scroll", onScroll, { passive: true });
    const enter = () => (hover = true);
    const leave = () => (hover = false);
    const touchStart = () => (touching = true);
    const release = () => {
      touching = false;
      resumeAt = performance.now() + 2000;
    };
    rail.addEventListener("mouseenter", enter);
    rail.addEventListener("mouseleave", leave);
    rail.addEventListener("touchstart", touchStart, { passive: true });
    rail.addEventListener("touchend", release, { passive: true });
    rail.addEventListener("touchcancel", release, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start();
        else stop();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(rail);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    const rebuild = () => {
      if (Math.abs(rail.clientWidth - width) >= 1) build();
    };
    const ro = new ResizeObserver(rebuild);
    ro.observe(rail);
    document.fonts?.ready.then(() => {
      width = 0;
      rebuild();
    });
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      rail.removeEventListener("scroll", onScroll);
      rail.removeEventListener("mouseenter", enter);
      rail.removeEventListener("mouseleave", leave);
      rail.removeEventListener("touchstart", touchStart);
      rail.removeEventListener("touchend", release);
      rail.removeEventListener("touchcancel", release);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [secondsPerCard, items.length]);

  return (
    <div className="flex w-screen flex-col">
      <div ref={railRef} className="nw-no-scrollbar overflow-x-auto">
        <div ref={beltRef} className="flex w-max">
          <div ref={setRef} data-set className="flex flex-shrink-0 gap-4 pl-4 md:gap-[49px] md:pl-[49px]">
            {items.map((ing) => (
              <div
                key={ing.title}
                className="relative h-auto min-h-[300px] w-[240px] min-w-0 flex-[0_0_240px] rounded-[32px] bg-[var(--nw-mist)] pb-7 md:min-h-[330px] md:w-[269px] md:flex-[0_0_269px] md:pb-8"
                style={{ minHeight: 300 }}
              >
                <span className="absolute top-[18px] right-[19px] h-[22px] w-[22px] rounded-full" style={{ background: ing.dot }} />
                <div className="mt-14 px-7 md:mt-16 md:px-9">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ing.icon.src} alt="" width={48} height={48} loading="lazy" className="mb-4 h-auto max-h-12 w-auto max-w-12" />
                  <p className="text-[16px] font-semibold">{ing.title}</p>
                  <p className="mt-2 text-[16px] leading-5">{ing.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Btn
        href={cta.href}
        className="mx-auto mt-[60px] mb-20 hidden self-center border-[var(--nw-clay)] px-6 py-3 text-[12px] text-[var(--nw-rock)] md:inline-flex"
      >
        {cta.label}
      </Btn>
    </div>
  );
}
