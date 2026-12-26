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
    }, 4000);
    return () => clearInterval(interval);
  }, [paused]);

  // Choosing a photo also stops the slideshow so it stays on screen.
  const choose = (index) => {
    setCurrent(index);
    setPaused(true);
  };

  return (
    <section className="bg-brand">
      <div className="container-page grid items-center gap-10 py-12 md:grid-cols-2 lg:min-h-[85vh] lg:py-16">
        <div className="flex flex-col items-start gap-6 lg:gap-8">
          <h1 className="font-display text-6xl leading-[0.9] text-white sm:text-7xl lg:text-8xl">
            Handcrafted Leather Footwear for All
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl">
            Timeless. Durable. Beautiful.
          </p>
          <Link href="/products" className="btn btn-light text-xl">
            Shop Now
          </Link>
        </div>

        <div className="flex flex-col items-center gap-5 lg:flex-row-reverse lg:justify-start lg:gap-10">
          <div className="relative aspect-[3/4] w-full max-w-[440px] overflow-hidden rounded-[20px] border-4 border-white">
            {slides.map((slide, index) => (
              <Image
                key={slide.slug}
                src={slide.image}
                alt={slide.name}
                aria-hidden={index !== current}
                fill
                sizes="(min-width: 480px) 440px, 100vw"
                preload={index === 0}
                className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${
                  index === current ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              className="absolute bottom-3 right-3 min-h-11 rounded-[10px] bg-white px-4 text-sm font-semibold motion-reduce:hidden"
            >
              {paused ? "Play" : "Pause"}
              <span className="sr-only"> slideshow</span>
            </button>
          </div>
          <div className="flex gap-2 sm:gap-4 lg:flex-col lg:gap-6">
            {slides.map((slide, index) => (
              <button
                key={slide.slug}
                type="button"
                onClick={() => choose(index)}
                aria-label={`Show ${slide.name}`}
                aria-pressed={index === current}
                className="relative size-16 overflow-hidden rounded-full border-[3px] border-white aria-pressed:border-ink lg:size-20 lg:odd:-translate-x-4"
              >
                <Image src={slide.image} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
