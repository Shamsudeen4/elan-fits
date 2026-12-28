"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroShoes, priceLabel, products } from "@/lib/site";
import ProductName from "./ProductName";

const slides = heroShoes.map((slug) => products.find((product) => product.slug === slug));
const count = slides.length;
const gap = 360 / (count - 1);
// Where the next shoe waits on the ring, in degrees clockwise from the right.
const start = 36;

// Shoe number `index` after `turn` steps. Place 0 is the big one in the middle,
// the rest stand evenly round the ring. Angles only ever count down, so every
// shoe travels round the circle and never jumps back across it.
function placeOf(index, turn) {
  const steps = index - turn;
  const place = ((steps % count) + count) % count;
  return { place, angle: start + (place - 1) * gap + 360 * Math.floor(steps / count) };
}

export default function Hero() {
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const shoe = slides[turn % count];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setTurn((now) => now + 1), 3500);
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

        <div className="mt-10 text-center text-ink-deep lg:mt-0">
          <div className="hero-ring">
            {slides.map((slide, index) => {
              const { place, angle } = placeOf(index, turn);
              return (
                <Link
                  key={slide.slug}
                  href={`/products/${slide.slug}`}
                  aria-label={place === 0 ? `See the ${slide.name}` : `Show ${slide.name}`}
                  data-current={place === 0}
                  className="hero-item"
                  style={{ "--angle": `${angle}deg` }}
                  onClick={(event) => {
                    if (place === 0) return;
                    event.preventDefault();
                    setTurn(turn + place);
                    setPaused(true);
                  }}
                >
                  <Image
                    src={slide.image}
                    alt={slide.name}
                    width={1200}
                    height={1500}
                    preload={index === 0}
                    loading={index === 0 ? undefined : "eager"}
                    sizes="(min-width: 1024px) 28vw, 60vw"
                    className="h-auto w-full"
                  />
                </Link>
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-center gap-5">
            <p className="text-xl font-bold leading-tight sm:text-2xl">
              <ProductName name={shoe.name} />
              <span className="mt-1 block font-medium">{priceLabel(shoe)}</span>
            </p>
            <button
              type="button"
              className="min-h-11 shrink-0 rounded-full bg-ink px-4 text-sm font-semibold text-paper motion-reduce:hidden"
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
