import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductName from "@/components/ProductName";
import ProductOrder from "@/components/ProductOrder";
import { products } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

const find = async (params) => {
  const { slug } = await params;
  return products.find((product) => product.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }) {
  const { name, description } = await find(params);
  return { title: name, description };
}

export default async function ProductPage({ params }) {
  const product = await find(params);
  const start = products.indexOf(product) + 1;
  const others = [...products.slice(start), ...products.slice(0, start - 1)].slice(0, 4);

  return (
    <>
      <section className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="relative aspect-[4/5] bg-brand sm:aspect-square lg:aspect-auto lg:min-h-[min(calc(100svh-5rem),60rem)]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            preload
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="object-contain"
          />
        </div>
        <div className="flex flex-col justify-center px-5 py-10 sm:px-8 lg:px-16 lg:py-16 xl:px-24">
          <div className="w-full max-w-lg">
            {product.category && <p className="mb-3 text-muted">{product.category}</p>}
            <h1 className="section-title"><ProductName name={product.name} /></h1>
            <p className="mt-4 text-lg text-muted">{product.description}</p>
            <ProductOrder product={product} />
          </div>
        </div>
      </section>
      <section className="container-page py-16 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 className="section-title">More to love</h2>
          <Link href="/products" className="text-link">See all shoes</Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:mt-12 lg:grid-cols-4">
          {others.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </ul>
      </section>
    </>
  );
}
