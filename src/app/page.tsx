import { Navbar } from "@/components/sites/saas-products/companion-energy/Navbar";
import { Hero } from "@/components/sites/saas-products/companion-energy/Hero";
import { Platform } from "@/components/sites/saas-products/companion-energy/Platform";
import { Benefits } from "@/components/sites/saas-products/companion-energy/Benefits";
import { Testimonials } from "@/components/sites/saas-products/companion-energy/Testimonials";
import { HowItWorks } from "@/components/sites/saas-products/companion-energy/HowItWorks";
import { Automation } from "@/components/sites/saas-products/companion-energy/Automation";
import { Industries } from "@/components/sites/saas-products/companion-energy/Industries";
import { WhyCompanion } from "@/components/sites/saas-products/companion-energy/WhyCompanion";
import { FinalCta } from "@/components/sites/saas-products/companion-energy/FinalCta";
import { Footer } from "@/components/sites/saas-products/companion-energy/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Platform />
        <Benefits />
        <Testimonials />
        <HowItWorks />
        <Automation />
        <Industries />
        <WhyCompanion />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
