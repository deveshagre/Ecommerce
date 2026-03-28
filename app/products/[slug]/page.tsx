import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import { getProductBySlug, products } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-8">
      <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2">
        <div className="relative h-80 overflow-hidden rounded-xl">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">
            {product.category}
          </p>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-slate-600">{product.description}</p>
          <p className="text-sm text-slate-500">Rating: {product.rating} / 5</p>
          <p className="text-sm text-slate-500">In stock: {product.stock}</p>
          <p className="text-3xl font-extrabold">${product.price}</p>
          <AddToCartButton product={product} />
        </div>
      </div>
      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Related Products</h2>
          <Link href="/products" className="text-sm font-medium text-sky-700 hover:underline">
            Browse all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {relatedProducts.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-4 hover:border-sky-300"
            >
              <p className="text-sm text-sky-600">{item.category}</p>
              <p className="mt-1 font-semibold">{item.name}</p>
              <p className="mt-1 text-sm text-slate-600">${item.price}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
