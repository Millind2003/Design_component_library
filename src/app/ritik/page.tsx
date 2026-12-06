import React, { Suspense } from "react";
import type { Metadata } from "next";
import { RitikApp } from "@/components/sites/aesthetic-portfolio/ritik/RitikApp";

export const metadata: Metadata = {
  title: "Ritik | Product Designer",
  description:
    "Ritik Goyal is a product designer, 3+ years, who turns complicated B2B businesses into software people adopt.",
  icons: {
    icon: "/sites/ritik/seo/icon.svg",
    apple: "/sites/ritik/seo/apple-icon.png",
  },
};

export default function RitikPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fafcfd]" />}>
      <RitikApp />
    </Suspense>
  );
}
