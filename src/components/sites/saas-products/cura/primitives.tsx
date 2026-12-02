"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { CuLink } from "./types";

const A = "/sites/cura";

/** CURA wordmark (inline SVG on the live site, 90×20). */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 20" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M22.8073 0.00546265L26.0528 2.2474V10.7276C26.0296 12.8947 27.0435 14.9302 28.8933 16.0577C29.7627 16.5891 30.7663 16.9039 31.8344 16.8936C34.017 16.8729 35.6604 15.8461 36.8497 13.9808C37.4921 12.9773 37.7295 11.8034 37.7192 10.6115V2.21129L40.8641 0.0131973C40.8641 0.0131973 40.8486 9.31894 40.8641 11.0681C40.8641 15.4256 37.4173 19.8785 31.9969 19.9972C26.5765 20.1159 22.8047 16.4576 22.8047 11.2926C22.8073 6.12501 22.8408 4.21588 22.8073 0.00546265Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M17.9627 16.5945C14.227 20.743 7.74622 21.1532 3.48937 17.5104C-0.767479 13.8675 -1.188 7.55189 2.55029 3.40082C6.286 -0.747678 12.7667 -1.15788 17.0236 2.48495C17.4854 2.88226 17.9111 3.31826 18.2955 3.7878L15.8471 5.67888C13.373 2.70424 8.86591 2.22438 5.78033 4.60822C2.69476 6.99205 2.19684 11.3366 4.67097 14.3138C7.14511 17.2885 11.6522 17.7683 14.7378 15.3845C15.0525 15.142 15.3466 14.8711 15.615 14.5822L17.9627 16.5945Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M45.7432 0.00808716V19.9947H48.8674L48.7333 2.93887C48.7333 2.93887 54.7832 2.93887 56.8394 2.93887C58.8956 2.93887 60.6035 4.35524 60.6035 6.6591C60.6035 8.96296 58.8465 10.5444 56.8394 10.5444C54.8296 10.5444 50.0852 10.5444 50.0852 10.5444L52.309 13.4752H55.65L60.3351 19.9972H64.3546L58.9188 13.0186C58.9188 13.0186 63.6864 11.757 63.6864 7.02029C63.6864 2.28357 60.7505 0.0106696 57.3192 0.0106696C53.8905 0.00808968 45.7432 0.00808716 45.7432 0.00808716Z"
        fill="currentColor"
      />
      <path fillRule="evenodd" clipRule="evenodd" d="M75.1902 3.35947L67.6904 19.9973H71.1166L76.9471 6.95586L75.1902 3.35947Z" fill="currentColor" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M79.9327 0.00808716H76.7026L83.0441 13.3901L77.4121 13.2972L80.0204 16.5195H84.4836L86.1761 19.9972H89.5867L79.9327 0.00808716Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** `.line-wrapper` — five vertical rails; `invert` = `.is-invert` (difference blend). */
export function Lines({ invert, className }: { invert?: boolean; className?: string }) {
  return (
    <div className={cn("cu-lines", invert && "cu-lines-invert", className)} aria-hidden="true">
      <div className="cu-line" />
      <div className="cu-line cu-line-hm" />
      <div className="cu-line cu-line-hm" />
      <div className="cu-line" />
      <div className="cu-line" />
    </div>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("cu-pill", className)}>{children}</div>;
}

/**
 * `.button` — white (or orange) inner with the small square mark and four
 * 7px bracket corners outside; the wrapper tints green-100 on hover.
 * `bare` renders only the inner (the `.button-inner.is-orange` used on cards).
 */
export function Button({
  link,
  orange,
  bare,
  nav,
  className,
}: {
  link: CuLink;
  orange?: boolean;
  bare?: boolean;
  nav?: boolean;
  className?: string;
}) {
  const inner = (
    <span className={cn("cu-btn-inner", orange && "is-orange")}>
      <span className={cn("cu-btn-icon", orange && "is-white")} />
      <span>{link.label}</span>
    </span>
  );
  if (bare) {
    return (
      <a href={link.href} className={cn("cu-btn-inner", orange && "is-orange", className)}>
        <span className={cn("cu-btn-icon", orange && "is-white")} />
        <span>{link.label}</span>
      </a>
    );
  }
  const set = nav ? "corner-white" : "corner";
  return (
    <a href={link.href} className={cn("cu-btn", nav && "max-[991px]:p-0", className)}>
      {inner}
      <span className="cu-btn-border" aria-hidden="true">
        {[1, 4, 3, 2].map((n) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={n} src={`${A}/button/${set}-${n}.svg`} alt="" width={7} height={7} className="cu-btn-corner" />
        ))}
      </span>
    </a>
  );
}

