import { Product } from "@/lib/types";

export const products: Product[] = [
  {
    id: 1,
    slug: "minimal-sneaker",
    name: "Minimal Sneaker",
    category: "Footwear",
    description: "Breathable everyday sneaker with lightweight cushioning.",
    price: 79,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    stock: 24,
  },
  {
    id: 2,
    slug: "classic-watch",
    name: "Classic Watch",
    category: "Accessories",
    description: "Stainless steel watch with timeless dial and leather strap.",
    price: 129,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=80",
    stock: 15,
  },
  {
    id: 3,
    slug: "travel-backpack",
    name: "Travel Backpack",
    category: "Bags",
    description: "Spacious water-resistant backpack with laptop compartment.",
    price: 99,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    stock: 18,
  },
  {
    id: 4,
    slug: "wireless-headphones",
    name: "Wireless Headphones",
    category: "Electronics",
    description: "Active noise cancellation and all-day battery life.",
    price: 159,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    stock: 10,
  },
  {
    id: 5,
    slug: "urban-sling-bag",
    name: "Urban Sling Bag",
    category: "Bags",
    description: "Compact sling bag built for daily commutes and travel.",
    price: 69,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=80",
    stock: 30,
  },
  {
    id: 6,
    slug: "retro-sunglasses",
    name: "Retro Sunglasses",
    category: "Accessories",
    description: "UV-protected lenses with a modern retro frame.",
    price: 49,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=80",
    stock: 40,
  },
];

export const categories = ["All", "Footwear", "Accessories", "Bags", "Electronics"] as const;

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
