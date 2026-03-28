"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { useAuth } from "@/components/AuthProvider";
import { OrderStore } from "@/lib/db";
import { CheckCircle2, CreditCard, MapPin, ArrowRight, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const shipping = items.length ? 10 : 0;
  const total = subtotal + shipping;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!items.length) return;

    if (!user) {
      toast.error("Please sign in to place an order");
      router.push("/login");
      return;
    }

    const fd = new FormData(e.currentTarget);
    const order = OrderStore.create({
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      items: items.map((i) => ({
        productId: i.productId,
        name: i.name,
        price: i.price,
        image: i.image,
        quantity: i.quantity,
      })),
      subtotal,
      shipping,
      total,
      status: "pending",
      shippingAddress: {
        firstName: fd.get("firstName") as string,
        lastName: fd.get("lastName") as string,
        email: fd.get("email") as string,
        address: fd.get("address") as string,
        city: fd.get("city") as string,
        zip: fd.get("zip") as string,
      },
    });

    setOrderId(order.id);
    setPlaced(true);
    clearCart();
    toast.success("Order placed successfully!");
  };

  if (placed) {
    return (
      <main className="animate-fade-in mx-auto flex w-full max-w-lg flex-1 items-center px-6 py-12">
        <div className="card w-full p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle2 size={32} className="text-emerald-600" />
          </div>
          <h1 className="mt-4 text-2xl font-bold">Order Confirmed!</h1>
          <p className="mt-2 text-muted">
            Thank you for shopping with NovaCart. Your order is being processed.
          </p>
          <p className="mt-2 text-sm font-semibold">Order ID: {orderId}</p>
          <div className="mt-6 flex flex-col gap-2">
            <Link href="/account/orders" className="btn-primary w-full">
              View My Orders
            </Link>
            <Link href="/products" className="btn-secondary w-full">
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="animate-fade-in mx-auto w-full max-w-7xl px-6 py-8">
      <h1 className="text-3xl font-bold">Checkout</h1>

      {!items.length ? (
        <div className="card mt-6 p-10 text-center">
          <ShoppingBag size={48} className="mx-auto text-muted" />
          <h2 className="mt-4 text-lg font-semibold">Nothing to checkout</h2>
          <p className="mt-1 text-sm text-muted">Add products to your cart before checking out.</p>
          <Link href="/products" className="btn-primary mt-4">Browse Products</Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
            {!user && (
              <div className="card flex items-center justify-between p-4">
                <p className="text-sm text-muted">Sign in for a better checkout experience</p>
                <Link href="/login" className="btn-primary text-sm">Sign In</Link>
              </div>
            )}

            {/* Shipping */}
            <div className="card p-5">
              <div className="flex items-center gap-2 text-lg font-semibold">
                <MapPin size={20} className="text-primary" /> Shipping Details
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <input name="firstName" required placeholder="First name" className="input" />
                <input name="lastName" required placeholder="Last name" className="input" />
                <input name="email" type="email" required placeholder="Email" className="input sm:col-span-2" defaultValue={user?.email ?? ""} />
                <input name="address" required placeholder="Address" className="input sm:col-span-2" />
                <input name="city" required placeholder="City" className="input" />
                <input name="zip" required placeholder="ZIP Code" pattern="[0-9]{4,10}" title="Enter a valid ZIP code" className="input" />
              </div>
            </div>

            {/* Payment */}
            <div className="card p-5">
              <div className="flex items-center gap-2 text-lg font-semibold">
                <CreditCard size={20} className="text-primary" /> Payment Details
              </div>
              <p className="mt-1 text-xs text-muted">(Demo mode — no real payment processed)</p>
              <div className="mt-4 grid gap-4">
                <input required placeholder="Card number" inputMode="numeric" pattern="[0-9]{16}" title="16 digits" className="input" />
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="MM/YY" pattern="(0[1-9]|1[0-2])\/[0-9]{2}" title="MM/YY format" className="input" />
                  <input required placeholder="CVV" inputMode="numeric" pattern="[0-9]{3,4}" title="3-4 digits" className="input" />
                </div>
              </div>
            </div>
          </form>

          {/* Sidebar */}
          <aside className="card h-fit p-6">
            <h2 className="text-lg font-semibold">Order Summary</h2>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div key={item.productId} className="flex items-center justify-between text-sm">
                  <span>{item.name} <span className="text-muted">× {item.quantity}</span></span>
                  <span className="font-medium">${item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted">Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted">Shipping</span>
                <span>${shipping}</span>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-3 text-base font-bold">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
            <button type="submit" form="checkout-form" className="btn-primary mt-6 w-full !py-3 text-base">
              Place Order <ArrowRight size={18} />
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}
