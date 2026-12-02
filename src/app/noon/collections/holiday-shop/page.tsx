import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/saas-products/noon/NoonShell";
import { ShopAll } from "@/components/sites/saas-products/noon/shop/ShopAll";
import { holidayShop } from "@/components/sites/saas-products/noon/data";

export const metadata: Metadata = {
  title: `${holidayShop.title} | NOON WORLD`,
  description: "Save an extra 25% on all bundles.",
};

export default function NoonHolidayShopPage() {
  return (
    <NoonShell>
      <ShopAll collection={holidayShop} />
    </NoonShell>
  );
}
