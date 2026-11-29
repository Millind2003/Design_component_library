import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/noon/NoonShell";
import { ShopAll } from "@/components/sites/noon/shop/ShopAll";
import { shopAll } from "@/components/sites/noon/data";

export const metadata: Metadata = {
  title: `${shopAll.title} | NOON WORLD`,
  description: "Functional mushroom gummies, chocolates and kits made by neuroscientists.",
};

export default function NoonShopAllPage() {
  return (
    <NoonShell>
      <ShopAll collection={shopAll} />
    </NoonShell>
  );
}
