import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/noon/NoonShell";
import { ContentPage } from "@/components/sites/noon/ContentPage";
import { ethosPage } from "@/components/sites/noon/data";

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
