import type { Metadata } from "next";
import { OriginKitApp } from "@/components/sites/saas-products/originkit/OriginKitApp";

export const metadata: Metadata = {
  title: "OriginKit — If you can imagine it, you can build it.",
  description:
    "A new way to design, build and publish high-quality marketing websites with AI. Built for macOS.",
};

export default function OriginKitPage() {
  return <OriginKitApp />;
}
