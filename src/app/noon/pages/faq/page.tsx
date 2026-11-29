import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/noon/NoonShell";
import { FaqPage } from "@/components/sites/noon/FaqPage";
import { faqPage } from "@/components/sites/noon/data";

export const metadata: Metadata = {
  title: "FAQ | NOON WORLD",
  description: "Frequently asked questions about NOON gummy and chocolate delights.",
};

export default function NoonFaqPage() {
  return (
    <NoonShell>
      <FaqPage title={faqPage.title} groups={faqPage.groups} />
    </NoonShell>
  );
}
