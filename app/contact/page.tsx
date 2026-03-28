import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="animate-fade-in mx-auto w-full max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-bold">Contact Us</h1>
      <p className="mt-2 text-muted">Have a question? We&apos;d love to hear from you.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          { icon: Mail, label: "Email", value: "support@novacart.com", desc: "We reply within 24 hours" },
          { icon: Phone, label: "Phone", value: "+1 (555) 012-3456", desc: "Mon-Fri, 9am-6pm PST" },
          { icon: MapPin, label: "Office", value: "San Francisco, CA", desc: "123 Commerce St, Suite 400" },
          { icon: Clock, label: "Support Hours", value: "24/7 Available", desc: "Chat, email, or phone" },
        ].map((item) => (
          <div key={item.label} className="card p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <item.icon size={22} />
            </div>
            <h3 className="mt-3 font-semibold">{item.label}</h3>
            <p className="mt-1 text-sm font-medium">{item.value}</p>
            <p className="text-xs text-muted">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="card mt-8 p-6">
        <h2 className="text-lg font-semibold">Send a Message</h2>
        <form className="mt-4 grid gap-4 sm:grid-cols-2">
          <input placeholder="Your name" className="input" />
          <input type="email" placeholder="Your email" className="input" />
          <textarea placeholder="Your message" rows={4} className="input sm:col-span-2" />
          <button type="button" className="btn-primary sm:col-span-2">Send Message</button>
        </form>
      </div>
    </main>
  );
}
