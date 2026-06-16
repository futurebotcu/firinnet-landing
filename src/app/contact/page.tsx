import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "İletişim",
  description: "FırınNet ile iletişime geçin.",
};

export default function ContactPage() {
  return (
    <PageShell
      title="İletişim"
      intro="Sorularınız, önerileriniz veya iş birliği talepleriniz için bize ulaşabilirsiniz."
    >
      <p>
        FırınNet ekibi olarak geri bildirimlerinize değer veriyoruz. Aşağıdaki
        kanaldan bize yazabilirsiniz.
      </p>
      <div className="rounded-card border border-line bg-white p-6">
        <p className="text-sm font-semibold text-ink-soft">E-posta</p>
        <a
          href="mailto:info@firin.net"
          className="mt-1 inline-block text-lg font-semibold text-ink transition-colors hover:text-accent-strong"
        >
          info@firin.net
        </a>
      </div>
      <p className="text-sm">
        Mesajlarınız en kısa sürede yanıtlanır. Hesap silme talepleri için
        Hesap Silme sayfamızdaki adımları da inceleyebilirsiniz.
      </p>
    </PageShell>
  );
}
