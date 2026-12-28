import ProductGrid from "@/components/ProductGrid";
import { products } from "@/lib/site";

export const metadata = {
  title: "All Handcrafted Shoes",
  description:
    "See every pair of handcrafted footwear from Elan Fits, with prices in naira. Pick your size and order on WhatsApp.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return <ProductGrid title="All shoes" intro="Every pair is made by hand in quality leather and materials." products={products} />;
}
