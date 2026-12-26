import Image from "next/image";
import Link from "next/link";
import { products, whatsappLink } from "@/lib/site";

function OrderButton({ product }) {
  const href = whatsappLink(
    `Hello Elan Fits, I'd like to order the ${product.name}.`,
  );
  const label = (
    <>
      Order<span className="sr-only"> {product.name}</span>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-brand">
      {label}
    </a>
  ) : (
    <Link href="/contact" className="btn btn-brand">
      {label}
    </Link>
  );
}

export default function Products({ headingLevel: Heading = "h2" }) {
  const ItemHeading = Heading === "h1" ? "h2" : "h3";
  return (
    <section className="container-page py-16 lg:py-24">
      <Heading className="section-title">Our products</Heading>
      <p className="mt-3 max-w-[60ch] text-lg">
        Every pair is made by hand. Pick a style and order it directly from us.
      </p>
      <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <li key={product.slug} className="flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-cream">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <ItemHeading className="mt-4 text-xl font-semibold">
              {product.name}
            </ItemHeading>
            <p className="mt-1">{product.description}</p>
            <div className="mt-auto flex items-center justify-between gap-4 pt-4">
              <span className="font-semibold">
                {product.price ?? "Ask for price"}
              </span>
              <OrderButton product={product} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
