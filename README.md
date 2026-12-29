# FırınNet Landing

**Marketing and policy website for the FırınNet mobile app.**
**FırınNet mobil uygulamasının tanıtım ve politika web sitesi.**

---

## Project Overview / Proje Hakkında

**EN** — A small Next.js website that introduces [FırınNet](https://github.com/futurebotcu/F-r-nNet), links to the Google Play listing and hosts the pages app stores require: privacy policy, terms of use, account deletion and contact.

**TR** — [FırınNet](https://github.com/futurebotcu/F-r-nNet) uygulamasını tanıtan, Google Play sayfasına yönlendiren ve mağazaların istediği sayfaları (gizlilik politikası, kullanım koşulları, hesap silme, iletişim) barındıran küçük bir Next.js web sitesi.

## Problem & Purpose / Problem ve Amaç

**EN** — A mobile product needs a credible web presence and stable public URLs for store compliance. This site provides both in a lightweight, statically renderable form.

**TR** — Bir mobil ürünün güven veren bir web yüzüne ve mağaza uyumluluğu için kalıcı public adreslere ihtiyacı vardır. Bu site ikisini de hafif ve statik üretilebilir bir yapıda sağlar.

## Key Features / Temel Özellikler

| EN | TR |
|---|---|
| Landing page with phone mockup and motion | Telefon maketi ve animasyonlu tanıtım sayfası |
| Store buttons linking to the live Google Play listing | Google Play sayfasına bağlanan mağaza butonları |
| Privacy, terms, account deletion, contact and download pages | Gizlilik, koşullar, hesap silme, iletişim ve indirme sayfaları |
| Shared header, footer and page shell components | Ortak başlık, alt bilgi ve sayfa iskeleti bileşenleri |

## Technology Stack / Teknoloji Altyapısı

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · ESLint

## Architecture / Mimari

```
src/app/            # routes: /, /download, /privacy, /terms, /delete-account, /contact
src/components/     # site-header, site-footer, page-shell, phone-mockup, store-buttons, logo, icons
```

## Testing / Testler

**EN** — No automated tests yet; quality checks are `npm run lint` and a production build.

**TR** — Henüz otomatik test yok; kalite kontrolü `npm run lint` ve production derlemesiyle yapılır.

## Current Status / Mevcut Durum

**EN** — Complete for its scope; maintained alongside the FırınNet app.

**TR** — Kapsamı açısından tamamlandı; FırınNet uygulamasıyla birlikte güncelleniyor.

## Installation / Kurulum

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Development Approach / Geliştirme Yaklaşımı

Built by Fatih Kartal with AI-assisted engineering workflows. / Fatih Kartal tarafından yapay zekâ destekli geliştirme süreçleriyle geliştirildi.

## License / Lisans

No open-source license is granted; all rights reserved. / Açık kaynak lisansı verilmemiştir; tüm hakları saklıdır.
