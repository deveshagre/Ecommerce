"use client";

import { useCart } from "@/components/CartProvider";
import { Product } from "@/lib/types";
import { ShoppingCart, Check } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function AddToCartButton({
  product,
  size = "sm",
}: {
  product: Product;
  size?: "sm" | "lg";
}) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addToCart(product);
    setAdded(true);
    toast.success(`${product.name} added to cart`);
    setTimeout(() => setAdded(false), 1500);
  };

  if (size === "lg") {
    return (
      <button onClick={handleClick} className="btn-primary w-full text-base" disabled={product.stock === 0}>
        {product.stock === 0 ? (
          "Out of Stock"
        ) : added ? (
          <>
            <Check size={18} /> Added!
          </>
        ) : (
          <>
            <ShoppingCart size={18} /> Add to Cart
          </>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={product.stock === 0}
      className="flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-primary hover:shadow-md disabled:opacity-50"
    >
      {added ? <Check size={13} /> : <ShoppingCart size={13} />}
      {added ? "Added!" : "Add"}
    </button>
  );
}
