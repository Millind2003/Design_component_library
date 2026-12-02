import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/saas-products/noon/NoonShell";
import { ContentPage } from "@/components/sites/saas-products/noon/ContentPage";
import { sciencePage } from "@/components/sites/saas-products/noon/data";

export const metadata: Metadata = {
  title: `${sciencePage.title} | NOON WORLD`,
  description: sciencePage.description,
};

export default function NoonSciencePage() {
  return (
    <NoonShell background={sciencePage.background}>
      <ContentPage page={sciencePage} />
    </NoonShell>
  );
}
