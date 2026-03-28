import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import AddToCartButton from "@/components/AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <Link href={`/products/${product.slug}`} className="relative block h-48 w-full">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover"
        />
      </Link>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">
              {product.category}
            </p>
            <h3 className="text-lg font-semibold">{product.name}</h3>
          </div>
          <p className="text-sm font-medium text-slate-700">{product.rating} / 5</p>
        </div>
        <p className="text-sm text-slate-600">{product.description}</p>
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold">${product.price}</p>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
