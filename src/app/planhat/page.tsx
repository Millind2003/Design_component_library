import { Nav, Hero, Logos } from "@/components/sites/saas-products/planhat/Hero";
import {
  Automate,
  Awards,
  Platform,
  Applications,
  Outcomes,
} from "@/components/sites/saas-products/planhat/Sections";
import {
  Industries,
  Story,
  Quotes,
  Promos,
  Cta,
  Footer,
} from "@/components/sites/saas-products/planhat/Closing";

export default function PlanhatPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Nav />
      <main>
        <Hero />
        <Logos />
        <Automate />
        <Awards />
        <Platform />
        <Applications />
        <Outcomes />
        <Industries />
        <Story />
        <Quotes />
        <Promos />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
