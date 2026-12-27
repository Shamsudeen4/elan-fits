import ProductGrid from "@/components/ProductGrid";
import { productsFor } from "@/lib/site";

export const metadata = {
  title: "Unisex",
  description: "Handcrafted unisex slides and sandals for women and men from Elan Fits.",
};

export default function UnisexPage() {
  return <ProductGrid title="Unisex" intro="Every pair is made by hand in quality leather and materials." products={productsFor("Unisex")} group="Unisex" />;
}
