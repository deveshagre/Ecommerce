import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="animate-fade-in mx-auto flex w-full max-w-lg flex-1 items-center justify-center px-6 py-12">
      <div className="card p-10 text-center">
        <p className="text-6xl font-extrabold text-primary">404</p>
        <h1 className="mt-3 text-2xl font-bold">Page not found</h1>
        <p className="mt-2 text-muted">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link href="/" className="btn-primary">
            <Home size={16} /> Go Home
          </Link>
          <Link href="/products" className="btn-secondary">
            <Search size={16} /> Browse Products
          </Link>
        </div>
      </div>
    </main>
  );
}
