import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-brand">
      <div className="container-page relative grid items-center pb-12 pt-10 lg:min-h-[min(calc(100svh-5rem),58rem)] lg:grid-cols-2 lg:py-12">
        <div className="relative z-10">
          <h1 className="font-display text-[clamp(2.9rem,6.6vw,7.5rem)] leading-[0.98] tracking-[-0.02em]">
            Handcrafted leather footwear for all
          </h1>
          <p className="mt-6 text-xl lg:mt-8 lg:text-2xl">Timeless. Durable. Beautiful.</p>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
            <Link href="/women" className="btn btn-ink">Shop women</Link>
            <Link href="/men" className="btn btn-ink">Shop men</Link>
          </div>
        </div>
        <Image
          src="/products/black-textured-mule.webp"
          alt="Pair of black mules with a crocodile-style textured front"
          width={1200}
          height={1500}
          preload
          sizes="(min-width: 1024px) 60vw, 110vw"
          className="hero-shoe mx-auto -mb-8 w-full max-w-xl lg:absolute lg:right-0 lg:top-1/2 lg:mb-0 lg:h-[112%] lg:w-auto lg:max-w-none lg:-translate-y-1/2"
        />
      </div>
    </section>
  );
}
