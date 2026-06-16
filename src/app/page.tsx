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
      <section className="relative overflow-hidden bg-white">
        {/* layered premium backdrop */}
        <div
          className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-32 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-accent-tint/70 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-cream"
          aria-hidden="true"
        />

        <div className="container-page relative grid items-center gap-12 py-16 md:grid-cols-2 md:gap-10 md:py-24 lg:py-28">
          <div className="max-w-xl">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-ink-soft shadow-soft backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-strong/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-strong" />
              </span>
              Fırıncılığın dijital ağı
            </span>

            <h1 className="animate-fade-up mt-6 text-[2.75rem] font-bold leading-[1.05] tracking-tight text-ink [animation-delay:80ms] sm:text-6xl">
              Fırıncıların
              <br />
              <span className="relative inline-block">
                dijital ağı
                <span
                  className="absolute -bottom-1 left-0 h-3 w-full -skew-x-6 rounded-sm bg-accent/55"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="animate-fade-up mt-6 text-lg leading-relaxed text-ink-soft [animation-delay:160ms]">
              FırınNet; fırıncıları, bayileri, tedarikçileri ve sektör
              profesyonellerini tek bir dijital ağda buluşturan modern mobil
              platformdur.
            </p>

            <StoreButtons className="animate-fade-up mt-8 [animation-delay:240ms]" />

            <div className="animate-fade-up mt-8 flex items-center gap-4 [animation-delay:320ms]">
              <div className="flex -space-x-2.5">
                {[
                  "from-accent to-accent-strong",
                  "from-ink to-[#3a3f4a]",
                  "from-cream-deep to-accent-tint",
                  "from-accent-strong to-accent-deep",
                ].map((g, i) => (
                  <span
                    key={i}
                    className={`h-9 w-9 rounded-full border-2 border-white bg-gradient-to-br ${g} shadow-soft`}
                  />
                ))}
              </div>
              <p className="text-sm leading-snug text-ink-soft">
                Fırıncılık sektörünün
                <br className="hidden sm:block" /> profesyonelleri için
                tasarlandı.
              </p>
            </div>
          </div>

          <div className="animate-fade-up md:justify-self-end [animation-delay:200ms]">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* ===== Positioning band ===== */}
      <section className="border-y border-line bg-white">
        <div className="container-page grid grid-cols-1 gap-x-8 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {positioning.map((item) => (
            <div key={item} className="flex items-center gap-3 py-6">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-tint text-accent-deep ring-1 ring-accent/20">
                <CheckIcon className="h-4 w-4" />
              </span>
              <span className="text-sm font-semibold text-ink">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Features ===== */}
      <section
        id="ozellikler"
        className="scroll-mt-24 bg-cream py-20 lg:py-28"
      >
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent-deep">
              Özellikler
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Sektörün ihtiyacına göre tasarlandı
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              FırınNet, fırıncılık sektörünün gerçek iş akışını tek bir mobil
              deneyimde topluyor.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <article
                key={feature.title}
                className="group relative overflow-hidden rounded-card border border-line bg-gradient-to-b from-white to-cream/40 p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-float"
              >
                {/* top accent hairline reveals on hover */}
                <span
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-strong transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-tint text-accent-deep ring-1 ring-accent/20 transition-colors duration-300 group-hover:bg-accent group-hover:text-ink group-hover:ring-accent">
                    <feature.icon className="h-6 w-6" />
                  </span>
                  <span className="text-sm font-semibold text-ink-faint">
                    0{i + 1}
                  </span>
                </div>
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
      <section
        id="kimler-icin"
        className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-white via-white to-cream py-20 lg:py-28"
      >
        <div
          className="bg-dot-grid pointer-events-none absolute right-0 top-0 h-80 w-1/2 opacity-60 [mask-image:radial-gradient(70%_70%_at_100%_0%,black,transparent)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-page relative">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent-deep">
              Kimler için
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Sektörün her halkası için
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
                className="group relative flex gap-4 overflow-hidden rounded-card border border-line bg-white/70 p-6 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-white hover:shadow-card"
              >
                {/* left accent bar reveals on hover */}
                <span
                  className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-accent to-accent-strong transition-transform duration-300 group-hover:scale-y-100"
                  aria-hidden="true"
                />
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-strong text-ink shadow-soft ring-1 ring-accent-strong/25 transition-transform duration-300 group-hover:scale-105">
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
      <section className="relative overflow-hidden bg-cream py-20 lg:py-28">
        <div
          className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-page relative grid items-center gap-12 md:grid-cols-2 lg:gap-16">
          <div className="order-2 md:order-1 md:justify-self-start">
            <PhoneMockup />
          </div>
          <div className="order-1 max-w-xl md:order-2">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent-deep">
              Mobil deneyim
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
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
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-ink shadow-soft">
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
      <section id="indir" className="scroll-mt-24 bg-white py-20 lg:py-28">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-ink via-[#1c1f27] to-ink px-6 py-20 text-center shadow-float sm:px-12 sm:py-24 lg:py-28">
            <div
              className="bg-dot-grid pointer-events-none absolute inset-0 opacity-[0.15] [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-accent/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
              aria-hidden="true"
            />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/80 backdrop-blur">
              Hemen başla
            </span>
            <h2 className="relative mx-auto mt-6 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl sm:leading-tight lg:text-[2.625rem]">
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
