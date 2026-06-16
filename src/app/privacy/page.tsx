import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "FırınNet gizlilik politikası.",
};

export default function PrivacyPage() {
  return (
    <PageShell
      title="Gizlilik Politikası"
      intro="Bu sayfa FırınNet uygulamasının gizlilik yaklaşımına dair genel bilgileri içerir. Nihai metin yayın öncesinde güncellenecektir."
    >
      <p>
        FırınNet olarak kullanıcılarımızın gizliliğine önem veriyoruz. Bu
        politika; toplanan bilgilerin neler olduğunu, nasıl kullanıldığını ve
        nasıl korunduğunu açıklamak amacıyla hazırlanmıştır.
      </p>
      <h2 className="text-xl font-semibold text-ink">Toplanan bilgiler</h2>
      <p>
        Uygulamayı kullanırken hesap oluşturma ve iletişim için gerekli temel
        bilgiler işlenebilir. Bu bilgiler yalnızca hizmetin sağlanması amacıyla
        kullanılır.
      </p>
      <h2 className="text-xl font-semibold text-ink">Bilgilerin kullanımı</h2>
      <p>
        Toplanan bilgiler; deneyimi iyileştirmek, güvenliği sağlamak ve
        kullanıcılarla iletişim kurmak için kullanılır. Bilgileriniz izniniz
        olmadan üçüncü taraflarla pazarlama amacıyla paylaşılmaz.
      </p>
      <h2 className="text-xl font-semibold text-ink">İletişim</h2>
      <p>
        Gizlilik ile ilgili sorularınız için iletişim sayfamız üzerinden bize
        ulaşabilirsiniz.
      </p>
    </PageShell>
  );
}
