import type { Metadata } from "next";
import { GahanApp } from "@/components/sites/aesthetic-portfolio/gahan/GahanApp";
import type { CarouselEffectId, GahanPageId } from "@/components/sites/aesthetic-portfolio/gahan/types";

export const metadata: Metadata = {
  title: "Gahan ——— Portfolio",
  description:
    "Gahan Rao, product designer. Interactive WebGL carousel effects, physics spring controls, photography, and case studies.",
};

const VALID_PAGES = new Set<GahanPageId>([
  "home",
  "about",
  "photography",
  "arkade",
  "audioviz",
  "polls",
  "circles",
  "spacedots",
]);

const VALID_EFFECTS = new Set<CarouselEffectId>([
  "stretch",
  "bulge",
  "drum",
  "shatter",
  "thanos",
]);

export default async function GahanPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; effect?: string }>;
}) {
  const params = await searchParams;
  const page: GahanPageId =
    params.page && VALID_PAGES.has(params.page as GahanPageId)
      ? (params.page as GahanPageId)
      : "home";
  const rawEffect = params.effect === "dust" ? "thanos" : params.effect;
  const effect: CarouselEffectId =
    rawEffect && VALID_EFFECTS.has(rawEffect as CarouselEffectId)
      ? (rawEffect as CarouselEffectId)
      : "stretch";

  return <GahanApp key={`${page}-${effect}`} initialPage={page} initialEffect={effect} />;
}