/**
 * Writes the element's scroll progress to `--p` (0 when its top reaches the
 * bottom of the viewport, 1 when `endAt` of (viewport + height) has scrolled).
 * With `sticky`, progress is measured over the element's own height minus
 * one viewport — the scrub range of a sticky child.
 */
export function ScrollProgress({
  as: Tag = "div",
  className,
  style,
  endAt = 1,
  sticky,
  children,
}: {
  as?: "div" | "section";
  className?: string;
  style?: React.CSSProperties;
  endAt?: number;
  sticky?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = sticky
        ? Math.min(1, Math.max(0, -r.top / Math.max(1, (r.height - vh) * endAt)))
        : Math.min(1, Math.max(0, (vh - r.top) / Math.max(1, (vh + r.height) * endAt)));
      el.style.setProperty("--p", p.toFixed(4));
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
  }, [endAt, sticky]);
  const T = Tag as "div";
  return (
    <T ref={ref} className={className} style={style}>
      {children}
    </T>
  );
}

/** Adds `is-in` once the element enters the viewport (then stops observing). */
export function Reveal({
  as: Tag = "div",
  className,
  style,
  threshold = 0.2,
  children,
}: {
  as?: "div" | "section" | "h2" | "p" | "footer";
  className?: string;
  style?: React.CSSProperties;
  threshold?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add("is-in");
            io.disconnect();
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  const T = Tag as "div";
  return (
    <T ref={ref} className={className} style={style}>
      {children}
    </T>
  );
}

/**
 * Splits text into masked words (`.cu-word > span`) indexed with `--i`, so a
 * parent can stagger them. "CO2" becomes CO<sub>2</sub> as on the site.
 */
export function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((w, i) => {
        const m = w.match(/^(.*?)CO2(.*)$/);
        return (
          <span key={`${i}-${w}`}>
            <span className="cu-word" style={{ ["--i" as string]: i + offset }}>
              <span>
                {m ? (
                  <>
                    {m[1]}CO<sub>2</sub>
                    {m[2]}
                  </>
                ) : (
                  w
                )}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </>
  );
}

/** `.heading-animate [heading1]` — words rise 100%→0 with a 40ms stagger in view. */
export function RevealHeading({ text, className }: { text: string; className?: string }) {
  return (
    <Reveal as="h2" className={cn("cu-reveal cu-h2", className)}>
      <Words text={text} />
    </Reveal>
  );
}

/** `[parallax]` cover image: 110% tall, translated 0 → -9% over its scroll. */
export function ParallaxImage({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  return (
    <ScrollProgress className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="cu-parallax absolute inset-x-0 top-0 w-full object-cover" />
    </ScrollProgress>
  );
}

export function ArrowIcon({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 20 16" fill="none" className="h-auto w-5" aria-hidden="true">
      {dir === "prev" ? (
        <path
          d="M0.860625 6.96193L1.06169e-06 7.82255L0.860625 8.68318L6.95354 14.7761L7.81417 15.6367L9.53922 13.9117C9.48972 13.8622 7.86367 12.2361 4.66489 9.03733L20 9.03733L20 6.60016L4.66489 6.60016C7.86367 3.40138 9.48972 1.77533 9.53922 1.72583L7.81417 0.000769901L6.95354 0.861395L0.860625 6.95431L0.860625 6.96193Z"
          fill="currentColor"
        />
      ) : (
        <path
          d="M19.1394 8.67479L20 7.81417L19.1394 6.95354L13.0465 0.860625L12.1858 0L10.4608 1.72506C10.5103 1.77456 12.1363 3.40061 15.3351 6.59939H0V9.03656H15.3351C12.1363 12.2353 10.5103 13.8614 10.4608 13.9109L12.1858 15.6359L13.0465 14.7753L19.1394 8.68241V8.67479Z"
          fill="currentColor"
        />
      )}
    </svg>
  );
}

/** `.section_divider` — hairline with the centred plus mark. */
export function Divider() {
  return (
    <section className="relative z-[1] -my-0.5">
      <div className="relative flex h-px w-full items-center justify-center bg-[#2725251a]">
        <svg viewBox="0 0 16 16" fill="none" className="relative z-[1] h-4 w-4" aria-hidden="true">
          <g opacity="0.5">
            <path
              d="M8.5 6.5C8.5 7.05228 8.94772 7.5 9.5 7.5H16V8.5H9.5C8.94771 8.5 8.5 8.94772 8.5 9.5V16H7.5V9.5C7.5 8.94771 7.05228 8.5 6.5 8.5H0V7.5H6.5C7.05228 7.5 7.5 7.05228 7.5 6.5V0H8.5V6.5Z"
              fill="#272525"
            />
          </g>
        </svg>
      </div>
    </section>
  );
}
