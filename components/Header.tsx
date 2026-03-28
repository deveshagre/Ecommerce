"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          NovaCart
        </Link>
        <nav className="hidden gap-8 text-sm font-medium md:flex">
          <Link href="/" className="hover:text-sky-600">
            Home
          </Link>
          <Link href="/products" className="hover:text-sky-600">
            Products
          </Link>
          <Link href="/about" className="hover:text-sky-600">
            About
          </Link>
          <Link href="/contact" className="hover:text-sky-600">
            Contact
          </Link>
        </nav>
        <Link
          href="/cart"
          className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
        >
          Cart ({totalItems})
        </Link>
      </div>
    </header>
  );
}
