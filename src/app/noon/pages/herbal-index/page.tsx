import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/saas-products/noon/NoonShell";
import { HerbalIndex } from "@/components/sites/saas-products/noon/HerbalIndex";
import { herbalIndex } from "@/components/sites/saas-products/noon/data";

export const metadata: Metadata = {
  title: "Herbal Index | NOON WORLD",
  description: herbalIndex.title,
};

export default function NoonHerbalIndexPage() {
  return (
    <NoonShell background="linear-gradient(to bottom, var(--nw-bg) calc(100% - 1400px), #b2afab 100%)">
      <HerbalIndex data={herbalIndex} />
    </NoonShell>
  );
}
