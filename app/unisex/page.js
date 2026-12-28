import ProductGrid from "@/components/ProductGrid";
import { productsFor } from "@/lib/site";

export const metadata = {
  title: "Unisex Handcrafted Slides & Sandals",
  description:
    "Shop handcrafted slides and sandals for women and men by Elan Fits. Pick your size and order on WhatsApp.",
  alternates: { canonical: "/unisex" },
};

export default function UnisexPage() {
  return <ProductGrid title="Unisex" intro="Every pair is made by hand in quality leather and materials." products={productsFor("Unisex")} group="Unisex" />;
}
