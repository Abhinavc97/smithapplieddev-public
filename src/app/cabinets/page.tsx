//import AbbProductHero from "@/components/Products/AbbProductHero";
import DynamicAbbProductHero from "@/components/Products/dynamicAbbProductHero"
import DynamicProductsInfo from "@/components/Products/dynamicProductCatalog1";
//import AbbProduct1 from "@/components/Products/AbbProduct1";
//import AbbProduct2 from "@/components/Products/AbbProduct2";
import DynamicProductsGrid from "@/components/Products/dynamicProductCatalog2"
import Industries from "@/components/Industries"
import Highlights from "@/components/Products/Highlights"
import RelatedTopics from "@/components/Products/RelatedTopics"
import ContactSection from "@/components/ContactSection";
export default function ProductCatalog() {
  return (
    <main>
      <DynamicAbbProductHero/>
      <DynamicProductsInfo />
      <DynamicProductsGrid />
      <Industries />
      <Highlights />
      <RelatedTopics />
      <ContactSection/>

    </main>
  );
}