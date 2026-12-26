"use client";

import { useSyncExternalStore } from "react";
import { products } from "./site";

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
        size: String(line.size ?? ""),
        quantity: clamp(line.quantity),
      }));
  } catch {
    return EMPTY;
  }
}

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

const newLine = (slug) => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  slug,
  size: "",
  quantity: 1,
});

export function addToBag(slug) {
  const current = getLines();
  const existing = current.find((line) => line.slug === slug);
  if (existing) updateLine(existing.id, { quantity: existing.quantity + 1 });
  else save([...current, newLine(slug)]);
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

export function orderMessage(bag, { name, location }) {
  const items = bag.map(({ slug, size, quantity }, index) => {
    const product = products.find((item) => item.slug === slug);
    return `${index + 1}. ${product.name}, size ${size.trim() || "to be confirmed"}, quantity ${quantity}`;
  });
  return [
    "Hello Elan Fits, I'd like to order:",
    ...items,
    ...(name.trim() || location.trim() ? [""] : []),
    ...(name.trim() ? [`Name: ${name.trim()}`] : []),
    ...(location.trim() ? [`Delivery to: ${location.trim()}`] : []),
  ].join("\n");
}
