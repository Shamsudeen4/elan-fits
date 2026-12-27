"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  addAnotherSize,
  BAG_ID,
  bagTotal,
  clearBag,
  interestMessage,
  removeLine,
  updateLine,
  useBag,
} from "@/lib/bag";
import { formatNaira, priceLabel, products, whatsappLink } from "@/lib/site";
import { Quantity, SizeSelect } from "./OrderFields";
import ProductName from "./ProductName";

function Line({ line }) {
  const product = products.find(({ slug }) => slug === line.slug);
  const { id, fit, size, quantity } = line;
  return (
    <li className="flex gap-4 border-b border-line py-6">
      <div className="relative aspect-[4/5] w-24 shrink-0 self-start overflow-hidden rounded-xl bg-mist">
        <Image src={product.image} alt="" fill sizes="96px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="product-name"><ProductName name={product.name} /></h3>
        <p className="text-sm text-muted">
          {fit && `${fit}’s, `}
          {priceLabel(product, fit)}
        </p>
        <div className="mt-4 grid grid-cols-[1fr_auto] gap-3">
          <SizeSelect value={size} onChange={(value) => updateLine(id, { size: value })} />
          <Quantity
            value={quantity}
            name={product.name}
            onChange={(value) => updateLine(id, { quantity: value })}
          />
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
  const order = whatsappLink(interestMessage(bag, { name, location }));
  const total = bagTotal(bag);
  const missingSize = bag.some(({ size }) => !size);

  return (
    <dialog
      ref={dialog}
      id={BAG_ID}
      aria-labelledby="bag-title"
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-paper text-ink backdrop:bg-ink/60"
      onClick={(event) => event.target === dialog.current && close()}
    >
      <div className="flex min-h-full flex-col px-5 sm:px-8">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper py-4">
          <h2 id="bag-title" className="section-title !text-3xl">
            Your cart
          </h2>
          <button type="button" className="min-h-11 text-sm font-medium" onClick={close}>
            Close
          </button>
        </div>

        {bag.length === 0 ? (
          <div className="py-12">
            <p>Your cart is empty. Add a pair you like and it will show up here.</p>
            <Link href="/products" className="btn btn-brand mt-6" onClick={close}>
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
              {total.amount > 0 && (
                <div className="mb-4 border-b border-line pb-4">
                  <p className="flex justify-between text-lg font-medium">
                    <span>{total.complete ? "Total" : "Total so far"}</span>
                    <span>{formatNaira(total.amount)}</span>
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {total.complete
                      ? "Delivery is not included."
                      : "Delivery and shoes marked “Ask for price” are not included."}
                  </p>
                </div>
              )}
              <p className="text-sm text-muted">
                {missingSize
                  ? "Some sizes are blank. You can add them now or tell us on WhatsApp."
                  : "WhatsApp opens with your whole order written out. Just press send, and we’ll reply to confirm it."}
              </p>
              {order ? (
                <a href={order} target="_blank" rel="noopener noreferrer" className="btn btn-brand mt-4 w-full">
                  Check out on WhatsApp
                </a>
              ) : (
                <Link href="/contact" className="btn btn-brand mt-4 w-full" onClick={close}>
                  Contact us to order
                </Link>
              )}
              <div className="mt-2 flex justify-between text-sm">
                <button type="button" className="min-h-11 underline underline-offset-4" onClick={close}>
                  Keep shopping
                </button>
                <button type="button" className="min-h-11 underline underline-offset-4" onClick={clearBag}>
                  Empty cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
