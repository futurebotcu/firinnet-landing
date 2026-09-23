import Link from "next/link";
import { Logo } from "@/components/logo";
import { GOOGLE_PLAY_URL } from "@/components/store-buttons";

const navLinks = [
  { href: "/#ozellikler", label: "Özellikler" },
  { href: "/#kimler-icin", label: "Kimler İçin" },
  { href: "/#indir", label: "İndir" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/75 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 text-sm font-medium text-ink-soft md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 transition-colors hover:bg-cream hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href={GOOGLE_PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-soft transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card active:translate-y-0 active:scale-[0.97] sm:px-5"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 text-accent"
            aria-hidden="true"
          >
            <path
              d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Uygulamayı indir
        </Link>
      </div>
    </header>
  );
}
