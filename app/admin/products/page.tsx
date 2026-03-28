"use client";

import AdminGuard from "@/components/AdminGuard";
import { ProductStore } from "@/lib/db";
import { Product } from "@/lib/types";
import { FormEvent, useEffect, useState } from "react";
import { Plus, Edit3, Trash2, X, ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";

const emptyProduct = {
  slug: "",
  name: "",
  category: "Footwear",
  description: "",
  price: 0,
  rating: 4.5,
  reviewCount: 0,
  image: "",
  images: [] as string[],
  stock: 0,
  features: [] as string[],
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [adding, setAdding] = useState(false);
  const [featuresStr, setFeaturesStr] = useState("");

  const reload = () => setProducts(ProductStore.getAll());
  useEffect(reload, []);

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`Delete "${name}"?`)) return;
    ProductStore.remove(id);
    reload();
    toast.success(`${name} deleted`);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      slug: (fd.get("slug") as string) || (fd.get("name") as string).toLowerCase().replace(/\s+/g, "-"),
      name: fd.get("name") as string,
      category: fd.get("category") as string,
      description: fd.get("description") as string,
      price: Number(fd.get("price")),
      originalPrice: Number(fd.get("originalPrice")) || undefined,
      rating: Number(fd.get("rating")),
      reviewCount: Number(fd.get("reviewCount")),
      image: fd.get("image") as string,
      images: [(fd.get("image") as string)],
      stock: Number(fd.get("stock")),
      features: featuresStr.split("\n").map((f) => f.trim()).filter(Boolean),
      badge: (fd.get("badge") as string) || undefined,
    };

    if (editing) {
      ProductStore.update(editing.id, data);
      toast.success("Product updated");
      setEditing(null);
    } else {
      ProductStore.add(data as Omit<Product, "id">);
      toast.success("Product added");
      setAdding(false);
    }
    setFeaturesStr("");
    reload();
  };

  const startEdit = (p: Product) => {
    setEditing(p);
    setAdding(false);
    setFeaturesStr(p.features.join("\n"));
  };

  const showForm = adding || editing;

  return (
    <AdminGuard>
      <main className="animate-fade-in mx-auto w-full max-w-7xl px-6 py-8">
        <Link href="/admin" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-primary">
          <ArrowLeft size={14} /> Back to Dashboard
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold">Products ({products.length})</h1>
          {!showForm && (
            <button onClick={() => { setAdding(true); setEditing(null); setFeaturesStr(""); }} className="btn-primary">
              <Plus size={16} /> Add Product
            </button>
          )}
        </div>

        {/* Form */}
        {showForm && (
          <form onSubmit={handleSubmit} className="card mt-6 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">{editing ? "Edit Product" : "Add Product"}</h2>
              <button type="button" onClick={() => { setAdding(false); setEditing(null); }} className="rounded-lg p-1 hover:bg-surface-alt">
                <X size={20} />
              </button>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <input name="name" required defaultValue={editing?.name ?? ""} placeholder="Product name" className="input" />
              <input name="slug" defaultValue={editing?.slug ?? ""} placeholder="Slug (auto-generated if blank)" className="input" />
              <select name="category" defaultValue={editing?.category ?? "Footwear"} className="input">
                {["Footwear", "Accessories", "Bags", "Electronics"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <input name="price" type="number" step="0.01" required defaultValue={editing?.price ?? ""} placeholder="Price" className="input" />
              <input name="originalPrice" type="number" step="0.01" defaultValue={editing?.originalPrice ?? ""} placeholder="Original price (optional)" className="input" />
              <input name="stock" type="number" required defaultValue={editing?.stock ?? ""} placeholder="Stock quantity" className="input" />
              <input name="rating" type="number" step="0.1" min="0" max="5" defaultValue={editing?.rating ?? 4.5} placeholder="Rating" className="input" />
              <input name="reviewCount" type="number" defaultValue={editing?.reviewCount ?? 0} placeholder="Review count" className="input" />
              <input name="image" required defaultValue={editing?.image ?? ""} placeholder="Image URL" className="input sm:col-span-2" />
              <select name="badge" defaultValue={editing?.badge ?? ""} className="input">
                <option value="">No badge</option>
                {["New", "Sale", "Popular", "Best Seller", "Premium"].map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
              <textarea
                name="description"
                required
                defaultValue={editing?.description ?? ""}
                placeholder="Description"
                rows={3}
                className="input sm:col-span-2"
              />
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium">Features (one per line)</label>
                <textarea
                  value={featuresStr}
                  onChange={(e) => setFeaturesStr(e.target.value)}
                  rows={4}
                  placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                  className="input"
                />
              </div>
            </div>
            <button type="submit" className="btn-primary mt-4">
              <Save size={16} /> {editing ? "Update" : "Add"} Product
            </button>
          </form>
        )}

        {/* Product list */}
        <div className="mt-6 space-y-3">
          {products.map((p) => (
            <div key={p.id} className="card flex flex-wrap items-center gap-4 p-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-surface-alt">
                <Image src={p.image} alt={p.name} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">{p.name}</p>
                <p className="text-xs text-muted">{p.category} · ${p.price} · Stock: {p.stock}</p>
              </div>
              {p.badge && <span className="badge badge-primary">{p.badge}</span>}
              <div className="flex gap-2">
                <button onClick={() => startEdit(p)} className="btn-secondary !px-3 !py-1.5 text-xs">
                  <Edit3 size={14} /> Edit
                </button>
                <button onClick={() => handleDelete(p.id, p.name)} className="btn-danger !px-3 !py-1.5 text-xs">
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </AdminGuard>
  );
}
