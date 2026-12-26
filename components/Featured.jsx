import Link from "next/link";
import { products } from "@/lib/site";
import ProductCard from "./ProductCard";

export default function Featured() {
  return (
    <section className="container-page py-16 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <h2 className="section-title">The collection</h2>
        <Link href="/products" className="text-link">See all shoes</Link>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:mt-12 lg:grid-cols-4">
        {products
          .filter(({ featured }) => featured)
          .map((product, index) => (
            <ProductCard key={product.slug} product={product} large={index === 0} />
          ))}
      </ul>
    </section>
  );
}
