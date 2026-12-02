import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/saas-products/noon/NoonShell";
import { ContentPage } from "@/components/sites/saas-products/noon/ContentPage";
import { ethosPage } from "@/components/sites/saas-products/noon/data";

export const metadata: Metadata = {
  title: `${ethosPage.title} | NOON WORLD`,
  description: ethosPage.description,
};

export default function NoonEthosPage() {
  return (
    <NoonShell>
      <ContentPage page={ethosPage} />
    </NoonShell>
  );
}
