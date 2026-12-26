"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  addAnotherSize,
  BAG_ID,
  clearBag,
  MAX_QUANTITY,
  orderMessage,
  removeLine,
  updateLine,
  useBag,
} from "@/lib/bag";
import { products, whatsappLink } from "@/lib/site";

function Line({ line }) {
  const product = products.find(({ slug }) => slug === line.slug);
  const { id, size, quantity } = line;
  const step = "grid size-11 place-items-center text-lg disabled:opacity-40";
  return (
    <li className="flex gap-4 border-b border-line py-6">
      <div className="relative aspect-[3/4] w-20 shrink-0 self-start bg-mist">
        <Image src={product.image} alt="" fill sizes="80px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-sm text-muted">{product.price ?? "Ask for price"}</p>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <label className="w-28 text-sm">
            Shoe size
            <input
              className="field mt-1"
              value={size}
              maxLength={20}
              placeholder="e.g. 42"
              autoComplete="off"
              onChange={(event) => updateLine(id, { size: event.target.value })}
            />
          </label>
          <div
            role="group"
            aria-label={`Quantity of ${product.name}`}
            className="flex items-center border border-muted"
          >
            <button
              type="button"
              className={step}
              aria-label="One fewer"
              disabled={quantity <= 1}
              onClick={() => updateLine(id, { quantity: quantity - 1 })}
            >
              −
            </button>
            <span aria-live="polite" className="min-w-6 text-center tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              className={step}
              aria-label="One more"
              disabled={quantity >= MAX_QUANTITY}
              onClick={() => updateLine(id, { quantity: quantity + 1 })}
            >
              +
            </button>
          </div>
        </div>
        <div className="mt-2 flex gap-5 text-sm">
          <button type="button" className="min-h-11 underline underline-offset-4" onClick={() => addAnotherSize(id)}>
            Add another size
          </button>
          <button type="button" className="min-h-11 underline underline-offset-4" onClick={() => removeLine(id)}>
            Remove<span className="sr-only"> {product.name}</span>
          </button>
        </div>
      </div>
    </li>
  );
}

export default function Bag() {
  const bag = useBag();
  const dialog = useRef(null);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const close = () => dialog.current.close();
  const order = whatsappLink(orderMessage(bag, { name, location }));
  const missingSize = bag.some(({ size }) => !size.trim());

  return (
    <dialog
      ref={dialog}
      id={BAG_ID}
      aria-labelledby="bag-title"
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-white text-ink backdrop:bg-ink/50"
      onClick={(event) => event.target === dialog.current && close()}
    >
      <div className="flex min-h-full flex-col px-5 sm:px-8">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white py-4">
          <h2 id="bag-title" className="font-display text-3xl">
            Your bag
          </h2>
          <button type="button" className="min-h-11 text-sm font-semibold" onClick={close}>
            Close
          </button>
        </div>

        {bag.length === 0 ? (
          <div className="py-12">
            <p>Your bag is empty. Add a pair you like and it will show up here.</p>
            <Link href="/products" className="btn btn-ink mt-6" onClick={close}>
              See the collection
            </Link>
          </div>
        ) : (
          <>
            <ul>
              {bag.map((line) => (
                <Line key={line.id} line={line} />
              ))}
            </ul>
            <div className="mt-6 grid gap-4 text-sm">
              <label>
                Your name (optional)
                <input className="field mt-1" value={name} maxLength={80} autoComplete="name" onChange={(event) => setName(event.target.value)} />
              </label>
              <label>
                Delivery town or area (optional)
                <input className="field mt-1" value={location} maxLength={120} autoComplete="address-level2" onChange={(event) => setLocation(event.target.value)} />
              </label>
            </div>
            <div className="mt-6 pb-8">
              <p className="text-sm text-muted">
                {missingSize
                  ? "Some sizes are blank. You can add them now or tell us on WhatsApp."
                  : "WhatsApp opens with your order written out. We’ll reply to confirm the price and delivery."}
              </p>
              {order ? (
                <a href={order} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-4 w-full">
                  Send order on WhatsApp
                </a>
              ) : (
                <Link href="/contact" className="btn btn-ink mt-4 w-full" onClick={close}>
                  Contact us to order
                </Link>
              )}
              <div className="mt-2 flex justify-between text-sm">
                <button type="button" className="min-h-11 underline underline-offset-4" onClick={close}>
                  Keep shopping
                </button>
                <button type="button" className="min-h-11 underline underline-offset-4" onClick={clearBag}>
                  Empty bag
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
