"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();
  const shipping = items.length ? 10 : 0;
  const total = subtotal + shipping;

  const handleRemove = (id: string, name: string) => {
    removeFromCart(id);
    toast.success(`${name} removed from cart`);
  };

  return (
    <main className="animate-fade-in mx-auto w-full max-w-7xl px-6 py-8">
      <h1 className="text-3xl font-bold">Your Cart</h1>
      <p className="mt-1 text-sm text-muted">
        {items.length === 0 ? "Your cart is empty" : `${items.length} item${items.length > 1 ? "s" : ""} in your cart`}
      </p>

      {items.length === 0 ? (
        <div className="card mt-6 p-10 text-center">
          <ShoppingBag size={48} className="mx-auto text-muted" />
          <h2 className="mt-4 text-lg font-semibold">Your cart is empty</h2>
          <p className="mt-1 text-sm text-muted">Looks like you haven&apos;t added anything yet.</p>
          <Link href="/products" className="btn-primary mt-4">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <section className="space-y-3">
            {items.map((item) => (
              <article key={item.productId} className="card flex gap-4 p-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-surface-alt">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-semibold">{item.name}</h2>
                    <p className="text-sm text-muted">${item.price} each</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center overflow-hidden rounded-lg border border-border">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="px-2.5 py-1.5 text-muted transition-colors hover:bg-surface-alt hover:text-foreground"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="min-w-[2rem] text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="px-2.5 py-1.5 text-muted transition-colors hover:bg-surface-alt hover:text-foreground"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <p className="min-w-[3.5rem] text-right font-bold">${item.price * item.quantity}</p>
                    <button
                      onClick={() => handleRemove(item.productId, item.name)}
                      className="rounded-lg p-2 text-muted transition-colors hover:bg-red-50 hover:text-danger"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <aside className="card h-fit p-6">
            <h2 className="text-lg font-semibold">Order Summary</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="font-medium">${subtotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted">Shipping</span>
                <span className="font-medium">${shipping}</span>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-3 text-base font-bold">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
            <Link href="/checkout" className="btn-primary mt-6 w-full !py-3 text-base">
              Checkout <ArrowRight size={18} />
            </Link>
            <Link href="/products" className="mt-3 block text-center text-sm text-muted hover:text-primary">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}
