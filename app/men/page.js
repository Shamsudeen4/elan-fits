import ProductGrid from "@/components/ProductGrid";
import { productsFor } from "@/lib/site";

export const metadata = {
  title: "Men",
  description: "Handcrafted slides, sandals and mules for men from Elan Fits.",
};

export default function MenPage() {
  return <ProductGrid title="Men" intro="Every pair is made by hand in quality leather and materials." products={productsFor("Men")} group="Men" />;
}
