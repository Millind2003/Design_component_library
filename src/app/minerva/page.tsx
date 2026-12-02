import { Nav } from "@/components/sites/saas-products/minerva/Nav";
import { Hero } from "@/components/sites/saas-products/minerva/Hero";
import { LogoMarquee } from "@/components/sites/saas-products/minerva/LogoMarquee";
import { Consumers } from "@/components/sites/saas-products/minerva/Consumers";
import { Context } from "@/components/sites/saas-products/minerva/Context";
import { Agents } from "@/components/sites/saas-products/minerva/Agents";
import { Stories, ByTheNumbers } from "@/components/sites/saas-products/minerva/Stories";
import { Security } from "@/components/sites/saas-products/minerva/Security";
import { Footer } from "@/components/sites/saas-products/minerva/Footer";

export default function MinervaPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Nav />
      <main>
        <Hero />
        <LogoMarquee />
        <Consumers />
        <Context />
        <Agents />
        <Stories />
        <ByTheNumbers />
        <Security />
      </main>
      <Footer />
    </div>
  );
}
