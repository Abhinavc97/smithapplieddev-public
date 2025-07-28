import AbbProductHero from "@/components/Products/AbbProductHero";
import AbbProduct1 from "@/components/Products/AbbProduct1";
import AbbProduct2 from "@/components/Products/AbbProduct2";
import AbbProduct3 from "@/components/Products/AbbProduct-highlights"
import AbbProduct4 from "@/components/Products/AbbProduct-relateddtopics"
import ContactSection from "@/components/ContactSection";
export default function ProductCatalog() {
  return (
    <main>
      <AbbProductHero/>
      <AbbProduct1 />
      <AbbProduct2 />
      <AbbProduct3 />
      <AbbProduct4 />
      <ContactSection/>

    </main>
  );
}