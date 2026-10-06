"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { hotel, navLinks } from "@/data";
import { SECTION } from "@/constants/sections";
import { sectionHref } from "@/lib/sections";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    // Move focus into the menu when it opens.
    document.querySelector<HTMLElement>("#mobile-menu a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid ? "bg-background/95 text-ink shadow-sm backdrop-blur" : "bg-transparent text-white"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8"
      >
        <a href={sectionHref(SECTION.top)} className="font-serif text-xl tracking-tight md:text-2xl">
          {hotel.name}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm font-medium opacity-90 transition hover:opacity-100">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={sectionHref(SECTION.booking)}
              className="rounded-full bg-clay px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-clay/90"
            >
              Book Now
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-stone bg-background px-5 pb-6 pt-2 text-ink md:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-stone py-4 text-lg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={sectionHref(SECTION.booking)}
            onClick={() => setOpen(false)}
            className="mt-5 block rounded-full bg-clay py-3 text-center font-semibold text-white"
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  );
}
