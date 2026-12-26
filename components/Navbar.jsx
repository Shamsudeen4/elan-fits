"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { openBag, useBag } from "@/lib/bag";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  const count = useBag().reduce((total, { quantity }) => total + quantity, 0);

  return (
    <header
      className="sticky top-0 z-20 border-b border-line bg-white"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 py-4">
        <Link href="/" onClick={close}>
          <Image src="/logo.png" width={145} height={58} alt="Elan Fits home" preload />
        </Link>
        <div className="flex items-center gap-5 md:order-last">
          <button
            type="button"
            className="flex min-h-11 items-center gap-2 text-sm font-semibold"
            onClick={() => {
              close();
              openBag();
            }}
          >
            Bag
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-brand px-1.5 text-xs tabular-nums">
              {count}
              <span className="sr-only"> items</span>
            </span>
          </button>
          <button
            type="button"
            className="min-h-11 text-sm font-semibold md:hidden"
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <nav
          id="main-menu"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} w-full pt-4 md:block md:w-auto md:pt-0`}
        >
          <ul className="flex flex-col md:flex-row md:items-center md:gap-10">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={close}
                  aria-current={pathname === href ? "page" : undefined}
                  className="block py-3 text-sm font-medium decoration-brand decoration-[3px] underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
