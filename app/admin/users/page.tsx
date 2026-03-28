"use client";

import AdminGuard from "@/components/AdminGuard";
import { UserStore } from "@/lib/db";
import { User } from "@/lib/types";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Users, Shield, User as UserIcon } from "lucide-react";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    setUsers(UserStore.getAll());
  }, []);

  return (
    <AdminGuard>
      <main className="animate-fade-in mx-auto w-full max-w-7xl px-6 py-8">
        <Link href="/admin" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-primary">
          <ArrowLeft size={14} /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold">Users ({users.length})</h1>

        {users.length === 0 ? (
          <div className="card mt-6 p-10 text-center">
            <Users size={48} className="mx-auto text-muted" />
            <h2 className="mt-4 text-lg font-semibold">No users yet</h2>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {users.map((u) => (
              <div key={u.id} className="card flex flex-wrap items-center gap-4 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary text-sm font-bold text-white">
                  {u.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{u.name}</p>
                  <p className="text-xs text-muted">{u.email}</p>
                </div>
                <span className={`badge ${u.role === "admin" ? "badge-accent" : "badge-primary"} flex items-center gap-1`}>
                  {u.role === "admin" ? <Shield size={12} /> : <UserIcon size={12} />}
                  {u.role}
                </span>
                <span className="text-xs text-muted">
                  Joined {new Date(u.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </main>
    </AdminGuard>
  );
}
