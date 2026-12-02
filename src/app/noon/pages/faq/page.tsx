import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/saas-products/noon/NoonShell";
import { FaqPage } from "@/components/sites/saas-products/noon/FaqPage";
import { faqPage } from "@/components/sites/saas-products/noon/data";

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
