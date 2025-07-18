import ProductHero from '@/components/ProductHero';
import ProductCatalogGrid from '@/components/ProductCatalog';

export default function ProductsPage() {
  return (
    <main className="relative bg-black text-white">
      <ProductHero />
      <section className="relative z-10 px-4 pb-24">
        <ProductCatalogGrid />
      </section>
    </main>
  );
}