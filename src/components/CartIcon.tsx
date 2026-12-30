"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart";

export default function CartIcon({ className = "" }: { className?: string }) {
  const { totalCount, toggleCart } = useCart();

  return (
    <button
      type="button"
      onClick={toggleCart}
      aria-label={`السلة: ${totalCount}`}
      className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-brand-green-700/10 ${className}`}
    >
      <ShoppingCart className="h-6 w-6" />
      <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e57373] px-1 text-[11px] font-bold leading-none text-white">
        {totalCount}
      </span>
    </button>
  );
}
