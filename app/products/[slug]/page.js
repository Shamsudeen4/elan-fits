import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ProductCard from "@/components/ProductCard";
import ProductName from "@/components/ProductName";
import ProductOrder from "@/components/ProductOrder";
import { fitsOf, priceLabel, priceOf, products, productUrl, shareImage, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

const find = async (params) => {
  const { slug } = await params;
  return products.find((product) => product.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }) {
  const product = await find(params);
  const { slug, name, price } = product;
  const cost = price === null ? "" : ` ${priceLabel(product)}.`;
  const description = `${product.description}${cost} Handmade by ${site.name}. Order on WhatsApp.`;
  return {
    title: name,
    description,
    alternates: { canonical: `/products/${slug}` },
    openGraph: {
      siteName: site.name,
      type: "website",
      url: `/products/${slug}`,
      images: [shareImage(slug, name)],
    },
  };
}

// What Google reads: the shoe's name, picture and price.
function productData(product) {
  const { slug, name, description, image, category } = product;
  const url = productUrl(slug);
  const fits = fitsOf(product);
  const offers = (fits.length ? fits : [undefined])
    .map((fit) => ({
      "@type": "Offer",
      ...(fit && { name: `${fit}’s` }),
      url,
      price: priceOf(product, fit),
      priceCurrency: "NGN",
    }))
    .filter(({ price }) => price !== null);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    sku: slug,
    url,
    image: [`${site.url}${shareImage(slug, name).url}`, `${site.url}${image}`],
    brand: { "@type": "Brand", name: site.name },
    ...(category && { category: `${category} footwear` }),
    ...(offers.length && { offers }),
  };
}

export default async function ProductPage({ params }) {
  const product = await find(params);
  const start = products.indexOf(product) + 1;
  const others = [...products.slice(start), ...products.slice(0, start - 1)].slice(0, 4);

  return (
    <>
      <JsonLd data={productData(product)} />
      <section className="container-page grid gap-x-16 pt-4 lg:grid-cols-[1.1fr_1fr] lg:pt-8">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-brand lg:aspect-auto lg:min-h-[44rem]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            preload
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="hero-shoe object-contain"
          />
        </div>
        <div className="flex flex-col justify-center py-10">
          <div className="w-full max-w-lg">
            {product.category && <p className="mb-3 text-muted">{product.category}</p>}
            <h1 className="section-title lg:!text-5xl"><ProductName name={product.name} /></h1>
            <p className="mt-4 text-lg text-muted">{product.description}</p>
            <ProductOrder product={product} />
          </div>
        </div>
      </section>
      <section className="container-page py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 className="section-title">You May Also Like</h2>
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
