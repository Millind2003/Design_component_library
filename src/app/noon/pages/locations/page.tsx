import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/noon/NoonShell";
import { StoreLocator } from "@/components/sites/noon/StoreLocator";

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
