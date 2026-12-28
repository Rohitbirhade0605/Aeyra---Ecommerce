import Hero from "@/components/home/Hero";
import LatestCollection from "@/components/home/LatestCollection";
import BestSeller from "@/components/home/BestSeller";
import WhyShop from "@/components/home/WhyShop";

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
