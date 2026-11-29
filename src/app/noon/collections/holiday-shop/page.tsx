import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/noon/NoonShell";
import { ShopAll } from "@/components/sites/noon/shop/ShopAll";
import { holidayShop } from "@/components/sites/noon/data";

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
