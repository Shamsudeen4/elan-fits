"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { addToBag, interestMessage, openBag } from "@/lib/bag";
import { fitsOf, formatNaira, priceLabel, SIZE_UNSURE, sizes, whatsappLink } from "@/lib/site";
import { Quantity } from "./OrderFields";

function Choices({ legend, options, value, onChange, firstRef, errorId, className, render }) {
  const name = useId();
  return (
    <fieldset aria-describedby={errorId}>
      <legend className="mb-3 font-medium">{legend}</legend>
      <div className={className}>
        {options.map((option, index) => (
          <label
            key={option}
            className="flex min-h-12 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-muted px-1 py-2 text-center transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
          >
            <input
              ref={index === 0 ? firstRef : undefined}
              type="radio"
              name={name}
              className="sr-only"
              checked={value === option}
              onChange={() => onChange(option)}
            />
            {render(option)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function ProductOrder({ product }) {
  const fits = fitsOf(product);
  const [fit, setFit] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [missing, setMissing] = useState("");
  const firstFit = useRef(null);
  const firstSize = useRef(null);
  const errorId = useId();
  const item = { slug: product.slug, fit, size, quantity };
  const href = whatsappLink(interestMessage([item]));

  const isReady = () => {
    const needed = fits.length && !fit ? "fit" : !size ? "size" : "";
    setMissing(needed);
    if (needed) (needed === "fit" ? firstFit : firstSize).current.focus();
    return !needed;
  };
  const choose = (setter) => (value) => {
    setter(value);
    setMissing("");
  };

  return (
    <div className="mt-6">
      <p className="text-2xl" aria-live="polite">{priceLabel(product, fit)}</p>
      <div className="mt-8 grid gap-7">
        {fits.length > 0 && (
          <Choices
            legend="Women’s or men’s"
            options={fits}
            value={fit}
            onChange={choose(setFit)}
            firstRef={firstFit}
            errorId={missing === "fit" ? errorId : undefined}
            className="grid grid-cols-2 gap-2"
            render={(option) => `${option}’s, ${formatNaira(product.price[option])}`}
          />
        )}
        <Choices
          legend="Size (EU)"
          options={[...sizes, SIZE_UNSURE]}
          value={size}
          onChange={choose(setSize)}
          firstRef={firstSize}
          errorId={missing === "size" ? errorId : undefined}
          className="grid grid-cols-4 gap-2 sm:grid-cols-6"
          render={(option) => (option === SIZE_UNSURE ? "Not sure" : option)}
        />
        <div className="justify-self-start">
          <Quantity value={quantity} onChange={setQuantity} name={product.name} />
        </div>
      </div>
      <p id={errorId} role="alert" className="font-medium text-red-800">
        {missing && (
          <span className="block pt-5">
            {missing === "fit"
              ? "Choose women’s or men’s first."
              : "Choose a size first, or pick “Not sure”."}
          </span>
        )}
      </p>
      <button
        type="button"
        className="btn btn-brand mt-7 w-full"
        onClick={() => {
          if (!isReady()) return;
          addToBag(item);
          openBag();
        }}
      >
        Add to cart
      </button>
      <p className="mt-3 text-center">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
            onClick={(event) => !isReady() && event.preventDefault()}
          >
            Or order just this pair on WhatsApp
          </a>
        ) : (
          <Link href="/contact" className="text-link">Contact us to order</Link>
        )}
      </p>
    </div>
  );
}
