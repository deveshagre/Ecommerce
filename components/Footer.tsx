import Link from "next/link";
import { ShoppingBag, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto w-full max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 text-lg font-extrabold">
              <span className="gradient-primary inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs text-white">
                N
              </span>
              NovaCart
            </Link>
            <p className="text-sm text-muted">
              Curated quality products with fast shipping and premium support.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">Shop</h4>
            <ul className="space-y-2">
              {["All Products", "Footwear", "Accessories", "Bags", "Electronics"].map((item) => (
                <li key={item}>
                  <Link
                    href={item === "All Products" ? "/products" : `/products?category=${item}`}
                    className="text-sm text-slate-600 transition-colors hover:text-primary"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">Company</h4>
            <ul className="space-y-2">
              {[
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Sign In", href: "/login" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-slate-600 transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">Contact</h4>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2 text-sm text-slate-600">
                <Mail size={14} className="text-muted" /> support@novacart.com
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-600">
                <Phone size={14} className="text-muted" /> +1 (555) 012-3456
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin size={14} className="text-muted" /> San Francisco, CA
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 md:flex-row">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} NovaCart. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-muted">
            <ShoppingBag size={14} /> Secure checkout • Fast shipping • 24/7 support
          </div>
        </div>
      </div>
    </footer>
  );
}
