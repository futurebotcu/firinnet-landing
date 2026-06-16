import Link from "next/link";
import { Logo } from "@/components/logo";

const footerLinks = [
  { href: "/privacy", label: "Gizlilik Politikası" },
  { href: "/terms", label: "Kullanım Şartları" },
  { href: "/delete-account", label: "Hesap Silme" },
  { href: "/contact", label: "İletişim" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="container-page flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Fırıncıların dijital ağı. Sektörü tek bir mobil platformda
            buluşturuyoruz.
          </p>
        </div>

        <nav className="flex flex-col gap-3 text-sm font-medium text-ink-soft">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="border-t border-line/80">
        <div className="container-page py-5 text-sm text-ink-soft">
          © 2026 FırınNet
        </div>
      </div>
    </footer>
  );
}
