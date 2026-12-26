import Image from "next/image";
import { products } from "@/lib/site";
import AddToBag from "./AddToBag";

export default function Products({ headingLevel: Heading = "h2" }) {
  const ItemHeading = Heading === "h1" ? "h2" : "h3";
  return (
    <section className="container-page py-16 lg:py-24">
      <Heading className="section-title">The collection</Heading>
      <p className="mt-4 max-w-[60ch] text-lg text-muted">
        Every pair is made by hand. Add the ones you like to your bag and order them together.
      </p>
      <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <li key={product.slug} className="group flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-mist">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>
            <ItemHeading className="mt-5 font-display text-2xl leading-snug">
              {product.name}
            </ItemHeading>
            <p className="mt-1 text-muted">{product.description}</p>
            <p className="mt-3 text-sm font-semibold">
              {product.price ?? "Ask for price"}
            </p>
            <div className="mt-auto pt-5">
              <AddToBag product={product} className="w-full" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
