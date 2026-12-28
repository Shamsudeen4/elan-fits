import ProductGrid from "@/components/ProductGrid";
import { productsFor } from "@/lib/site";

export const metadata = {
  title: "Women’s Handcrafted Slides, Sandals & Flats",
  description:
    "Shop handcrafted slides, sandals and flats for women by Elan Fits. Pick your size and order on WhatsApp.",
  alternates: { canonical: "/women" },
};

export default function WomenPage() {
  return <ProductGrid title="Women" intro="Every pair is made by hand in quality leather and materials." products={productsFor("Women")} group="Women" />;
}
