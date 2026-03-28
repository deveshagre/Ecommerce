export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-6 py-6 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} NovaCart. All rights reserved.</p>
        <p>Secure checkout • Fast shipping • 24/7 support</p>
      </div>
    </footer>
  );
}
