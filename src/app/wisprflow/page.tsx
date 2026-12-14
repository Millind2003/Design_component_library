import type { Metadata } from "next";
import { WisprFlowApp } from "@/components/sites/saas-products/wispr-flow/WisprFlowApp";

export const metadata: Metadata = {
  title: "Wispr Flow | Don't type, just speak",
  description:
    "The voice-to-text AI that turns speech into clear, polished writing in every app across Mac, Windows, iOS, and Android.",
};

export default function WisprFlowPage() {
  return <WisprFlowApp />;
}
