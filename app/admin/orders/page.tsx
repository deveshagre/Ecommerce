"use client";

import AdminGuard from "@/components/AdminGuard";
import { OrderStore } from "@/lib/db";
import { Order, OrderStatus } from "@/lib/types";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Package, Truck, CheckCircle2, XCircle } from "lucide-react";
import toast from "react-hot-toast";

const statusFlow: OrderStatus[] = ["pending", "confirmed", "shipped", "delivered"];
const statusConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  pending: { icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
  confirmed: { icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
  shipped: { icon: Truck, color: "text-indigo-600", bg: "bg-indigo-50" },
  delivered: { icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
  cancelled: { icon: XCircle, color: "text-red-600", bg: "bg-red-50" },
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  const reload = () => setOrders(OrderStore.getAll());
  useEffect(reload, []);

  const updateStatus = (id: string, status: OrderStatus) => {
    OrderStore.updateStatus(id, status);
    reload();
    toast.success(`Order ${id} updated to ${status}`);
  };

  return (
    <AdminGuard>
      <main className="animate-fade-in mx-auto w-full max-w-7xl px-6 py-8">
        <Link href="/admin" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-primary">
          <ArrowLeft size={14} /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold">Orders ({orders.length})</h1>

        {orders.length === 0 ? (
          <div className="card mt-6 p-10 text-center">
            <Package size={48} className="mx-auto text-muted" />
            <h2 className="mt-4 text-lg font-semibold">No orders yet</h2>
            <p className="mt-1 text-sm text-muted">Orders will appear here once customers place them.</p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {orders.map((order) => {
              const cfg = statusConfig[order.status] ?? statusConfig.pending;
              const StatusIcon = cfg.icon;
              return (
                <div key={order.id} className="card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">Order #{order.id}</p>
                      <p className="text-xs text-muted">
                        {order.userName} ({order.userEmail}) ·{" "}
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${cfg.bg} ${cfg.color}`}>
                      <StatusIcon size={14} /> {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </div>
                  </div>

                  <div className="mt-3 space-y-1">
                    {order.items.map((item) => (
                      <div key={item.productId} className="flex items-center justify-between text-sm">
                        <span>{item.name} × {item.quantity}</span>
                        <span className="font-medium">${item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                    <span className="text-lg font-bold">${order.total}</span>
                    <div className="flex flex-wrap gap-2">
                      {statusFlow.map((s) => (
                        <button
                          key={s}
                          onClick={() => updateStatus(order.id, s)}
                          disabled={order.status === s}
                          className={`rounded-lg px-3 py-1 text-xs font-medium transition-all ${
                            order.status === s
                              ? "bg-primary text-white"
                              : "bg-surface-alt text-muted hover:bg-surface hover:text-foreground"
                          }`}
                        >
                          {s.charAt(0).toUpperCase() + s.slice(1)}
                        </button>
                      ))}
                      <button
                        onClick={() => updateStatus(order.id, "cancelled")}
                        disabled={order.status === "cancelled"}
                        className="rounded-lg bg-red-50 px-3 py-1 text-xs font-medium text-danger hover:bg-red-100"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </AdminGuard>
  );
}
