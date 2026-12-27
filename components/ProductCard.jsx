import Image from "next/image";
import Link from "next/link";
import { priceLabel } from "@/lib/site";
import ProductName from "./ProductName";

export default function ProductCard({ product, group, headingLevel: Heading = "h3" }) {
  return (
    <li>
      <Link href={`/products/${product.slug}`} className="group flex h-full flex-col">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mist transition-colors duration-500 group-hover:bg-brand">
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-contain transition-transform duration-700 ease-out group-hover:-rotate-3 group-hover:scale-105 motion-reduce:transition-none"
          />
        </div>
        <Heading className="product-name mt-4"><ProductName name={product.name} /></Heading>
        <p className="mb-4 mt-1 text-lg">{priceLabel(product, group)}</p>
        <span className="mt-auto flex min-h-11 w-fit items-center rounded-full bg-ink px-5 text-sm font-semibold text-paper transition-colors group-hover:bg-muted">
          Choose size
        </span>
      </Link>
    </li>
  );
}
