import Link from "next/link";
import { Logo } from "@/components/logo";

const navLinks = [
  { href: "/#ozellikler", label: "Özellikler" },
  { href: "/#kimler-icin", label: "Kimler İçin" },
  { href: "/#indir", label: "İndir" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-8 text-sm font-medium text-ink-soft md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/download"
          className="inline-flex items-center rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:bg-accent-strong hover:shadow-md sm:px-5"
        >
          Uygulamayı indir
        </Link>
      </div>
    </header>
  );
}
