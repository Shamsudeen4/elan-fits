"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { addToBag, interestMessage, openBag } from "@/lib/bag";
import { whatsappLink } from "@/lib/site";
import { Quantity, SizeSelect } from "./OrderFields";

export default function ProductOrder({ product }) {
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [missing, setMissing] = useState(false);
  const select = useRef(null);
  const errorId = useId();
  const href = whatsappLink(interestMessage([{ slug: product.slug, size, quantity }]));

  const hasSize = () => {
    if (size) return true;
    setMissing(true);
    select.current.focus();
    return false;
  };

  return (
    <div className="mt-auto pt-4">
      <div className="grid grid-cols-[1fr_auto] gap-3">
        <SizeSelect
          selectRef={select}
          value={size}
          invalid={missing}
          describedBy={missing ? errorId : undefined}
          onChange={(value) => {
            setSize(value);
            setMissing(false);
          }}
        />
        <Quantity value={quantity} onChange={setQuantity} name={product.name} />
      </div>
      <p id={errorId} role="alert" className="text-sm font-medium text-red-700">
        {missing && <span className="block pt-2">Choose a size first, or pick “Not sure”.</span>}
      </p>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-brand mt-4 w-full"
          onClick={(event) => !hasSize() && event.preventDefault()}
        >
          Order on WhatsApp<span className="sr-only">: {product.name}</span>
        </a>
      ) : (
        <Link href="/contact" className="btn btn-brand mt-4 w-full">
          Contact us to order<span className="sr-only">: {product.name}</span>
        </Link>
      )}
      <button
        type="button"
        className="btn btn-outline mt-2 w-full"
        onClick={() => {
          if (!hasSize()) return;
          addToBag(product.slug, size, quantity);
          openBag();
        }}
      >
        Add to bag<span className="sr-only">: {product.name}</span>
      </button>
    </div>
  );
}
