"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroShoes, priceLabel, products } from "@/lib/site";

const slides = heroShoes.map((slug) => products.find((product) => product.slug === slug));

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const shoe = slides[current];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setCurrent((index) => (index + 1) % slides.length), 4500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section aria-label="Welcome" className="relative -mt-20 overflow-hidden pt-20">
      <div
        aria-hidden="true"
        className="hero-disc absolute left-1/2 top-[19rem] size-[150vw] -translate-x-1/2 rounded-full bg-brand sm:top-[22rem] lg:left-[48%] lg:top-1/2 lg:size-[max(82vw,78rem)] lg:-translate-y-1/2 lg:translate-x-0"
      />
      <div className="container-page relative grid items-center pb-8 lg:min-h-[min(calc(100svh-7.5rem),50rem)] lg:grid-cols-[1.15fr_1fr] lg:pb-10">
        <div className="relative z-10 pt-6 lg:pt-0">
          <h1 className="font-display leading-[0.98] [font-variant-caps:small-caps]">
            <span className="block text-[clamp(2.25rem,5.3vw,5rem)]">Step Boldly.</span>{" "}
            <span className="block text-[clamp(2.6rem,6.4vw,6rem)]">Walk Your</span>{" "}
            <span className="block text-[clamp(4.4rem,10.4vw,9.8rem)] leading-[0.9]">Way</span>
          </h1>
          <p className="mt-5 max-w-[26rem] border-t-2 border-ink pt-4 text-2xl font-medium leading-snug max-lg:hidden">
            Handcrafted leather footwear. Timeless, durable, beautiful.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <Link href="/products" className="btn btn-brand ring-2 ring-paper">Shop now</Link>
            <Link href="/about" className="btn btn-ink">Our story</Link>
          </div>
        </div>

        <div className="relative">
          <Link href={`/products/${shoe.slug}`} className="block">
            <Image
              key={shoe.slug}
              src={shoe.image}
              alt={shoe.name}
              width={1200}
              height={1500}
              preload={current === 0}
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="hero-shoe mx-auto h-[23rem] w-auto object-contain sm:h-[30rem] lg:-my-6 lg:h-[min(76svh,41rem)]"
            />
            <span className="flex flex-wrap items-baseline justify-center gap-x-4 text-2xl font-bold lg:justify-end">
              {shoe.name}
              <span className="font-medium">{priceLabel(shoe)}</span>
            </span>
          </Link>
          <div className="mt-3 flex items-center justify-center gap-2 lg:justify-end">
            {slides.map((slide, index) => (
              <button
                key={slide.slug}
                type="button"
                aria-label={`Show ${slide.name}`}
                aria-pressed={index === current}
                onClick={() => {
                  setCurrent(index);
                  setPaused(true);
                }}
                className="rounded-xl border-2 border-transparent transition-colors aria-pressed:border-ink"
              >
                <Image src={slide.image} alt="" width={64} height={80} className="h-16 w-13 object-contain" />
              </button>
            ))}
            <button
              type="button"
              className="ml-1 min-h-11 rounded-full bg-ink px-4 text-sm font-semibold text-paper motion-reduce:hidden"
              onClick={() => setPaused(!paused)}
            >
              {paused ? "Play" : "Pause"}
              <span className="sr-only"> slideshow</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
