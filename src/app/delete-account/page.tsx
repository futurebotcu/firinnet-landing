import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Hesap Silme",
  description: "FırınNet hesabınızı nasıl silebileceğinizi öğrenin.",
};

export default function DeleteAccountPage() {
  return (
    <PageShell
      title="Hesap Silme"
      intro="FırınNet hesabınızı ve ilişkili verilerinizi silmek istediğinizde izleyebileceğiniz adımlar aşağıda açıklanmıştır."
    >
      <h2 className="text-xl font-semibold text-ink">Uygulama üzerinden</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li>FırınNet uygulamasında profil / ayarlar bölümüne gidin.</li>
        <li>“Hesabı Sil” seçeneğini bulun.</li>
        <li>Onay adımlarını tamamlayın.</li>
      </ol>
      <p>
        Hesabınız silindiğinde profil bilgileriniz ve ilişkili içerikleriniz
        kalıcı olarak kaldırılır. Bu işlem geri alınamaz.
      </p>
      <h2 className="text-xl font-semibold text-ink">Talep ile</h2>
      <p>
        Hesabınızı uygulama üzerinden silemiyorsanız,{" "}
        <Link
          href="/contact"
          className="font-semibold text-accent-strong underline-offset-2 hover:underline"
        >
          iletişim sayfası
        </Link>{" "}
        üzerinden bize ulaşarak silme talebinde bulunabilirsiniz. Talebiniz makul
        bir süre içinde işleme alınır.
      </p>
    </PageShell>
  );
}
