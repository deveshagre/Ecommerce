"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const shipping = items.length ? 10 : 0;
  const total = subtotal + shipping;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!items.length) {
      return;
    }
    const generatedOrderId = `NV-${Date.now().toString().slice(-8)}`;
    setOrderId(generatedOrderId);
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <main className="mx-auto w-full max-w-3xl px-6 py-12">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
          <h1 className="text-3xl font-bold text-emerald-900">Order placed successfully</h1>
          <p className="mt-2 text-emerald-800">
            Thank you for shopping with NovaCart. Your order confirmation has been generated.
          </p>
          <p className="mt-1 text-sm font-medium text-emerald-900">Order ID: {orderId}</p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-full bg-emerald-700 px-5 py-2 text-sm font-semibold text-white"
          >
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-8">
      <h1 className="text-3xl font-bold">Checkout</h1>
      {!items.length ? (
        <p className="mt-4 text-slate-600">
          Your cart is empty. <Link href="/products">Add products</Link> before checkout.
        </p>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
          <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-xl font-semibold">Shipping Details</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <input required placeholder="First name" className="rounded-lg border border-slate-300 px-3 py-2" />
              <input required placeholder="Last name" className="rounded-lg border border-slate-300 px-3 py-2" />
              <input
                required
                type="email"
                placeholder="Email"
                className="rounded-lg border border-slate-300 px-3 py-2 md:col-span-2"
              />
              <input required placeholder="Address" className="rounded-lg border border-slate-300 px-3 py-2 md:col-span-2" />
              <input required placeholder="City" className="rounded-lg border border-slate-300 px-3 py-2" />
              <input
                required
                placeholder="ZIP Code"
                pattern="[0-9]{4,10}"
                title="Enter a valid ZIP code"
                className="rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
            <h2 className="mt-6 text-xl font-semibold">Payment</h2>
            <div className="mt-4 grid gap-4">
              <input
                required
                placeholder="Card number"
                inputMode="numeric"
                pattern="[0-9]{16}"
                title="Card number must be 16 digits"
                className="rounded-lg border border-slate-300 px-3 py-2"
              />
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  required
                  placeholder="MM/YY"
                  pattern="(0[1-9]|1[0-2])\/[0-9]{2}"
                  title="Use MM/YY format"
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
                <input
                  required
                  placeholder="CVV"
                  inputMode="numeric"
                  pattern="[0-9]{3,4}"
                  title="CVV must be 3 or 4 digits"
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 rounded-lg bg-sky-600 px-4 py-3 font-semibold text-white hover:bg-sky-500"
            >
              Place Order
            </button>
          </form>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-semibold">Order Summary</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Shipping</span>
                <span>${shipping}</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-semibold">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
