"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { products } from "@/lib/site";

const slides = products.filter((product) => product.featured);

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (paused || reducedMotion.matches) return;
    const interval = setInterval(() => {
      setCurrent((previous) => (previous + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [paused]);

  // Choosing a photo also stops the slideshow so it stays on screen.
  const choose = (index) => {
    setCurrent(index);
    setPaused(true);
  };

  return (
    <section className="grid md:grid-cols-2">
      <div className="flex flex-col justify-center gap-6 px-5 py-14 sm:px-8 md:py-16 lg:gap-8 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        <h1 className="font-display text-5xl leading-[1.08] lg:text-6xl xl:text-7xl">
          Handcrafted leather footwear for all
        </h1>
        <p className="text-lg text-muted lg:text-xl">
          Timeless. Durable. Beautiful.
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/products" className="btn btn-ink">
            Shop the collection
          </Link>
          <Link href="/about" className="text-link">
            Our story
          </Link>
        </div>
        <div className="mt-4 flex gap-3 lg:mt-8">
          {slides.map((slide, index) => (
            <button
              key={slide.slug}
              type="button"
              onClick={() => choose(index)}
              aria-label={`Show ${slide.name}`}
              aria-pressed={index === current}
              className="border-b-2 border-transparent pb-2 aria-pressed:border-brand"
            >
              <span className="relative block h-20 w-15 bg-mist">
                <Image src={slide.image} alt="" fill sizes="60px" className="object-cover" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative aspect-[4/5] bg-mist md:aspect-auto md:min-h-[min(82vh,820px)]">
        {slides.map((slide, index) => (
          <Image
            key={slide.slug}
            src={slide.image}
            alt={slide.name}
            aria-hidden={index !== current}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            preload={index === 0}
            className={`object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between">
          <p className="bg-white px-5 py-3 text-sm font-medium">
            {slides[current].name}
          </p>
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="min-h-11 bg-white px-5 text-sm font-medium motion-reduce:hidden"
          >
            {paused ? "Play" : "Pause"}
            <span className="sr-only"> slideshow</span>
          </button>
        </div>
      </div>
    </section>
  );
}
