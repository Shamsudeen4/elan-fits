import Link from "next/link";
import { products } from "@/lib/site";
import ProductCard from "./ProductCard";

export default function Collection() {
  return (
    <section className="container-page pb-14 lg:pb-20">
      <div className="text-center">
        <h2 className="section-title">The Collection</h2>
        <p className="mx-auto mt-4 max-w-[46ch] text-lg text-muted">
          Slides, sandals, mules and flats, each one made by hand.
        </p>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {products
          .filter(({ featured }) => !featured)
          .slice(0, 8)
          .map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
      </ul>
      <p className="mt-12 text-center">
        <Link href="/products" className="btn btn-ink">See all shoes</Link>
      </p>
    </section>
  );
}
