"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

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

  return (
    <header
      className="sticky top-0 z-20 bg-white"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 py-4">
        <Link href="/" onClick={close}>
          <Image src="/logo.png" width={145} height={58} alt="Elan Fits home" preload />
        </Link>
        <button
          type="button"
          className="btn border-ink md:hidden"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="main-menu"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} w-full pt-4 md:block md:w-auto md:pt-0`}
        >
          <ul className="flex flex-col md:flex-row md:items-center md:gap-8">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={close}
                  aria-current={pathname === href ? "page" : undefined}
                  className="block py-3 font-semibold decoration-brand decoration-[3px] underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/products" className="btn btn-brand max-md:hidden">
          Shop Now
        </Link>
      </div>
    </header>
  );
}
