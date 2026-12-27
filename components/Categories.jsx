import Image from "next/image";
import Link from "next/link";

const groups = [
  { href: "/women", label: "Women", image: "magenta-turn-lock-slide", style: "bg-ink text-paper" },
  { href: "/men", label: "Men", image: "black-textured-mule", style: "bg-brand" },
  { href: "/unisex", label: "Unisex", image: "burgundy-toe-loop-sandal", style: "bg-mist" },
];

export default function Categories() {
  return (
    <section aria-label="Shop by category" className="container-page py-14 lg:py-20">
      <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {groups.map(({ href, label, image, style }) => (
          <li key={href} className="reveal">
            <Link href={href} className={`group relative flex aspect-[5/4] items-end overflow-hidden rounded-3xl p-6 md:aspect-[4/5] lg:p-8 ${style}`}>
              <Image
                src={`/products/${image}.webp`}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-contain transition-transform duration-700 ease-out group-hover:-rotate-3 group-hover:scale-105 motion-reduce:transition-none max-md:object-right md:pb-12"
              />
              <h2 className="section-title relative group-hover:underline group-hover:decoration-2 group-hover:underline-offset-8">
                {label}
              </h2>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
