"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import { ProductStore } from "@/lib/db";
import { Star, ArrowLeft, ShieldCheck, Truck, RotateCcw, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { Product } from "@/lib/types";

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const all = ProductStore.getAll();
    const found = all.find((p) => p.slug === slug) ?? null;
    setProduct(found);
    if (found) {
      setRelated(all.filter((p) => p.category === found.category && p.id !== found.id).slice(0, 3));
    }
    setLoading(false);
  }, [slug]);

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </main>
    );
  }

  if (!product) {
    return (
      <main className="animate-fade-in mx-auto flex w-full max-w-4xl flex-1 items-center justify-center px-6 py-12">
        <div className="card p-10 text-center">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <p className="mt-2 text-muted">The product you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/products" className="btn-primary mt-4">Browse Products</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="animate-fade-in mx-auto w-full max-w-7xl px-6 py-8">
      <Link href="/products" className="mb-6 inline-flex items-center gap-1 text-sm text-muted hover:text-primary">
        <ArrowLeft size={14} /> Back to Products
      </Link>

      <div className="card overflow-hidden">
        <div className="grid gap-0 md:grid-cols-2">
          {/* Image */}
          <div className="relative h-72 bg-surface-alt md:h-[480px]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white shadow-md">
                {product.badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">{product.category}</p>
            <h1 className="mt-1 text-2xl font-bold md:text-3xl">{product.name}</h1>

            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-sm text-muted">({product.reviewCount} reviews)</span>
            </div>

            <p className="mt-4 text-muted">{product.description}</p>

            {/* Features */}
            {product.features.length > 0 && (
              <ul className="mt-5 space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check size={14} className="text-success" /> {f}
                  </li>
                ))}
              </ul>
            )}

            {/* Price */}
            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-3xl font-extrabold">${product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-muted line-through">${product.originalPrice}</span>
              )}
              {product.originalPrice && (
                <span className="badge badge-success">
                  Save ${product.originalPrice - product.price}
                </span>
              )}
            </div>

            <p className="mt-2 text-sm text-muted">
              {product.stock > 0 ? (
                <span className="text-success font-medium">✓ In stock ({product.stock} available)</span>
              ) : (
                <span className="text-danger font-medium">✗ Out of stock</span>
              )}
            </p>

            <div className="mt-6">
              <AddToCartButton product={product} size="lg" />
            </div>

            {/* Guarantees */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { icon: Truck, label: "Free Shipping" },
                { icon: RotateCcw, label: "30-Day Returns" },
                { icon: ShieldCheck, label: "2-Year Warranty" },
              ].map((g) => (
                <div key={g.label} className="flex flex-col items-center gap-1 rounded-xl bg-surface-alt p-3 text-center">
                  <g.icon size={18} className="text-muted" />
                  <p className="text-[11px] font-medium text-muted">{g.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Related Products</h2>
            <Link href="/products" className="text-sm font-medium text-primary hover:underline">
              Browse all
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link key={item.id} href={`/products/${item.slug}`} className="card flex items-center gap-4 p-4 transition-all hover:border-primary">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-alt">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-xs text-primary">{item.category}</p>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm font-bold">${item.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
