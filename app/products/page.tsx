import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import Link from "next/link";

type ProductsPageProps = {
  searchParams: Promise<{
    category?: string;
    q?: string;
    sort?: string;
    min?: string;
    max?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const category = params.category;
  const query = params.q?.trim().toLowerCase() ?? "";
  const min = Number(params.min ?? 0);
  const max = Number(params.max ?? 999999);
  const sort = params.sort ?? "featured";

  const filtered = products.filter((product) => {
    const inCategory = category && category !== "All" ? product.category === category : true;
    const byQuery =
      query.length > 0
        ? `${product.name} ${product.description} ${product.category}`
            .toLowerCase()
            .includes(query)
        : true;
    const inRange = product.price >= min && product.price <= max;
    return inCategory && byQuery && inRange;
  });

  const visibleProducts = [...filtered].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "rating-desc") return b.rating - a.rating;
    return 0;
  });

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-8">
      <h1 className="text-3xl font-bold">Products</h1>
      <p className="mt-2 text-slate-600">
        {category ? `Showing category: ${category}` : "Browse all available products."}{" "}
        {query ? `Search: "${query}"` : ""}
      </p>
      <form className="mt-5 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-5">
        <input
          type="text"
          name="q"
          defaultValue={params.q}
          placeholder="Search products..."
          className="rounded-lg border border-slate-300 px-3 py-2 md:col-span-2"
        />
        <input
          type="number"
          name="min"
          min={0}
          defaultValue={params.min}
          placeholder="Min price"
          className="rounded-lg border border-slate-300 px-3 py-2"
        />
        <input
          type="number"
          name="max"
          min={0}
          defaultValue={params.max}
          placeholder="Max price"
          className="rounded-lg border border-slate-300 px-3 py-2"
        />
        <select
          name="sort"
          defaultValue={sort}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating-desc">Highest Rated</option>
        </select>
        {category ? <input type="hidden" name="category" value={category} /> : null}
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 md:col-span-1"
        >
          Apply Filters
        </button>
      </form>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {visibleProducts.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-slate-600">No products match your filters.</p>
          <Link
            href="/products"
            className="mt-3 inline-block rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Clear filters
          </Link>
        </div>
      ) : null}
    </main>
  );
}
