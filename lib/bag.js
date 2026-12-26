"use client";

import { useSyncExternalStore } from "react";
import { formatNaira, products, SIZE_UNSURE, sizes } from "./site";

// The bag lives in the shopper's own browser, so it survives a page reload.
// Each line is { id, slug, size, quantity }.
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
      .filter((line) => products.some(({ slug }) => slug === line?.slug))
      .map((line, index) => ({
        id: String(line.id ?? index),
        slug: line.slug,
        size: isSize(line.size) ? line.size : "",
        quantity: clamp(line.quantity),
      }));
  } catch {
    return EMPTY;
  }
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

const newLine = (slug, size = "", quantity = 1) => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  slug,
  size,
  quantity,
});

export function addToBag(slug, size, quantity) {
  const current = getLines();
  const existing = current.find(
    (line) => line.slug === slug && line.size === size,
  );
  if (existing) {
    updateLine(existing.id, { quantity: existing.quantity + quantity });
  } else {
    save([...current, newLine(slug, size, quantity)]);
  }
}

export function addAnotherSize(id) {
  save(
    getLines().flatMap((line) =>
      line.id === id ? [line, newLine(line.slug)] : [line],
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

function describe({ slug, size, quantity }) {
  const { name, price } = products.find((product) => product.slug === slug);
  const sizeText =
    !size || size === SIZE_UNSURE ? "size not sure yet" : `size ${size}`;
  const units = `${quantity} ${quantity === 1 ? "unit" : "units"}`;
  const cost = price === null ? "" : `, ${formatNaira(price * quantity)}`;
  return `${name}, ${sizeText}, ${units}${cost}`;
}

// The sum of the priced shoes, and whether any shoe still needs a price.
export function bagTotal(items) {
  const prices = items.map(({ slug, quantity }) => {
    const { price } = products.find((product) => product.slug === slug);
    return price === null ? null : price * quantity;
  });
  return {
    amount: prices.reduce((sum, price) => sum + (price ?? 0), 0),
    complete: !prices.includes(null),
  };
}

// The message shoppers send. It names each shoe, its size and the quantity.
export function interestMessage(items, { name = "", location = "" } = {}) {
  const order =
    items.length === 1
      ? [`Hello Elan Fits, I'm interested in the ${describe(items[0])}.`]
      : [
          "Hello Elan Fits, I'm interested in:",
          ...items.map((item, index) => `${index + 1}. ${describe(item)}`),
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
