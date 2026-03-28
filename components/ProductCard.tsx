"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import AddToCartButton from "@/components/AddToCartButton";
import { Star } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card group animate-fade-in overflow-hidden">
      <Link href={`/products/${product.slug}`} className="relative block h-52 w-full overflow-hidden bg-surface-alt">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-bold text-white shadow-md">
            {product.badge}
          </span>
        )}
      </Link>
      <div className="space-y-2.5 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              {product.category}
            </p>
            <h3 className="mt-0.5 truncate text-base font-semibold">{product.name}</h3>
          </div>
          <div className="flex items-center gap-1 text-amber-500">
            <Star size={13} fill="currentColor" />
            <span className="text-xs font-medium text-slate-600">{product.rating}</span>
          </div>
        </div>
        <p className="line-clamp-2 text-xs text-muted">{product.description}</p>
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-baseline gap-2">
            <p className="text-lg font-bold">${product.price}</p>
            {product.originalPrice && (
              <p className="text-sm text-muted line-through">${product.originalPrice}</p>
            )}
          </div>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
