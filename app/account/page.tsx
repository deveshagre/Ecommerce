"use client";

import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { User, Package, LogOut, Shield, Mail, Calendar } from "lucide-react";

export default function AccountPage() {
  const { user, isAdmin, logout, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </main>
    );
  }

  return (
    <main className="animate-fade-in mx-auto w-full max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">My Account</h1>

      <div className="card mt-6 p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary text-2xl font-bold text-white">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted">
              <span className="flex items-center gap-1"><Mail size={14} /> {user.email}</span>
              <span className="flex items-center gap-1">
                <Calendar size={14} /> Joined {new Date(user.createdAt).toLocaleDateString()}
              </span>
            </div>
            {isAdmin && (
              <span className="badge badge-primary mt-2 flex items-center gap-1">
                <Shield size={12} /> Admin
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Link href="/account/orders" className="card flex items-center gap-4 p-5 transition-all hover:border-primary">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Package size={24} />
          </div>
          <div>
            <p className="font-semibold">My Orders</p>
            <p className="text-sm text-muted">View order history & tracking</p>
          </div>
        </Link>

        {isAdmin && (
          <Link href="/admin" className="card flex items-center gap-4 p-5 transition-all hover:border-primary">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <Shield size={24} />
            </div>
            <div>
              <p className="font-semibold">Admin Dashboard</p>
              <p className="text-sm text-muted">Manage products, orders & users</p>
            </div>
          </Link>
        )}
      </div>

      <button
        onClick={() => { logout(); router.push("/"); }}
        className="btn-danger mt-8"
      >
        <LogOut size={16} /> Sign Out
      </button>
    </main>
  );
}
