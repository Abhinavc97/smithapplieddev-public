import HeroSection from "@/components/Home/HeroSection";
import Abb1 from "@/components/Home/Abb1";
import Abb2 from "@/components/Home/Abb2";
import Abb3 from "@/components/Home/Abb3";
import Abb4 from "@/components/Home/Abb4";

{/*import ProductTiles from "@/components/ProductTiles";
import CoolingTech from "@/components/CoolingTech";
import AboutPreview from "@/components/AboutPreview";
import ClientMarquee from "@/components/ClientMarquee";
import ZeroBelief from "@/components/banner";*/}



export default function Home() {
  return (
    <main>
      
      <HeroSection />
      < Abb1 />
      < Abb2 />
      < Abb3 />
      < Abb4 />
      {/* <ZeroBelief />
      <ProductTiles /> 
      <ClientMarquee />
      <CoolingTech /> 
      <AboutPreview />*/}
    </main>
  );
}