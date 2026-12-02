import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/saas-products/noon/NoonShell";
import { ShopAll } from "@/components/sites/saas-products/noon/shop/ShopAll";
import { shopAll } from "@/components/sites/saas-products/noon/data";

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
