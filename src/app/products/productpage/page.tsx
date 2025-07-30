import ProductPage from "@/components/ProductPage"
import ContactSection from "@/components/ContactSection";
import ToolsAndServices from "@/components/ToolsandServices";
import Highlights from "@/components/Products/AbbProduct-highlights"
import Downloads from "@/components/Downloads"

export default function ProductPages() {
  return (
    <main>
      <ProductPage/>
      <ToolsAndServices/>
        <Highlights/>
        <Downloads/>
      <ContactSection/>

    </main>
  );
}