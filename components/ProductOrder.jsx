"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { addToBag, interestMessage, openBag } from "@/lib/bag";
import { fitsOf, formatNaira, whatsappLink } from "@/lib/site";
import { Quantity, SizeSelect } from "./OrderFields";

export default function ProductOrder({ product }) {
  const fits = fitsOf(product);
  const [fit, setFit] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [missing, setMissing] = useState("");
  const select = useRef(null);
  const firstFit = useRef(null);
  const errorId = useId();
  const item = { slug: product.slug, fit, size, quantity };
  const href = whatsappLink(interestMessage([item]));

  const isReady = () => {
    const needed = fits.length && !fit ? "fit" : !size ? "size" : "";
    setMissing(needed);
    if (needed) (needed === "fit" ? firstFit : select).current.focus();
    return !needed;
  };

  return (
    <div className="mt-auto pt-4">
      {fits.length > 0 && (
        <fieldset className="mb-3" aria-describedby={missing === "fit" ? errorId : undefined}>
          <legend className="sr-only">Women’s or men’s</legend>
          <div className="grid grid-cols-2 gap-3">
            {fits.map((option, index) => (
              <label
                key={option}
                className="cursor-pointer border border-muted p-2.5 text-sm has-checked:border-ink has-checked:bg-brand has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
              >
                <input
                  ref={index === 0 ? firstFit : undefined}
                  type="radio"
                  name={`${errorId}-fit`}
                  className="sr-only"
                  checked={fit === option}
                  onChange={() => {
                    setFit(option);
                    setMissing("");
                  }}
                />
                <span className="block font-medium">{option}’s</span>
                <span className="block font-semibold">{formatNaira(product.price[option])}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="grid grid-cols-[1fr_auto] gap-3">
        <SizeSelect
          selectRef={select}
          value={size}
          invalid={missing === "size"}
          describedBy={missing === "size" ? errorId : undefined}
          onChange={(value) => {
            setSize(value);
            setMissing("");
          }}
        />
        <Quantity value={quantity} onChange={setQuantity} name={product.name} />
      </div>
      <p id={errorId} role="alert" className="text-sm font-medium text-red-700">
        {missing && (
          <span className="block pt-2">
            {missing === "fit"
              ? "Choose women’s or men’s first."
              : "Choose a size first, or pick “Not sure”."}
          </span>
        )}
      </p>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-brand mt-4 w-full"
          onClick={(event) => !isReady() && event.preventDefault()}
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
          if (!isReady()) return;
          addToBag(item);
          openBag();
        }}
      >
        Add to bag<span className="sr-only">: {product.name}</span>
      </button>
    </div>
  );
}
