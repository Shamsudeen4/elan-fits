"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { priceLabel, products } from "@/lib/site";

const featured = products.filter((product) => product.featured);

export default function Featured() {
  const track = useRef(null);
  const move = (direction) => {
    const card = track.current.firstElementChild;
    track.current.scrollBy({
      left: direction * (card.offsetWidth + 24),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };
  const arrow = "grid size-12 place-items-center rounded-full bg-ink text-xl text-paper transition-colors hover:bg-brand hover:text-ink";

  return (
    <section className="bg-mist py-14 lg:py-20">
      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <h2 className="section-title">Featured Items</h2>
          <div className="flex gap-2">
            <button type="button" className={arrow} onClick={() => move(-1)}>
              <span aria-hidden="true">←</span>
              <span className="sr-only">Previous shoes</span>
            </button>
            <button type="button" className={arrow} onClick={() => move(1)}>
              <span aria-hidden="true">→</span>
              <span className="sr-only">Next shoes</span>
            </button>
          </div>
        </div>
        <ul ref={track} className="no-scrollbar relative flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 pt-28">
          {featured.map((product, index) => (
            <li
              key={product.slug}
              className={`relative flex w-[80%] shrink-0 snap-center flex-col items-center rounded-3xl px-5 pb-8 text-center sm:w-[46%] sm:snap-start lg:w-[calc((100%-3rem)/3)] ${
                index % 2 ? "bg-ink text-paper" : "bg-brand"
              }`}
            >
              <Image
                src={product.image}
                alt=""
                width={1200}
                height={1500}
                sizes="(min-width: 1024px) 28vw, 70vw"
                className="-mt-24 h-88 w-auto object-contain transition-transform duration-500 hover:-translate-y-2 motion-reduce:transition-none"
              />
              <h3 className="text-2xl font-bold leading-tight">{product.name}</h3>
              <p className="mb-6 mt-1 text-2xl font-medium">{priceLabel(product)}</p>
              <Link href={`/products/${product.slug}`} className={`btn mt-auto ${index % 2 ? "btn-light" : "btn-ink"}`}>
                Choose your size<span className="sr-only">: {product.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
