"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { openBag, useBag } from "@/lib/bag";
import { contact, whatsappLink } from "@/lib/site";
import { BasketIcon } from "@/components/Icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/women", label: "Women" },
  { href: "/men", label: "Men" },
  { href: "/unisex", label: "Unisex" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  const count = useBag().reduce((total, { quantity }) => total + quantity, 0);
  const whatsapp = whatsappLink("Hello Elan Fits, I have a question.");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-ink text-sm text-paper">
        <div className="container-page flex min-h-10 items-center justify-between gap-6">
          <p>Handcrafted leather footwear</p>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center hover:underline">
              WhatsApp<span className="hidden sm:inline">&nbsp;{contact.whatsapp}</span>
            </a>
          )}
        </div>
      </div>
      <header
        className={`sticky top-0 z-20 transition-colors duration-300 ${
          pathname === "/" && !scrolled && !open ? "bg-transparent" : "bg-paper"
        }`}
        onKeyDown={(event) => event.key === "Escape" && close()}
      >
        <div className="container-page flex h-20 items-center justify-between gap-6">
          <Link href="/" onClick={close}>
            <Image src="/logo-orange.svg" width={151} height={56} alt="Elan Fits home" preload unoptimized className="w-32 lg:w-38" />
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-7 xl:gap-10">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    className="flex min-h-11 items-center text-[1.1875rem] font-medium text-ink-deep decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="relative grid size-12 place-items-center rounded-full bg-ink text-paper"
              onClick={() => {
                close();
                openBag();
              }}
            >
              <BasketIcon />
              <span className="sr-only">Cart {count} items</span>
              {count > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-paper px-1 text-xs font-bold text-ink tabular-nums ring-2 ring-ink"
                >
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              className="min-h-11 rounded-full bg-paper px-4 font-semibold lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
        <nav
          id="mobile-menu"
          aria-label="Menu"
          className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto bg-paper px-5 pt-4 sm:px-8 lg:hidden`}
        >
          <ul>
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={close}
                  aria-current={pathname === href ? "page" : undefined}
                  className="section-title flex min-h-16 items-center aria-[current=page]:text-muted"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
