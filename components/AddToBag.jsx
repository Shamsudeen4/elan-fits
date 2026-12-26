"use client";

import { addToBag, openBag } from "@/lib/bag";

export default function AddToBag({ product, className = "" }) {
  return (
    <button
      type="button"
      className={`btn btn-ink ${className}`}
      onClick={() => {
        addToBag(product.slug);
        openBag();
      }}
    >
      Add to bag<span className="sr-only">: {product.name}</span>
    </button>
  );
}
