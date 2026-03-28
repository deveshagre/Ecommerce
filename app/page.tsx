import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-8">
      <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 p-8 text-white">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-100">
          Spring Collection
        </p>
        <h1 className="mt-3 max-w-xl text-4xl font-extrabold leading-tight">
          Stylish essentials for every day.
        </h1>
        <p className="mt-3 max-w-xl text-sky-50">
          Discover curated pieces with fast shipping, secure checkout, and
          premium quality.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-full bg-white px-5 py-2.5 font-semibold text-slate-900 hover:bg-slate-100"
        >
          Shop now
        </Link>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-2xl font-bold">Categories</h2>
        <div className="flex flex-wrap items-center gap-3">
          {categories.map((category) => (
            <Link
              key={category}
              href={category === "All" ? "/products" : `/products?category=${category}`}
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <Link href="/products" className="text-sm font-medium text-sky-700 hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
