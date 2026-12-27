"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { openBag, useBag } from "@/lib/bag";

const shop = [
  { href: "/women", label: "Women" },
  { href: "/men", label: "Men" },
  { href: "/products", label: "All shoes" },
];
const more = [
  { href: "/about", label: "Our story" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  const count = useBag().reduce((total, { quantity }) => total + quantity, 0);

  const link = ({ href, label }) => (
    <li key={href}>
      <Link
        href={href}
        onClick={close}
        aria-current={pathname === href ? "page" : undefined}
        className="flex min-h-11 items-center decoration-brand decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline max-lg:min-h-16 max-lg:font-display max-lg:text-4xl"
      >
        {label}
      </Link>
    </li>
  );

  return (
    <header
      className="sticky top-0 z-20 bg-paper"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <div className="container-page grid h-20 grid-cols-[1fr_auto_1fr] items-center">
        <button
          type="button"
          className="min-h-11 justify-self-start lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav aria-label="Shop" className="hidden lg:block">
          <ul className="flex gap-9">{shop.map(link)}</ul>
        </nav>
        <Link href="/" onClick={close}>
          <Image src="/logo-orange.png" width={145} height={58} alt="Elan Fits home" preload className="h-auto w-30 sm:w-36" />
        </Link>
        <div className="flex items-center gap-9 justify-self-end">
          <nav aria-label="About Elan Fits" className="hidden lg:block">
            <ul className="flex gap-9">{more.map(link)}</ul>
          </nav>
          <button
            type="button"
            className="flex min-h-11 items-center gap-2"
            onClick={() => {
              close();
              openBag();
            }}
          >
            Cart
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ink px-1.5 text-paper text-sm font-medium tabular-nums">
              {count}
              <span className="sr-only"> items</span>
            </span>
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Menu"
        className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto bg-paper px-5 pt-6 sm:px-8 lg:hidden`}
      >
        <ul>{[...shop, ...more].map(link)}</ul>
      </nav>
    </header>
  );
}
