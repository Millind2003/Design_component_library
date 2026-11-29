import type { Metadata } from "next";
import { leome } from "@/components/sites/leome/data";
import { Nav } from "@/components/sites/leome/Nav";
import { Hero } from "@/components/sites/leome/Hero";
import { Expertise, Insights, IntroPanel, TeamPanel } from "@/components/sites/leome/Sections";
import { Footer } from "@/components/sites/leome/Footer";

export const metadata: Metadata = {
  title: "Legal Advice Made Simple | Leome & Partners",
  description:
    "Straightforward legal counsel for businesses. Expert advice in corporate law, employment, real estate, and technology & IP. Clear thinking, deep expertise.",
};

export default function LeomePage() {
  return (
    <div className="lm-root">
      <Nav site={leome} />
      <main className="overflow-clip">
        <Hero site={leome} />
        <IntroPanel data={leome.intro} />
        <Expertise data={leome.expertise} />
        <TeamPanel data={leome.team} />
        <Insights data={leome.insights} />
      </main>
      <Footer data={leome.footer} />
    </div>
  );
}
