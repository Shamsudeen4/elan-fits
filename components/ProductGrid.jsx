import Link from "next/link";
import ProductCard from "./ProductCard";

const tabs = [
  { href: "/products", label: "All shoes" },
  { href: "/women", label: "Women" },
  { href: "/men", label: "Men" },
  { href: "/unisex", label: "Unisex" },
];

export default function ProductGrid({ title, intro, products, group }) {
  return (
    <section className="container-page pb-20 pt-8 lg:pb-28 lg:pt-14">
      <h1 className="section-title lg:!text-7xl">{title}</h1>
      <p className="mt-4 max-w-[52ch] text-lg text-muted">{intro}</p>
      <nav aria-label="Categories" className="mt-7">
        <ul className="flex flex-wrap gap-2">
          {tabs.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={label === (group ?? "All shoes") ? "page" : undefined}
                className="flex min-h-11 items-center rounded-full border border-ink px-5 font-semibold transition-colors hover:bg-mist aria-[current=page]:bg-ink aria-[current=page]:text-paper"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-14">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} group={group} headingLevel="h2" />
        ))}
      </ul>
    </section>
  );
}
