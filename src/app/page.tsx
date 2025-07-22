import HeroSection from "@/components/HeroSection";
import ProductTiles from "@/components/ProductTiles";
{/*import CoolingTech from "@/components/CoolingTech";*/}
import AboutPreview from "@/components/AboutPreview";
import ClientMarquee from "@/components/ClientMarquee";
import ZeroBeliefOrbit from "@/components/banner";


export default function Home() {
  return (
    <main>
      
      <HeroSection />
      <ZeroBeliefOrbit />
      <ProductTiles />
      <ClientMarquee />
      {/* <CoolingTech /> */}
      <AboutPreview />
    </main>
  );
}