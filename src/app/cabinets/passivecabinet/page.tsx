//import ProductPage from "@/components/ProductPage"
import DynamicProductPage from "@/components/Products/dynamicProductPage";
import ContactSection from "@/components/ContactSection";
import ToolsAndServices from "@/components/ToolsandServices";
import Highlights from "@/components/Products/Highlights"
import Downloads from "@/components/Downloads"

export default function ProductPages() {
  return (
    <main>
      <DynamicProductPage/>
      <ToolsAndServices/>
        <Highlights/>
        <Downloads/>
      <ContactSection/>

    </main>
  );
}