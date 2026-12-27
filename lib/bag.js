"use client";

import { useSyncExternalStore } from "react";
import { fitsOf, formatNaira, priceOf, products, productUrl, SIZE_UNSURE, sizes } from "./site";

// The bag lives in the shopper's own browser, so it survives a page reload.
// Each line is { id, slug, fit, size, quantity }. fit is "Women" or "Men" for a
// shoe priced separately for each, otherwise "".
const KEY = "elan-fits-bag";
const EMPTY = [];
export const MAX_QUANTITY = 20;

let lines = null;
const listeners = new Set();

function read() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY));
    if (!Array.isArray(saved)) return EMPTY;
    return saved
      .filter((line) => isSold(line))
      .map((line, index) => ({
        id: String(line.id ?? index),
        slug: line.slug,
        fit: line.fit ?? "",
        size: isSize(line.size) ? line.size : "",
        quantity: clamp(line.quantity),
      }));
  } catch {
    return EMPTY;
  }
}

function isSold(line) {
  const product = products.find(({ slug }) => slug === line?.slug);
  if (!product) return false;
  const fits = fitsOf(product);
  return fits.length ? fits.includes(line.fit) : !line.fit;
}

const isSize = (size) => sizes.includes(size) || size === SIZE_UNSURE;

function clamp(quantity) {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(Number(quantity)) || 1));
}

function getLines() {
  lines ??= read();
  return lines;
}

function save(next) {
  lines = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked; the bag still works until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  const onStorage = (event) => {
    if (event.key !== KEY && event.key !== null) return;
    lines = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useBag() {
  return useSyncExternalStore(subscribe, getLines, () => EMPTY);
}

const newLine = (slug, fit, size = "", quantity = 1) => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  slug,
  fit,
  size,
  quantity,
});

export function addToBag({ slug, fit, size, quantity }) {
  const current = getLines();
  const existing = current.find(
    (line) =>
      line.slug === slug && line.fit === fit && line.size === size,
  );
  if (existing) {
    updateLine(existing.id, { quantity: existing.quantity + quantity });
  } else {
    save([...current, newLine(slug, fit, size, quantity)]);
  }
}

export function addAnotherSize(id) {
  save(
    getLines().flatMap((line) =>
      line.id === id ? [line, newLine(line.slug, line.fit)] : [line],
    ),
  );
}

export function updateLine(id, changes) {
  save(
    getLines().map((line) =>
      line.id === id
        ? {
            ...line,
            ...changes,
            quantity: clamp(changes.quantity ?? line.quantity),
          }
        : line,
    ),
  );
}

export function removeLine(id) {
  save(getLines().filter((line) => line.id !== id));
}

export function clearBag() {
  save(EMPTY);
}

export const BAG_ID = "bag";

export function openBag() {
  const dialog = document.getElementById(BAG_ID);
  if (!dialog.open) dialog.showModal();
}

function describe({ slug, fit, size, quantity }) {
  const product = products.find((item) => item.slug === slug);
  const price = priceOf(product, fit);
  const name = fit ? `${product.name} (${fit.toLowerCase()}'s)` : product.name;
  const sizeText =
    !size || size === SIZE_UNSURE ? "size not sure yet" : `size ${size}`;
  const units = `${quantity} ${quantity === 1 ? "unit" : "units"}`;
  const cost = price === null ? "" : `, ${formatNaira(price * quantity)}`;
  return `${name}, ${sizeText}, ${units}${cost}`;
}

// The sum of the priced shoes, and whether any shoe still needs a price.
export function bagTotal(items) {
  const prices = items.map(({ slug, fit, quantity }) => {
    const price = priceOf(products.find((product) => product.slug === slug), fit);
    return price === null ? null : price * quantity;
  });
  return {
    amount: prices.reduce((sum, price) => sum + (price ?? 0), 0),
    complete: !prices.includes(null),
  };
}

// The message shoppers send. It names each shoe, its size and the quantity, and
// links to it. A site cannot attach a photo on WhatsApp, but WhatsApp shows the
// picture for the first link.
export function interestMessage(items, { name = "", location = "" } = {}) {
  const order =
    items.length === 1
      ? [
          `Hello Elan Fits, I'm interested in the ${describe(items[0])}.`,
          productUrl(items[0].slug),
        ]
      : [
          "Hello Elan Fits, I'm interested in:",
          ...items.map((item, index) => `${index + 1}. ${describe(item)}\n${productUrl(item.slug)}`),
        ];
  const total = bagTotal(items);
  if (items.length > 1 && total.amount > 0) {
    order.push(
      total.complete
        ? `Total: ${formatNaira(total.amount)}`
        : `Total so far: ${formatNaira(total.amount)}, plus the shoes without a price`,
    );
  }
  const details = [
    name.trim() && `Name: ${name.trim()}`,
    location.trim() && `Delivery to: ${location.trim()}`,
  ].filter(Boolean);
  return [...order, ...(details.length ? ["", ...details] : [])].join("\n");
}
