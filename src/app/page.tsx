import { StoreButtons } from "@/components/store-buttons";
import { PhoneMockup } from "@/components/phone-mockup";
import {
  FeedIcon,
  NetworkIcon,
  MarketIcon,
  LedgerIcon,
  CheckIcon,
} from "@/components/icons";

const positioning = [
  "Sektöre özel sosyal ağ",
  "Bayi ve tedarikçi bağlantıları",
  "İş araçları",
  "Mobil öncelikli deneyim",
];

const features = [
  {
    icon: FeedIcon,
    title: "Sektörel Akış",
    description:
      "Fırıncılık dünyasındaki gelişmeleri, deneyimleri ve fırsatları sektöre özel bir akışta takip et.",
  },
  {
    icon: NetworkIcon,
    title: "Gruplar ve Bağlantılar",
    description:
      "Meslektaşlarınla bağlantı kur, gruplara katıl ve sektördeki doğru insanlarla aynı ağda ol.",
  },
  {
    icon: MarketIcon,
    title: "Pazar ve Teklif Ağı",
    description:
      "Ürün ve hizmetleri keşfet, teklif al ve ver; alıcı ile satıcıyı tek bir yerde buluştur.",
  },
  {
    icon: LedgerIcon,
    title: "Bayi Defteri",
    description:
      "Bayi ve tedarikçi ilişkilerini düzenli tut, iş akışını mobil cihazından kolayca yönet.",
  },
];

const audiences = [
  {
    title: "Fırın sahipleri",
    description:
      "İşini büyütmek, doğru tedarikçilere ulaşmak ve sektörü takip etmek isteyen fırın sahipleri.",
  },
  {
    title: "Ustalar ve çalışanlar",
    description:
      "Deneyimini paylaşmak, yeni fırsatlar keşfetmek ve mesleki ağını genişletmek isteyen profesyoneller.",
  },
  {
    title: "Bayiler",
    description:
      "Daha fazla fırınla bağlantı kurmak ve iş ağını genişletmek isteyen bayiler.",
  },
  {
    title: "Toptancılar / tedarikçiler",
    description:
      "Ürünlerini doğru kitleye ulaştırmak ve yeni iş bağlantıları kurmak isteyen tedarikçiler.",
  },
];

export default function Home() {
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-cream">
        <div className="container-page grid items-center gap-12 py-16 md:grid-cols-2 md:gap-8 md:py-24 lg:py-28">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-soft shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-strong" />
              Fırıncılığın dijital ağı
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Fırıncıların
              <br />
              dijital ağı
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              FırınNet; fırıncıları, bayileri, tedarikçileri ve sektör
              profesyonellerini tek bir dijital ağda buluşturan modern mobil
              platformdur.
            </p>

            <StoreButtons className="mt-8" />
          </div>

          <div className="md:justify-self-end">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* ===== Positioning band ===== */}
      <section className="border-y border-line bg-white">
        <div className="container-page grid grid-cols-1 gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
          {positioning.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 py-6 sm:px-2 lg:px-0"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent-tint text-accent-strong">
                <CheckIcon className="h-4 w-4" />
              </span>
              <span className="text-sm font-semibold text-ink">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Features ===== */}
      <section id="ozellikler" className="bg-cream py-20 lg:py-28">
        <div className="container-page">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Sektörün ihtiyacına göre tasarlandı
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              FırınNet, fırıncılık sektörünün gerçek iş akışını tek bir mobil
              deneyimde topluyor.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="group rounded-card border border-line bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-tint text-accent-strong transition-colors group-hover:bg-accent group-hover:text-ink">
                  <feature.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Audience ===== */}
      <section id="kimler-icin" className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Kimler için?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Fırıncılık ekosisteminin her halkası FırınNet&apos;te yerini
              buluyor.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {audiences.map((audience) => (
              <article
                key={audience.title}
                className="flex gap-4 rounded-card border border-line bg-cream/60 p-6"
              >
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-ink">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    {audience.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    {audience.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== App preview ===== */}
      <section className="overflow-hidden bg-cream py-20 lg:py-28">
        <div className="container-page grid items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1 md:justify-self-start">
            <PhoneMockup />
          </div>
          <div className="order-1 max-w-xl md:order-2">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Cebinde taşıdığın sektör ağı
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Akış, bağlantılar, teklifler ve iş araçları; hepsi sade ve hızlı
              bir mobil deneyimde. FırınNet, günlük iş akışına kolayca uyum
              sağlayacak şekilde tasarlandı.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Tek dokunuşla sektörel akışa eriş",
                "Doğru bağlantıları kur ve gruplara katıl",
                "Teklifleri ve bayi ilişkilerini düzenli tut",
              ].map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-ink">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-medium text-ink">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== Final CTA ===== */}
      <section id="indir" className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-center sm:px-12 lg:py-20">
            <div
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-2xl"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-accent/10 blur-2xl"
              aria-hidden="true"
            />
            <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Sektöründeki insanlarla aynı ağda buluş.
            </h2>
            <p className="relative mx-auto mt-4 max-w-lg text-lg leading-relaxed text-white/70">
              FırınNet&apos;i indir, fırıncılığın dijital ağına bugün katıl.
            </p>
            <StoreButtons className="relative mt-8 justify-center sm:flex-row" />
          </div>
        </div>
      </section>
    </>
  );
}
