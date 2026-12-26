import ProductGrid from "@/components/ProductGrid";
import { products } from "@/lib/site";

export const metadata = {
  title: "All shoes",
  description: "Browse every handcrafted pair from Elan Fits.",
};

export default function ProductsPage() {
  return <ProductGrid title="All shoes" intro="Every pair is made by hand in quality leather and materials." products={products} />;
}
