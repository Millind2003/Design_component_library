import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/saas-products/noon/NoonShell";
import { StoreLocator } from "@/components/sites/saas-products/noon/StoreLocator";

export const metadata: Metadata = {
  title: "Find Us | NOON WORLD",
  description: "Find NOON stockists near you.",
};

export default function NoonLocationsPage() {
  return (
    <NoonShell locator>
      <StoreLocator />
    </NoonShell>
  );
}
