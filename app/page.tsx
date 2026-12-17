import Hero from "@/components/Hero";
import LatestCollection from "@/components/LatestCollection";
import BestSeller from "@/components/BestSeller";
import WhyShop from "@/components/WhyShop";

export default function Home() {
  return (
    <main>
      <Hero />
      <LatestCollection />
      <BestSeller />
      <WhyShop />
    </main>
  );
}
