"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroShoes, priceLabel, products } from "@/lib/site";
import ProductName from "./ProductName";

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
        className="hero-disc absolute left-1/2 top-[19rem] bottom-0 w-[150vw] -translate-x-1/2 rounded-t-[75vw] bg-brand sm:top-[22rem] lg:bottom-auto lg:left-[48%] lg:top-1/2 lg:rounded-full lg:size-[max(82vw,78rem)] lg:-translate-y-1/2 lg:translate-x-0"
      />
      <div className="container-page relative grid items-center pb-8 lg:min-h-[min(calc(100svh-7.5rem),52rem)] lg:grid-cols-[1.1fr_1fr] lg:pb-6">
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

        <div className="relative mt-4 grid text-ink-deep grid-cols-[auto_1fr] lg:mt-0 items-center gap-x-2 lg:gap-x-6">
          {/* Stock photo: pexels.com/photo/5622579 (free licence). Swap in your own when you have one. */}
          <Image
            src="/hero-woman.webp"
            alt="Smiling woman on a wooden stool, wearing flat black strappy sandals"
            width={585}
            height={2000}
            preload
            sizes="(min-width: 1024px) 16rem, 10rem"
            className="h-[29rem] w-auto sm:h-[38rem] lg:row-span-2 lg:-mb-4 lg:h-[min(82svh,48rem)]"
          />
          <Link href={`/products/${shoe.slug}`} className="block min-w-0 lg:self-end">
            <Image
              key={shoe.slug}
              src={shoe.image}
              alt={shoe.name}
              width={1200}
              height={1500}
              sizes="(min-width: 1024px) 28vw, 60vw"
              className="hero-shoe mx-auto h-auto w-full max-w-[24rem] object-contain"
            />
            <span className="block text-center text-xl font-bold leading-tight sm:text-2xl">
              <ProductName name={shoe.name} />
              <span className="mt-1 block font-medium">{priceLabel(shoe)}</span>
            </span>
          </Link>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-y-3 max-lg:col-span-2 lg:mt-2 lg:self-start">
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
                <Image src={slide.image} alt="" width={64} height={80} className="h-16 w-12 object-contain" />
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
