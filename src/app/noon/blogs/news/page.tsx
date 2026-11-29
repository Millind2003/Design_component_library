import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/noon/NoonShell";
import { ListPage } from "@/components/sites/noon/ListPage";
import { blogPage } from "@/components/sites/noon/data";

export const metadata: Metadata = {
  title: "Headspace™ | NOON WORLD",
  description: blogPage.empty,
};

export default function NoonBlogPage() {
  return (
    <NoonShell>
      <ListPage title={blogPage.title} empty={blogPage.empty} />
    </NoonShell>
  );
}
