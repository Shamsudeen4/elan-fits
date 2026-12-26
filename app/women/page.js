import ProductGrid from "@/components/ProductGrid";
import { productsFor } from "@/lib/site";

export const metadata = {
  title: "Women",
  description: "Handcrafted slides, sandals and flats for women from Elan Fits.",
};

export default function WomenPage() {
  return <ProductGrid title="Women" intro="Every pair is made by hand in quality leather and materials." products={productsFor("Women")} group="Women" />;
}
