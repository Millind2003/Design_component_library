import type { Metadata } from "next";
import { VenetianSpaApp } from "@/components/sites/saas-products/venetian-spa/VenetianSpaApp";

export const metadata: Metadata = {
  title: "VENETIAN NAIL SPA | Winnipeg’s Premiere Nail Spa & Head Spa",
  description:
    "A Refined Glow, The Venetian Way — Luxury manicures, pedicures, botanical Head Spa rituals, and craft bar hospitality in Winnipeg.",
};

export default function VenetianSpaPage() {
  return <VenetianSpaApp />;
}
