import ProductCard from "./ProductCard";

export default function ProductGrid({ title, intro, products, group }) {
  return (
    <section className="container-page pb-20 pt-12 lg:pb-32 lg:pt-20">
      <h1 className="section-title lg:text-8xl">{title}</h1>
      <p className="mt-4 max-w-[52ch] text-lg text-muted">{intro}</p>
      <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:mt-16 lg:grid-cols-4 lg:gap-y-16">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} group={group} headingLevel="h2" />
        ))}
      </ul>
    </section>
  );
}
