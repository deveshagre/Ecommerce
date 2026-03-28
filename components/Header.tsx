"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { useAuth } from "@/components/AuthProvider";
import {
  ShoppingCart,
  Menu,
  X,
  User,
  LogOut,
  Package,
  Shield,
  ChevronDown,
} from "lucide-react";

export default function Header() {
  const { totalItems } = useCart();
  const { user, isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="glass sticky top-0 z-50 border-b border-border">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
          <span className="gradient-primary inline-flex h-8 w-8 items-center justify-center rounded-lg text-sm text-white">
            N
          </span>
          <span>NovaCart</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-surface-alt hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/admin"
              className="rounded-lg px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-surface-alt"
            >
              <span className="flex items-center gap-1">
                <Shield size={14} /> Admin
              </span>
            </Link>
          )}
        </nav>

        {/* Right section */}
        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="relative rounded-lg p-2 text-slate-600 transition-colors hover:bg-surface-alt hover:text-foreground"
          >
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>

          {/* User area – desktop */}
          <div className="hidden md:block">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen((v) => !v)}
                  className="btn-secondary flex items-center gap-2 !px-3 !py-2 text-sm"
                >
                  <User size={16} />
                  <span className="max-w-[100px] truncate">{user.name}</span>
                  <ChevronDown size={14} className={`transition-transform ${userMenuOpen ? "rotate-180" : ""}`} />
                </button>
                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                    <div className="animate-slide-down absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-xl border border-border bg-surface shadow-lg">
                      <Link
                        href="/account"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm transition-colors hover:bg-surface-alt"
                      >
                        <User size={16} /> My Account
                      </Link>
                      <Link
                        href="/account/orders"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm transition-colors hover:bg-surface-alt"
                      >
                        <Package size={16} /> My Orders
                      </Link>
                      <button
                        onClick={() => { logout(); setUserMenuOpen(false); }}
                        className="flex w-full items-center gap-2 border-t border-border px-4 py-2.5 text-sm text-danger transition-colors hover:bg-red-50"
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link href="/login" className="btn-primary !py-2 text-sm">
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-surface-alt md:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/30" onClick={() => setMobileOpen(false)} />
          <div
            className="glass fixed inset-y-0 right-0 z-50 flex w-72 flex-col border-l border-border shadow-xl"
            style={{ animation: "slideInRight 0.25s ease-out" }}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="font-bold">Menu</span>
              <button onClick={() => setMobileOpen(false)} className="rounded-lg p-1 hover:bg-surface-alt">
                <X size={20} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col gap-1 p-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-surface-alt"
                >
                  {link.label}
                </Link>
              ))}
              {isAdmin && (
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-surface-alt"
                >
                  Admin Panel
                </Link>
              )}
            </nav>
            <div className="border-t border-border p-4">
              {user ? (
                <div className="space-y-2">
                  <p className="text-sm font-semibold">{user.name}</p>
                  <p className="text-xs text-muted">{user.email}</p>
                  <Link
                    href="/account"
                    onClick={() => setMobileOpen(false)}
                    className="btn-secondary mt-2 w-full text-sm"
                  >
                    My Account
                  </Link>
                  <button onClick={() => { logout(); setMobileOpen(false); }} className="btn-danger w-full text-sm">
                    Logout
                  </button>
                </div>
              ) : (
                <Link href="/login" onClick={() => setMobileOpen(false)} className="btn-primary w-full text-sm">
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
