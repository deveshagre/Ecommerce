"use client";

import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { OrderStore } from "@/lib/db";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Order } from "@/lib/types";
import { Package, ArrowLeft, Clock, Truck, CheckCircle2, XCircle } from "lucide-react";

const statusConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  pending: { icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
  confirmed: { icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
  shipped: { icon: Truck, color: "text-indigo-600", bg: "bg-indigo-50" },
  delivered: { icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
  cancelled: { icon: XCircle, color: "text-red-600", bg: "bg-red-50" },
};

export default function OrdersPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!loading && !user) { router.replace("/login"); return; }
    if (user) setOrders(OrderStore.getByUser(user.id));
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </main>
    );
  }

  return (
    <main className="animate-fade-in mx-auto w-full max-w-4xl px-6 py-10">
      <Link href="/account" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-primary">
        <ArrowLeft size={14} /> Back to Account
      </Link>
      <h1 className="text-3xl font-bold">My Orders</h1>

      {orders.length === 0 ? (
        <div className="card mt-6 p-10 text-center">
          <Package size={48} className="mx-auto text-muted" />
          <h2 className="mt-4 text-lg font-semibold">No orders yet</h2>
          <p className="mt-1 text-sm text-muted">Start shopping to see your orders here.</p>
          <Link href="/products" className="btn-primary mt-4">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => {
            const cfg = statusConfig[order.status] ?? statusConfig.pending;
            const StatusIcon = cfg.icon;
            return (
              <div key={order.id} className="card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-muted">Order #{order.id}</p>
                    <p className="text-xs text-muted">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${cfg.bg} ${cfg.color}`}>
                    <StatusIcon size={14} /> {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {order.items.map((item) => (
                    <div key={item.productId} className="flex items-center justify-between text-sm">
                      <span>
                        {item.name} <span className="text-muted">× {item.quantity}</span>
                      </span>
                      <span className="font-medium">${item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                  <span className="text-sm text-muted">Total</span>
                  <span className="text-lg font-bold">${order.total}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
