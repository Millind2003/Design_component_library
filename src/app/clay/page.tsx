import { Nav } from "@/components/sites/saas-products/clay/Nav";
import { Hero } from "@/components/sites/saas-products/clay/Hero";
import { LogoWall } from "@/components/sites/saas-products/clay/LogoWall";
import { Flow } from "@/components/sites/saas-products/clay/Flow";
import { Prompt } from "@/components/sites/saas-products/clay/Prompt";
import { Features } from "@/components/sites/saas-products/clay/Features";
import { Customers, Updates, Footer } from "@/components/sites/saas-products/clay/Closing";

export default function ClayPage() {
  return (
    <div className="min-h-screen bg-[var(--cy-oat-50)] text-black">
      <Nav />
      <main>
        <Hero />
        <LogoWall />
        <Flow />
        <Prompt />
        <Features />
        <Customers />
        <Updates />
      </main>
      <Footer />
    </div>
  );
}
