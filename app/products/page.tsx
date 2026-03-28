"use client";

import ProductCard from "@/components/ProductCard";
import { ProductStore } from "@/lib/db";
import { categories } from "@/lib/products";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { SlidersHorizontal, Search } from "lucide-react";
import { useEffect, useState, FormEvent, Suspense } from "react";
import { Product } from "@/lib/types";

function ProductsContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(ProductStore.getAll());
  }, []);

  const category = searchParams.get("category") ?? "";
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const min = Number(searchParams.get("min") ?? 0);
  const max = Number(searchParams.get("max") ?? 999999);
  const sort = searchParams.get("sort") ?? "featured";

  const filtered = products.filter((p) => {
    const inCat = category && category !== "All" ? p.category === category : true;
    const byQ = query
      ? `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(query)
      : true;
    const inRange = p.price >= min && p.price <= max;
    return inCat && byQ && inRange;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    const q = fd.get("q") as string;
    const mn = fd.get("min") as string;
    const mx = fd.get("max") as string;
    const s = fd.get("sort") as string;
    if (q) params.set("q", q);
    if (category) params.set("category", category);
    if (mn) params.set("min", mn);
    if (mx) params.set("max", mx);
    if (s && s !== "featured") params.set("sort", s);
    window.location.href = `/products?${params.toString()}`;
  };

  return (
    <main className="animate-fade-in mx-auto w-full max-w-7xl px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="mt-1 text-sm text-muted">
            {category && category !== "All" ? `Category: ${category}` : "Browse all products"}
            {query ? ` · Search: "${query}"` : ""}
            {" · "}{sorted.length} results
          </p>
        </div>
      </div>

      {/* Categories */}
      <div className="mt-5 flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isActive = (cat === "All" && !category) || cat === category;
          return (
            <Link
              key={cat}
              href={cat === "All" ? "/products" : `/products?category=${cat}`}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                isActive
                  ? "bg-primary text-white shadow-md"
                  : "btn-secondary"
              }`}
            >
              {cat}
            </Link>
          );
        })}
      </div>

      {/* Filter bar */}
      <form onSubmit={handleSubmit} className="card mt-5 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-muted">
          <SlidersHorizontal size={16} /> Filters
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          <div className="relative md:col-span-2">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              name="q"
              defaultValue={searchParams.get("q") ?? ""}
              placeholder="Search products..."
              className="input !pl-9"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input name="min" type="number" min={0} defaultValue={searchParams.get("min") ?? ""} placeholder="Min $" className="input" />
            <input name="max" type="number" min={0} defaultValue={searchParams.get("max") ?? ""} placeholder="Max $" className="input" />
          </div>
          <div className="flex gap-2">
            <select name="sort" defaultValue={sort} className="input flex-1">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <button type="submit" className="btn-primary shrink-0 !px-4">
              Apply
            </button>
          </div>
        </div>
      </form>

      {/* Grid */}
      {sorted.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="card mt-8 p-10 text-center">
          <Search size={48} className="mx-auto text-muted" />
          <h2 className="mt-4 text-lg font-semibold">No products found</h2>
          <p className="mt-1 text-sm text-muted">Try adjusting your filters or search term.</p>
          <Link href="/products" className="btn-primary mt-4">
            Clear Filters
          </Link>
        </div>
      )}
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <main className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </main>
    }>
      <ProductsContent />
    </Suspense>
  );
}
