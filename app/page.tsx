import Header from "./component/Header";
import HeroBanner from "./component/HeroBanner";
import MarqueeStrip from "./component/MarqueeStrip";
import ScrollCoffeeCup from "./component/ScrollCoffeeCup";
import FavoritesSection from "./component/FavoritesSection";
import EditorialLatteSection from "./component/EditorialLatteSection";
import CraftSection from "./component/CraftSection";
import SourceOriginsSection from "./component/SourceOriginsSection";

export default function Home() {
  return (
    <main className="relative bg-[#0e1f1a]">
      <Header />
      <ScrollCoffeeCup />
      <HeroBanner />
      <MarqueeStrip />

      {/* Next section test karne ke liye */}
      <FavoritesSection />
      <EditorialLatteSection />
      <CraftSection/>
      <SourceOriginsSection />
    </main>
  );
}