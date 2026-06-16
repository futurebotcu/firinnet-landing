import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Kullanım Şartları",
  description: "FırınNet kullanım şartları.",
};

export default function TermsPage() {
  return (
    <PageShell
      title="Kullanım Şartları"
      intro="Bu sayfa FırınNet uygulamasının kullanım şartlarına dair genel çerçeveyi içerir. Nihai metin yayın öncesinde güncellenecektir."
    >
      <p>
        FırınNet uygulamasını kullanarak aşağıdaki şartları kabul etmiş
        sayılırsınız. Lütfen uygulamayı kullanmadan önce bu şartları
        inceleyiniz.
      </p>
      <h2 className="text-xl font-semibold text-ink">Hizmetin kullanımı</h2>
      <p>
        FırınNet, fırıncılık sektöründeki profesyonelleri bir araya getiren bir
        mobil platformdur. Uygulamayı yürürlükteki mevzuata ve genel ahlak
        kurallarına uygun şekilde kullanmayı kabul edersiniz.
      </p>
      <h2 className="text-xl font-semibold text-ink">İçerik sorumluluğu</h2>
      <p>
        Platformda paylaştığınız içeriklerden siz sorumlusunuz. Yanıltıcı,
        hukuka aykırı veya başkalarının haklarını ihlal eden içerikler
        paylaşılamaz.
      </p>
      <h2 className="text-xl font-semibold text-ink">Değişiklikler</h2>
      <p>
        Bu şartlar zaman zaman güncellenebilir. Güncel şartlar bu sayfada
        yayımlanır.
      </p>
    </PageShell>
  );
}
