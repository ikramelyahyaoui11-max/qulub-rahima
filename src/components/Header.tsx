"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import CartIcon from "./CartIcon";
import CurrencySelector from "./CurrencySelector";
import { BRAND, NAV_LINKS } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open, close it on Escape,
  // and close it automatically if the screen grows past the mobile breakpoint.
  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mql = window.matchMedia("(min-width: 1280px)");
    const onBreakpointChange = () => {
      if (mql.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    mql.addEventListener("change", onBreakpointChange);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
      mql.removeEventListener("change", onBreakpointChange);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-brand-cream-100/95 backdrop-blur transition-shadow ${
        scrolled ? "border-black/10 shadow-[0_4px_20px_-8px_rgba(11,42,24,0.15)]" : "border-black/5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:px-8">
        <Link href="/" aria-label="الصفحة الرئيسية">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-4 xl:flex 2xl:gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={`/${link.href}`}
              className="whitespace-nowrap text-sm font-medium text-brand-green-900/80 transition-colors hover:text-brand-gold-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <CurrencySelector />
          <a
            href={`https://wa.me/${BRAND.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline whitespace-nowrap px-4 py-2 text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            واتساب
          </a>
          <Link href="/#products" className="btn-primary whitespace-nowrap px-5 py-2 text-sm">
            احجز الآن
          </Link>
          <CartIcon className="text-brand-green-900" />
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <CurrencySelector className="md:hidden" />
          <CartIcon className="text-brand-green-900 md:hidden" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-green-700/30 text-brand-green-900 xl:hidden"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <button
          type="button"
          aria-label="إغلاق القائمة"
          onClick={() => setOpen(false)}
          className="absolute inset-x-0 top-full z-40 h-[100dvh] bg-brand-green-950/30 backdrop-blur-[1px] xl:hidden"
        />
      )}

      <div
        className={`grid overflow-hidden border-t bg-brand-cream-100 transition-[grid-template-rows] duration-300 ease-out xl:hidden ${
          open ? "grid-rows-[1fr] border-black/5" : "invisible grid-rows-[0fr] border-transparent"
        }`}
      >
        <div className={`relative z-40 min-h-0 px-4 transition-[padding] duration-300 sm:px-6 ${open ? "py-4" : "py-0"}`}>
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={`/${link.href}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-brand-green-900/80 transition-colors active:bg-brand-cream-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href={`https://wa.me/${BRAND.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-outline px-4 py-3 text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              تواصل عبر واتساب
            </a>
            <Link
              href="/#products"
              onClick={() => setOpen(false)}
              className="btn-primary py-3 text-sm"
            >
              احجز الآن
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
