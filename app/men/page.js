import ProductGrid from "@/components/ProductGrid";
import { productsFor } from "@/lib/site";

export const metadata = {
  title: "Men’s Handcrafted Slides, Sandals & Mules",
  description:
    "Shop handcrafted slides, sandals and mules for men by Elan Fits. Pick your size and order on WhatsApp.",
  alternates: { canonical: "/men" },
};

export default function MenPage() {
  return <ProductGrid title="Men" intro="Every pair is made by hand in quality leather and materials." products={productsFor("Men")} group="Men" />;
}
