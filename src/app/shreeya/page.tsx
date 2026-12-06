import type { Metadata } from "next";
import { ShreeyaApp } from "@/components/sites/aesthetic-portfolio/shreeya/ShreeyaApp";
import type { ShreeyaProjectSlug } from "@/components/sites/aesthetic-portfolio/shreeya/types";

export const metadata: Metadata = {
  title: "Shreeya Desai Portfolio",
  description:
    "Shreeya Desai — Product Designer and Software Engineer II. Editorial typography, arc photography carousel, cursor-tracking googly-eye CTA, and case studies.",
};

const VALID_PROJECTS = new Set<ShreeyaProjectSlug>([
  "wibey",
  "policyvisualizer",
  "defenderx",
  "credentialmanagement",
  "traces",
  "tokenmind",
  "sharedsecrets",
]);

export default async function ShreeyaPage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string }>;
}) {
  const params = await searchParams;
  const project: ShreeyaProjectSlug | null =
    params.project && VALID_PROJECTS.has(params.project as ShreeyaProjectSlug)
      ? (params.project as ShreeyaProjectSlug)
      : null;

  return <ShreeyaApp key={project ?? "home"} initialProject={project} />;
}
