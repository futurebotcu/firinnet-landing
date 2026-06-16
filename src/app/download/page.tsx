import type { Metadata } from "next";
import { GooglePlayButton, AppStoreButton } from "@/components/store-buttons";
import { PhoneMockup } from "@/components/phone-mockup";

export const metadata: Metadata = {
  title: "İndir",
  description:
    "FırınNet'i mobil cihazına indir ve fırıncılığın dijital ağına katıl.",
};

export default function DownloadPage() {
  return (
    <section className="bg-gradient-to-b from-white to-cream">
      <div className="container-page grid items-center gap-12 py-16 md:grid-cols-2 lg:py-24">
        <div className="max-w-xl">
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            FırınNet&apos;i indir
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Fırıncıların dijital ağına katılmak için uygulamayı mobil cihazına
            indir. Android için Google Play&apos;de; iOS sürümü çok yakında.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <GooglePlayButton />
            <AppStoreButton />
          </div>

          <p className="mt-6 text-sm text-ink-soft">
            Mağaza bağlantısı yayına alındığında bu sayfa üzerinden doğrudan
            yönlendirileceksin.
          </p>
        </div>

        <div className="md:justify-self-end">
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}
