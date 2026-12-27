import Image from "next/image";
import Link from "next/link";

const groups = [
  { href: "/women", label: "Women", image: "magenta-turn-lock-slide", style: "bg-ink text-paper" },
  { href: "/men", label: "Men", image: "burgundy-toe-loop-sandal", style: "bg-mist" },
];

export default function Categories() {
  return (
    <section aria-label="Shop by category" className="grid md:grid-cols-2">
      {groups.map(({ href, label, image, style }) => (
        <Link key={href} href={href} className={`group relative block overflow-hidden ${style}`}>
          <Image
            src={`/products/${image}.webp`}
            alt=""
            width={1200}
            height={1500}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="mx-auto w-4/5 transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none lg:w-3/4"
          />
          <h2 className="absolute bottom-6 left-5 font-display text-6xl leading-none tracking-[-0.02em] decoration-1 underline-offset-8 group-hover:underline sm:left-8 lg:bottom-10 lg:left-12 lg:text-8xl">
            {label}
          </h2>
        </Link>
      ))}
    </section>
  );
}
