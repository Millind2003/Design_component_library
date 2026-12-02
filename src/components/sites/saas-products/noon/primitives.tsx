import { cn } from "@/lib/utils";

/** Every noon route lives under /noon; content hrefs stay site-relative. */
export const noonHref = (href: string) =>
  href.startsWith("/") ? `/noon${href === "/" ? "" : href}` : href;

export const noonAssets = {
  logo: "/sites/noon/icons/logo.svg",
  snowflake: "/sites/noon/icons/snowflake.svg",
  snowflakeBig: "/sites/noon/icons/snowflake-big.svg",
  menu: "/sites/noon/icons/menu.svg",
  close: "/sites/noon/icons/close-black.svg",
  arrow: "/sites/noon/icons/arrow.svg",
  arrowWhite: "/sites/noon/icons/arrow-white.svg",
  arrowRightUp: "/sites/noon/icons/arrow-right-up.svg",
  chevronDown: "/sites/noon/icons/chevron-down.svg",
  union: "/sites/noon/icons/union.svg",
};

/** .home-wrap — the 18px / 30px page gutter. */
export function Wrap({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("nw-wrap", className)}>{children}</div>;
}

type BtnProps = {
  href: string;
  variant?: "light" | "dark";
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

/** .btn — 2px outlined pill, 16px radius. `dark` is .btn--dark. */
export function Btn({ href, variant = "light", className, style, children }: BtnProps) {
  return (
    <a
      href={noonHref(href)}
      className={cn("nw-btn", variant === "dark" && "nw-btn--dark", className)}
      style={style}
    >
      {children}
    </a>
  );
}

/**
 * Junip's 5-star summary, redrawn: outline stars with a clipped filled layer,
 * so fractional ratings (4.55) render as partial fills like the widget does.
 */
export function Stars({
  rating,
  size = 14,
  className,
  label,
}: {
  rating: number;
  size?: number;
  className?: string;
  label?: string;
}) {
  const stars = [0, 1, 2, 3, 4];
  const fill = (i: number) => Math.max(0, Math.min(1, rating - i));
  return (
    <span
      role="img"
      aria-label={label ?? `${rating} stars`}
      className={cn("inline-flex min-h-[21px] items-center", className)}
    >
      {stars.map((i) => (
        <span key={i} className="relative block px-px py-0.5" style={{ width: size, height: size + 2 }}>
          <StarIcon className="absolute inset-0 m-auto h-full w-full fill-none stroke-[var(--nw-ink)]" />
          <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill(i) * 100}%` }}>
            <StarIcon className="h-full fill-[var(--nw-ink)] stroke-[var(--nw-ink)]" style={{ width: size - 2 }} />
          </span>
        </span>
      ))}
    </span>
  );
}

function StarIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} style={style} strokeWidth="1">
      <path d="M8 1.5l1.9 4.1 4.5.5-3.3 3.1.9 4.4L8 11.4l-4 2.2.9-4.4L1.6 6.1l4.5-.5z" />
    </svg>
  );
}

/** .badge — the pill in the corner of product media. */
export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "nw-ui pointer-events-none absolute top-[15px] right-[15px] z-[2] inline-flex items-center justify-center overflow-hidden rounded-[12px] bg-[var(--nw-lichen)] px-[14px] py-[7px] text-[12px] leading-[1.3] tracking-[-0.03em] whitespace-nowrap text-white md:top-[25px] md:right-[28px]",
        className,
      )}
      style={{ WebkitTextStroke: "0.25px currentColor" }}
    >
      {children}
    </span>
  );
}

/** .accordion__chev — the arrow that flips when a details element opens. */
export function Chevron({ className, size = 24 }: { className?: string; size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={noonAssets.arrow}
      alt=""
      width={size}
      height={size}
      className={cn("nw-accordion__chev", className)}
    />
  );
}
