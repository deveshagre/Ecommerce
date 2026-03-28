export type Product = {
  id: number;
  slug: string;
  name: string;
  category: "Footwear" | "Accessories" | "Bags" | "Electronics";
  description: string;
  price: number;
  rating: number;
  image: string;
  stock: number;
};

export type CartItem = {
  productId: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};
