import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://firin.net"),
  title: {
    default: "FırınNet — Fırıncıların dijital ağı",
    template: "%s — FırınNet",
  },
  description:
    "FırınNet; fırıncıları, bayileri, tedarikçileri ve sektör profesyonellerini tek bir dijital ağda buluşturan modern mobil platformdur.",
  keywords: [
    "FırınNet",
    "fırın",
    "fırıncı",
    "bayi",
    "tedarikçi",
    "ekmek",
    "sektörel ağ",
  ],
  openGraph: {
    title: "FırınNet — Fırıncıların dijital ağı",
    description:
      "Fırıncıları, bayileri ve tedarikçileri tek bir dijital ağda buluşturan modern mobil platform.",
    type: "website",
    locale: "tr_TR",
    siteName: "FırınNet",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white font-sans text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
