"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { banner, cartEmpty, footer, menu, mobileMenu, signup } from "./data";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { SignupPopup } from "./SignupPopup";

type Props = {
  children: React.ReactNode;
  /** body.page-handle-* background override (Science / Herbal Index gradients). */
  background?: string;
  /** The store locator fills the viewport from 768px: no main padding, no footer. */
  locator?: boolean;
  className?: string;
};

/**
 * Page chrome shared by every noon route: the fixed banner + header, `main`
 * offset by `--nw-main-pt`, the two footers, the bag drawer and the signup
 * modal. Equivalent to the theme's layout/theme.liquid.
 */
export function NoonShell({ children, background, locator, className }: Props) {
  const [bagOpen, setBagOpen] = useState(false);
  return (
    <div
      className={cn("nw-root flex min-h-svh min-w-[320px] flex-col", className)}
      style={background ? { background } : undefined}
    >
      <a
        href="#nw-main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-2"
      >
        Skip to content
      </a>
      <Header
        banner={banner}
        menu={menu}
        mobileMenu={mobileMenu}
        accountLabel="Account"
        bagLabel="Bag"
        onOpenBag={() => setBagOpen(true)}
      />
      <main
        id="nw-main"
        className={cn("flex-1 overflow-x-clip pt-[var(--nw-main-pt)]", locator && "md:pt-0")}
      >
        {children}
      </main>
      <div className={cn(locator && "md:hidden")}>
        <Footer data={footer} />
      </div>
      <CartDrawer data={cartEmpty} open={bagOpen} onClose={() => setBagOpen(false)} />
      <SignupPopup data={signup} />
    </div>
  );
}
