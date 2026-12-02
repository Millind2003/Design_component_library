import type { Metadata } from "next";
import { crosswalk } from "@/components/sites/saas-products/crosswalk/data";
import { Nav } from "@/components/sites/saas-products/crosswalk/Nav";
import { Hero, Statement } from "@/components/sites/saas-products/crosswalk/Hero";
import { BigQuote, Footer, Machine2, Services, Stories, Team, Values } from "@/components/sites/saas-products/crosswalk/Sections";
import { GridLines, SectionHeader } from "@/components/sites/saas-products/crosswalk/primitives";

export const metadata: Metadata = {
  title: "Legal Advice Made Simple | Crosswalk",
  description:
    "Crosswalk advises organizations facing complex challenges in an increasingly technological and regulated environment, bringing together lawyers, engineers and industry experts.",
};

export default function CrosswalkPage() {
  const d = crosswalk;
  return (
    <div className="cw-root">
      <Nav data={d.nav} />
      <main className="relative z-[2] w-full">
        <Hero data={d.hero} cookie={d.cookie} />

        {/* bright wrapper: statement + values */}
        <div className="relative z-[1] bg-[var(--cw-bright)]">
          <GridLines />
          <Statement text={d.statement} />
          <Values data={d.values} />
        </div>

        <div className="cw-texture-dark relative z-[1]">
          <BigQuote data={d.quote1} pullUp />
        </div>

        {/* bright wrapper: services + team */}
        <div className="relative z-[1] bg-[var(--cw-bright)]">
          <GridLines />
          <Services data={d.services} />
          <Team data={d.team} />
        </div>

        {/* dark wrapper: humans + quote 2 + stories + machine 2 */}
        <div className="cw-texture-dark relative z-[1] max-[479px]:w-screen max-[479px]:overflow-clip">
          <GridLines tone="light" />
          <section className="relative z-[2] flex flex-col items-center pt-[var(--cw-large)]">
            <div className="cw-container">
              <SectionHeader data={d.humans} dark doubleLine />
            </div>
          </section>
          <BigQuote data={d.quote2} dark />
          <Stories items={d.stories} />
          <Machine2 />
        </div>

        <Footer data={d.footer} />
      </main>
    </div>
  );
}
