import { ShieldCheck, Truck, Headphones, Award, Users, Target } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="animate-fade-in mx-auto w-full max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-bold">About NovaCart</h1>
      <p className="mt-4 text-muted leading-relaxed">
        NovaCart is a modern e-commerce platform focused on curated quality products,
        seamless checkout, and reliable customer support. We believe shopping should be
        delightful, fast, and trustworthy.
      </p>
      <p className="mt-3 text-muted leading-relaxed">
        Built with Next.js, TypeScript, and Tailwind CSS, NovaCart delivers a fast,
        accessible, and scalable shopping experience.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { icon: Target, label: "Our Mission", desc: "Make premium products accessible to everyone with transparent pricing and fast delivery." },
          { icon: Users, label: "Customer First", desc: "Every decision we make starts with the customer. Your satisfaction is our top priority." },
          { icon: Award, label: "Quality Assured", desc: "We partner with trusted manufacturers and individually inspect every product." },
          { icon: Truck, label: "Fast Shipping", desc: "Free shipping on orders over $50 with 2-3 business day delivery nationwide." },
          { icon: ShieldCheck, label: "Secure Payments", desc: "256-bit SSL encryption protects every transaction on our platform." },
          { icon: Headphones, label: "24/7 Support", desc: "Our dedicated team is available around the clock via email, chat, and phone." },
        ].map((item) => (
          <div key={item.label} className="card p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <item.icon size={22} />
            </div>
            <h3 className="mt-3 font-semibold">{item.label}</h3>
            <p className="mt-1 text-sm text-muted">{item.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
