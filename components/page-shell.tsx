import Link from "next/link";
import { ReactNode } from "react";

const navigation = [
  { href: "#solutions", label: "Solutions" },
  { href: "#resources", label: "Resources" },
  { href: "#contact", label: "Contact" }
];

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl space-y-24 px-6 py-16 sm:px-8 lg:px-0">
      <nav className="sticky top-6 z-10 flex items-center justify-between rounded-full border border-brand.dark/5 bg-white/80 px-6 py-3 shadow-lg shadow-brand.dark/5 backdrop-blur">
        <Link href="/" className="text-lg font-bold text-brand.dark">
          EcoCycle
        </Link>
        <div className="hidden items-center gap-6 text-sm font-semibold text-brand.dark/80 sm:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-2 transition hover:bg-brand.light/80 hover:text-brand.dark"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Link
          href="#contact"
          className="hidden rounded-full bg-brand.primary px-5 py-2 text-sm font-semibold text-white shadow-brand.primary/40 transition hover:-translate-y-0.5 hover:bg-brand.dark sm:inline-flex"
        >
          Get Started
        </Link>
      </nav>
      <main className="space-y-24">{children}</main>
      <footer className="rounded-3xl bg-brand.dark px-8 py-10 text-white">
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="space-y-3">
            <p className="text-lg font-semibold">EcoCycle Waste Intelligence</p>
            <p className="text-sm text-white/70">
              Empowering communities and enterprises to unlock circular economies with traceable material flows
              and community-first education.
            </p>
          </div>
          <div className="grid gap-6 text-sm text-white/70 sm:grid-cols-2">
            <div>
              <p className="font-semibold text-white">Headquarters</p>
              <p>1200 Renewal Way</p>
              <p>Portland, OR 97204</p>
            </div>
            <div>
              <p className="font-semibold text-white">Contact</p>
              <p>hello@ecocycle.city</p>
              <p>(503) 555-7210</p>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-4 text-xs text-white/60">
          © {new Date().getFullYear()} EcoCycle. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
