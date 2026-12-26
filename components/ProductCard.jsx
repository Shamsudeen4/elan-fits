import Image from "next/image";
import Link from "next/link";
import { priceLabel } from "@/lib/site";
import ProductName from "./ProductName";

export default function ProductCard({ product, group, large = false, headingLevel: Heading = "h3" }) {
  return (
    <li className={large ? "col-span-2 lg:row-span-2" : ""}>
      <Link href={`/products/${product.slug}`} className="group flex h-full flex-col">
        <div
          className={`relative overflow-hidden transition-colors duration-500 ${
            large ? "aspect-[4/5] bg-brand lg:aspect-auto lg:flex-1" : "aspect-[4/5] bg-mist group-hover:bg-brand"
          }`}
        >
          <Image
            src={product.image}
            alt=""
            fill
            sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
            className="object-contain transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
        </div>
        <Heading className="product-name mt-4 lg:text-2xl"><ProductName name={product.name} /></Heading>
        <p className="mt-1 text-muted">{priceLabel(product, group)}</p>
      </Link>
    </li>
  );
}
