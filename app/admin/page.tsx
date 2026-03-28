"use client";

import AdminGuard from "@/components/AdminGuard";
import Link from "next/link";
import { ProductStore, OrderStore, UserStore } from "@/lib/db";
import { useEffect, useState } from "react";
import { Package, ShoppingCart, Users, DollarSign, ArrowRight } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0, revenue: 0 });

  useEffect(() => {
    const orders = OrderStore.getAll();
    setStats({
      products: ProductStore.getAll().length,
      orders: orders.length,
      users: UserStore.getAll().length,
      revenue: orders.reduce((sum, o) => sum + o.total, 0),
    });
  }, []);

  const cards = [
    { label: "Products", value: stats.products, icon: Package, color: "bg-indigo-100 text-indigo-600", href: "/admin/products" },
    { label: "Orders", value: stats.orders, icon: ShoppingCart, color: "bg-amber-100 text-amber-600", href: "/admin/orders" },
    { label: "Users", value: stats.users, icon: Users, color: "bg-emerald-100 text-emerald-600", href: "/admin/users" },
    { label: "Revenue", value: `$${stats.revenue}`, icon: DollarSign, color: "bg-pink-100 text-pink-600", href: "/admin/orders" },
  ];

  return (
    <AdminGuard>
      <main className="animate-fade-in mx-auto w-full max-w-7xl px-6 py-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-muted">Manage your store from one place.</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <Link key={card.label} href={card.href} className="card p-5 transition-all hover:border-primary">
              <div className="flex items-center justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.color}`}>
                  <card.icon size={22} />
                </div>
                <ArrowRight size={16} className="text-muted" />
              </div>
              <p className="mt-4 text-2xl font-bold">{card.value}</p>
              <p className="text-sm text-muted">{card.label}</p>
            </Link>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Link href="/admin/products" className="btn-primary w-full">
            <Package size={18} /> Manage Products
          </Link>
          <Link href="/admin/orders" className="btn-primary w-full">
            <ShoppingCart size={18} /> Manage Orders
          </Link>
          <Link href="/admin/users" className="btn-primary w-full">
            <Users size={18} /> Manage Users
          </Link>
        </div>
      </main>
    </AdminGuard>
  );
}
