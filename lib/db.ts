import { Product, User, Order } from "@/lib/types";
import { defaultProducts } from "@/lib/products";
import { v4 as uuidv4 } from "uuid";

// ── helpers ──────────────────────────────────────

function get<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function set<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

// simple hash for demo (NOT production-grade)
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return "h_" + Math.abs(hash).toString(36) + "_" + str.length;
}

// ── keys ─────────────────────────────────────────

const KEYS = {
  users: "nc_users",
  products: "nc_products",
  orders: "nc_orders",
  currentUser: "nc_current_user",
} as const;

// ── seed data ────────────────────────────────────

function seedIfNeeded() {
  if (typeof window === "undefined") return;
  if (!localStorage.getItem(KEYS.products)) {
    set(KEYS.products, defaultProducts);
  }
  if (!localStorage.getItem(KEYS.users)) {
    const adminUser: User = {
      id: "admin-001",
      name: "Admin",
      email: "admin@novacart.com",
      passwordHash: simpleHash("admin123"),
      role: "admin",
      createdAt: new Date().toISOString(),
    };
    set(KEYS.users, [adminUser]);
  }
  if (!localStorage.getItem(KEYS.orders)) {
    set(KEYS.orders, []);
  }
}

// ── product store ────────────────────────────────

export const ProductStore = {
  getAll(): Product[] {
    seedIfNeeded();
    return get<Product[]>(KEYS.products, defaultProducts);
  },
  getBySlug(slug: string): Product | undefined {
    return this.getAll().find((p) => p.slug === slug);
  },
  getById(id: string): Product | undefined {
    return this.getAll().find((p) => p.id === id);
  },
  add(product: Omit<Product, "id">): Product {
    const all = this.getAll();
    const newProduct: Product = { ...product, id: uuidv4() };
    set(KEYS.products, [...all, newProduct]);
    return newProduct;
  },
  update(id: string, data: Partial<Product>): Product | undefined {
    const all = this.getAll();
    const idx = all.findIndex((p) => p.id === id);
    if (idx === -1) return undefined;
    all[idx] = { ...all[idx], ...data };
    set(KEYS.products, all);
    return all[idx];
  },
  remove(id: string): boolean {
    const all = this.getAll();
    const filtered = all.filter((p) => p.id !== id);
    if (filtered.length === all.length) return false;
    set(KEYS.products, filtered);
    return true;
  },
};

// ── user store ───────────────────────────────────

export const UserStore = {
  getAll(): User[] {
    seedIfNeeded();
    return get<User[]>(KEYS.users, []);
  },
  getByEmail(email: string): User | undefined {
    return this.getAll().find((u) => u.email.toLowerCase() === email.toLowerCase());
  },
  getById(id: string): User | undefined {
    return this.getAll().find((u) => u.id === id);
  },
  signup(name: string, email: string, password: string): { user?: User; error?: string } {
    if (this.getByEmail(email)) {
      return { error: "Email already registered" };
    }
    const user: User = {
      id: uuidv4(),
      name,
      email: email.toLowerCase(),
      passwordHash: simpleHash(password),
      role: "customer",
      createdAt: new Date().toISOString(),
    };
    const all = this.getAll();
    set(KEYS.users, [...all, user]);
    return { user };
  },
  login(email: string, password: string): { user?: User; error?: string } {
    const user = this.getByEmail(email);
    if (!user) return { error: "No account found with this email" };
    if (user.passwordHash !== simpleHash(password)) return { error: "Incorrect password" };
    return { user };
  },
  setCurrentUser(user: User | null) {
    if (user) {
      set(KEYS.currentUser, user);
    } else if (typeof window !== "undefined") {
      localStorage.removeItem(KEYS.currentUser);
    }
  },
  getCurrentUser(): User | null {
    return get<User | null>(KEYS.currentUser, null);
  },
};

// ── order store ──────────────────────────────────

export const OrderStore = {
  getAll(): Order[] {
    seedIfNeeded();
    return get<Order[]>(KEYS.orders, []);
  },
  getByUser(userId: string): Order[] {
    return this.getAll().filter((o) => o.userId === userId);
  },
  getById(id: string): Order | undefined {
    return this.getAll().find((o) => o.id === id);
  },
  create(order: Omit<Order, "id" | "createdAt">): Order {
    const all = this.getAll();
    const newOrder: Order = {
      ...order,
      id: `NV-${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
    };
    set(KEYS.orders, [newOrder, ...all]);
    return newOrder;
  },
  updateStatus(id: string, status: Order["status"]): Order | undefined {
    const all = this.getAll();
    const idx = all.findIndex((o) => o.id === id);
    if (idx === -1) return undefined;
    all[idx] = { ...all[idx], status };
    set(KEYS.orders, all);
    return all[idx];
  },
};

// ── init ─────────────────────────────────────────

export function initDB() {
  seedIfNeeded();
}
