import type { Metadata } from "next";
import { NoonShell } from "@/components/sites/saas-products/noon/NoonShell";
import { Hero } from "@/components/sites/saas-products/noon/home/Hero";
import {
  BigStatement,
  EthosTeaser,
  HomeProducts,
  Press,
  Promo,
  ScienceTeaser,
  Statement,
} from "@/components/sites/saas-products/noon/home/Sections";
import { home } from "@/components/sites/saas-products/noon/data";

export const metadata: Metadata = {
  title: "NOON WORLD | Functional mushroom gummies & chocolates made by neuroscientists",
  description: home.hero.description,
};

export default function NoonHomePage() {
  return (
    <NoonShell>
      <Hero hero={home.hero} trust={home.trust} />
      <Statement data={home.statement} />
      <HomeProducts products={home.products} />
      <BigStatement>
        {home.mindStatement.before}
        <span className="underline underline-offset-4">{home.mindStatement.underlined}</span>
        {home.mindStatement.after}
      </BigStatement>
      <ScienceTeaser data={home.science} />
      <EthosTeaser data={home.ethos} />
      <BigStatement narrow>{home.promoStatement}</BigStatement>
      <Promo data={home.promo} />
      <Press logos={home.press} />
    </NoonShell>
  );
}
