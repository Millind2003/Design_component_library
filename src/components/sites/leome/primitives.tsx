"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Every Leome route lives under /leome; content hrefs stay site-relative. */
export const leomeHref = (href: string) => (href.startsWith("/") ? `/leome${href === "/" ? "" : href}` : href);

/** The lion signet (81×69), inline so it can take `currentColor`. */
export function Signet({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 81 69" fill="none" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M33.2679 63.1774H30.375C28.7778 63.1774 27.4821 64.4813 27.4821 66.0887V69H39.0536L37.4549 65.7807C36.6623 64.1854 35.0412 63.1774 33.2679 63.1774ZM48.58 47.7676C49.1024 48.2949 49.8264 48.6209 50.625 48.6209C52.2222 48.6209 53.5179 47.3169 53.5179 45.7096C53.5179 44.9059 53.1939 44.1773 52.67 43.6515L21.571 12.3543V18.1754C21.571 19.7197 22.1801 21.2008 23.2653 22.293L48.5785 47.7676H48.58ZM50.625 19.1368V25.1216L60.8515 35.4164C62.2188 36.7924 63.2786 38.3938 63.9981 40.1363C64.7146 41.8804 65.0908 43.7642 65.0908 45.7081C65.0908 49.5943 63.5861 53.2522 60.853 55.9998C59.7111 57.1505 58.408 58.0849 57.0018 58.7789C57.2839 58.7969 57.569 58.8089 57.8586 58.8089C65.0355 58.8089 70.8765 52.9533 70.8765 45.7081C70.8765 40.264 68.7688 35.1475 64.946 31.2973L56.4122 22.7121V19.5063H62.6965C62.3711 20.4167 62.1979 21.3991 62.1979 22.4176C62.1979 27.2323 66.0924 31.1515 70.8765 31.1515H73.0469V24.336C72.5155 24.9444 71.7408 25.3289 70.8765 25.3289C69.2823 25.3289 67.9836 24.022 67.9836 22.4176C67.9836 20.8133 69.2823 19.5063 70.8765 19.5063C71.7408 19.5063 72.514 19.8924 73.0469 20.4963V13.6837H46.8559C46.8559 16.1849 48.4263 18.3121 50.628 19.1353L50.625 19.1368ZM48.5337 51.1326C47.8113 50.8517 47.1336 50.422 46.5499 49.8392L21.571 24.7025V30.5251C21.571 32.0694 22.1801 33.5506 23.2653 34.6427L31.4393 42.8689C30.8542 42.8268 30.266 42.7968 29.6719 42.7968C28.7226 42.7968 27.7941 42.8944 26.8985 43.0792C22.7562 41.0482 17.7348 41.4312 13.912 44.2825C12.6432 45.2289 11.3684 45.7081 10.1235 45.7081C7.73071 45.7081 5.78422 43.7492 5.78422 41.3411C5.78422 39.1494 7.39783 37.3362 9.4906 37.0267C11.0744 38.7828 13.3642 39.8855 15.9092 39.8855H18.8021C18.8021 35.0633 14.9151 31.1515 10.1235 31.1515C4.54677 31.1531 0 35.7243 0 41.3426C0 46.9609 4.54229 51.5322 10.125 51.5322C12.6372 51.5322 15.0718 50.6669 17.3586 48.9619C17.8244 48.6149 18.3214 48.3355 18.8394 48.1236C17.4348 49.9263 16.4645 52.0865 16.0883 54.4435H6.24099C6.88136 56.2657 7.23214 58.2231 7.23214 60.2661V69H18.8036L17.2049 65.7807C16.4123 64.1854 14.7912 63.1774 13.0179 63.1774V60.2661H30.8721C43.1301 60.2661 48.2531 51.5337 48.5322 51.1371C48.5322 51.1371 48.5322 51.1356 48.5337 51.1341V51.1326ZM30.8721 54.4435H22.0054C22.9607 51.086 26.0357 48.6209 29.6734 48.6209C34.4292 48.6209 37.4728 50.1261 39.8402 51.8446C37.1787 53.5346 34.0963 54.4435 30.8721 54.4435ZM79.3998 65.7807C78.6072 64.1854 76.9861 63.1774 75.2128 63.1774H72.0721L67.4209 58.4965C66.2476 59.3888 65.5147 60.7468 65.4132 62.2235C65.3102 63.7002 65.8491 65.1483 66.8895 66.1954L69.6764 69H81L79.4013 65.7807H79.3998ZM53.5179 63.1774V60.8535C53.5179 58.7639 54.6269 56.8335 56.4241 55.788C57.2765 55.2922 58.0796 54.6778 58.808 53.9447C63.3174 49.4035 63.3174 42.0156 58.808 37.4744L21.571 0V5.82711C21.571 7.3714 22.1801 8.85259 23.2653 9.9447L54.7135 41.5935C55.8062 42.6931 56.4092 44.1548 56.4092 45.7096C56.4092 47.2644 55.8062 48.726 54.7135 49.8257C54.3478 50.1937 53.9478 50.5032 53.5164 50.7495C49.9354 52.8331 47.7307 56.6803 47.7307 60.8429V69H59.3021L57.7034 65.7837C56.9078 64.1869 55.2882 63.1789 53.5164 63.1789L53.5179 63.1774Z"
      />
    </svg>
  );
}

