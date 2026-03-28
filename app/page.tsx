"use client";

import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import { ProductStore } from "@/lib/db";
import { categories } from "@/lib/products";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Headphones,
  RefreshCw,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Product } from "@/lib/types";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(ProductStore.getAll());
  }, []);

  const featured = products.slice(0, 6);
  const trending = products.filter((p) => p.badge === "Best Seller" || p.badge === "Popular").slice(0, 3);

  return (
    <main className="animate-fade-in">
      {/* Hero */}
      <section className="gradient-hero relative overflow-hidden px-6 py-16 text-white md:py-24">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          {/* Text */}
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-indigo-200">
              <Sparkles size={16} /> Spring Collection 2026
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl md:leading-tight">
              Discover your
              <br />
              <span className="text-amber-300">perfect style.</span>
            </h1>
            <p className="mt-4 max-w-lg text-lg text-indigo-100">
              Curated essentials with premium quality, fast shipping, and secure checkout.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 shadow-lg transition-all hover:shadow-xl hover:translate-y-[-2px]"
              >
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition-all hover:bg-white/10"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative hidden md:block">
            <div className="absolute -inset-6 rounded-full bg-white/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
              <Image
                src="/hero.png"
                alt="Premium lifestyle products"
                width={600}
                height={450}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
            {/* Floating stats */}
            <div className="absolute -bottom-4 -left-4 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
              <p className="text-2xl font-extrabold text-indigo-700">2K+</p>
              <p className="text-xs font-medium text-slate-500">Happy Customers</p>
            </div>
            <div className="absolute -right-4 top-6 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
              <p className="text-2xl font-extrabold text-amber-600">4.9★</p>
              <p className="text-xs font-medium text-slate-500">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-4 px-6 py-6 md:grid-cols-4">
          {[
            { icon: Truck, label: "Free Shipping", sub: "On orders $50+" },
            { icon: ShieldCheck, label: "Secure Checkout", sub: "256-bit encryption" },
            { icon: RefreshCw, label: "Easy Returns", sub: "30-day policy" },
            { icon: Headphones, label: "24/7 Support", sub: "Always here" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">{item.label}</p>
                <p className="text-xs text-muted">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-6">
        {/* Categories */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold">Shop by Category</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={cat === "All" ? "/products" : `/products?category=${cat}`}
                className="btn-secondary text-sm"
              >
                {cat}
              </Link>
            ))}
          </div>
        </section>

        {/* Featured */}
        <section className="mt-12">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Featured Products</h2>
            <Link
              href="/products"
              className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Trending */}
        {trending.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex items-center gap-2">
              <TrendingUp size={20} className="text-primary" />
              <h2 className="text-2xl font-bold">Trending Now</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {trending.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* Newsletter CTA */}
        <section className="mt-16 mb-4 overflow-hidden rounded-2xl gradient-hero p-8 text-white md:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold md:text-3xl">Stay in the loop</h2>
            <p className="mt-2 text-indigo-200">
              Subscribe for exclusive deals, new arrivals, and style inspiration.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition-all hover:shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
