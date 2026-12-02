import type { Metadata } from "next";
import { cura } from "@/components/sites/saas-products/cura/data";
import { Nav } from "@/components/sites/saas-products/cura/Nav";
import { Hero, Preloader } from "@/components/sites/saas-products/cura/Hero";
import { About, Blogs, Cta, Features, Footer, Loop, Partners } from "@/components/sites/saas-products/cura/Sections";
import { Divider } from "@/components/sites/saas-products/cura/primitives";

export const metadata: Metadata = {
  title: "Decarbonized Cement Technology | CURA Climate",
  description:
    "CURA removes cement’s process emissions upstream — enabling deep decarbonization without replacing feedstocks, plants, or industry standards.",
};

export default function CuraPage() {
  const d = cura;
  return (
    <div className="cu-root relative">
      <Preloader />
      <Nav data={d.nav} />
      <main>
        <Hero data={d.hero} />
        <div>
          <About data={d.about} />
          <Loop data={d.loop} />
        </div>
        <Features data={d.features} />
        <Partners data={d.partners} />
        <Divider />
        <Blogs data={d.blogs} />
        <Cta data={d.cta} />
      </main>
      <Footer data={d.footer} />
    </div>
  );
}