/** The diagonal arrow in the expertise tiles (36×36). */
export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <path d="M36 36H29V12.0195L5.5 36H0.101562V31L23.5244 7H0V0H36V36Z" fill="currentColor" />
    </svg>
  );
}

/** `.bolt` — the 0.7em square used as a corner marker. */
export function Bolt({ className }: { className?: string }) {
  return <div className={cn("h-[0.7em] w-[0.7em] flex-none bg-current", className)} />;
}

/**
 * `[data-button-animate-chars]` — each character carries a duplicate 1.3em
 * below (text-shadow) and the whole word rolls up on hover, with a 10ms
 * stagger per character. Wrap in an element with `lm-chars-hover`.
 */
export function Chars({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cn("lm-chars", className)} aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden="true" style={{ transitionDelay: `${i * 0.01}s`, whiteSpace: ch === " " ? "pre" : undefined }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/** `.footer__link` with its hairline underline — used for the "Our Services" / "About us" links. */
export function UnderlineLink({ href, label }: { href: string; label: string }) {
  return (
    <div className="relative inline-block">
      <a href={leomeHref(href)} className="lm-chars-hover inline-block overflow-hidden pl-[0.075em] text-[1.5em] leading-[1.1] font-normal no-underline">
        <Chars text={label} />
      </a>
      <div className="absolute inset-x-0 bottom-[10%] h-[1.5px] bg-[var(--lm-light-faded)]" />
    </div>
  );
}

/**
 * `[data-animate="typo"]` — the SplitText "lines" reveal. Each line is masked
 * and slides up (1.2s, 80ms stagger) the first time the block enters view.
 * Lines are measured after layout so the mask boundaries match real wraps.
 */
export function SplitLines({ text, className, as: Tag = "p" }: { text: string; className?: string; as?: "p" | "h2" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // Words are wrapped individually; consecutive words on the same rendered
  // line share a mask so the reveal reads as a line-by-line wipe.
  const words = text.split(" ");
  return (
    <Tag ref={ref as React.Ref<HTMLParagraphElement>} className={cn("lm-split", className)}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top">
          <span className="lm-split-line" style={{ ["--lm-split-delay" as string]: `${Math.min(i, 24) * 0.03}s` }}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * `[data-parallax="trigger"]` — translateY from `start`% to `end`% of the
 * element's height as it travels from entering at the bottom of the viewport
 * to leaving at the top (ScrollTrigger scrub, ease none).
 */
export function Parallax({
  start = 20,
  end = -20,
  disableBelow,
  className,
  children,
}: {
  start?: number;
  end?: number;
  /** Mirrors data-parallax-disable: skip under this width. */
  disableBelow?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (disableBelow && window.innerWidth <= disableBelow) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.transform = `translate3d(0, ${start + (end - start) * p}%, 0)`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [start, end, disableBelow]);
  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
