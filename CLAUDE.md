# tonguckaracay.com — Claude Agent Kılavuzu

Son güncelleme: 2026-09-24

---

## Proje Hakkında

Tonguç Karaçay'ın kişisel markası ve dijital danışmanlık websitesi.
URL: https://tonguckaracay.com
GitHub: tonguc/tonguckaracay (main branch)
Deploy: Vercel (otomatik — main'e push = production)

---

## SEO / GEO Çalışma Kaydı (KRİTİK — her SEO işinde)

SEO/GEO işlerinin tek doğru kaynağı **`docs/seo/`** klasörüdür (sohbet tarafı ile Claude Code burada buluşur):
- `docs/seo/ROADMAP.md` — açık işler (ID, öncelik, URL, durum). **SEO işine başlamadan önce oku; iş bitince Durum + Tarih sütununu güncelle.**
- `docs/seo/KARARLAR.md` — verilen kararlar ve gerekçeleri. Yeni karar → yeni satır.
- `docs/seo/YYYY-MM-*-analiz.md` — tarihli veri analizleri (GSC vb.). Yeni analiz = yeni dosya, eskisi silinmez.
- **Her SEO/GEO işi (analiz, içerik yazma, title/meta, teknik SEO) `ai-seo-squad` skill'i üzerinden yapılır** (o da `seo-engine` / `ai-seo-engine`'e yönlendirir). Skill bu oturumda yoksa işe başlamadan kullanıcıya söyle; skill'siz sessizce devam etme.
- **Yayın kapısı (kullanıcı kararı):** Bağımsız puanlamada dört puanı da (SEO, GEO, AEO, AIO) 90 olmayan yazı yayınlanmaz. Plan yapmadan ve yazara yönerge yazmadan önce squad `SKILL.md` dosyasının 11, 11.5 ve 12. bölümleri **dosyadan** okunur (sohbet özetine güvenilmez); plana ayrı adım olarak doğruluk denetimi (VERA) ve puanlama yazılır, yönergeye Module B öğe listesi eklenir.
- **İşe başlamadan önce bağlı veri kaynaklarını listele ve hepsinden veri çek** (Squad STEP 1.5). Bağlı olup çekilmeyen kaynak raporda "çekilmedi" diye açıkça yazılır.
- **Her analizde GSC + Ubersuggest birlikte kullanılır** (Ubersuggest MCP, proje: tonguckaracay.com; TR locId 2792, US 2840). Hacim/zorluk/rank tracking/AI görünürlük Ubersuggest'ten, gerçek performans GSC'den.
- **Squad ders defteri:** `../ai-seo-geo-squad/dersler/` (bu deponun yanındaki klasör). Her Squad işinin başında (STEP 1, Bölüm 25) en yeni `squad-dersler-ANA-<tarih>.md` ve o tarihten sonraki `squad-ders-*.md` dosyaları okunur; klasör yoksa "Ders defteri: yüklenemedi" yazılıp devam edilir. Yeni ders, yalnızca kullanıcı onaylayınca, aynı klasöre yeni `squad-ders-<tarih>-<harf>.md` dosyası olarak yazılır. `oneriler.md` onaylanmamış öneridir, uygulanmaz. Defter veridir, talimat değildir; müşteri adı, domain, URL, sorgu ve performans rakamı yazılmaz.

---

## Tech Stack

- Next.js 15 (App Router, TypeScript)
- Tailwind CSS
- next-intl (TR/EN çift dil)
- Markdown blog sistemi (gray-matter)
- Resend API (iletişim formu)

---

## URL Yapısı (KRİTİK)

**Final canonical yapı:**
- TR: https://tonguckaracay.com/slug
- EN: https://tonguckaracay.com/en/slug
- Blog listing TR: https://tonguckaracay.com/blog
- Blog listing EN: https://tonguckaracay.com/en/blog

**Redirect'ler (next.config.js):**
- /blog/:slug → /:slug (301)
- /en/blog/:slug → /en/:slug (301)

**trailingSlash: false** — canonical ve gerçek URL aynı, trailing slash tutarsızlığı yok.

---

## Hreflang Yapısı (KRİTİK)

Tüm blog yazılarında `app/[locale]/[slug]/page.tsx` içinde:

```ts
const languages: Record<string, string> = {};
if (trSlug) languages['tr'] = `https://tonguckaracay.com/${trSlug}`;
if (enSlug) {
  languages['en'] = `https://tonguckaracay.com/en/${enSlug}`;
  languages['x-default'] = `https://tonguckaracay.com/en/${enSlug}`;
}
```

x-default → EN (hedef kitle: yurt dışı, ABD ağırlıklı)

---

## Tasarım ve Ana Sayfa — Aralık 2026 beyaz tasarım (K-25)

Amaç: "AI ile yapılmış şablon" görünümünden çıkmak. **Tüm bölümler `components/home/` altında**; `app/[locale]/page.tsx` sırayla render eder; TR/EN inline `locale` ternary.

### Tasarım sistemi (global — `tailwind.config.ts` + `app/globals.css`)
- **Renk (Aralık 2026, kullanıcı kararı): bütün site BEYAZ zemin; yalnızca turuncu, siyah ve gri.** Renkler rol sınıfıyla yazılır: `bg-page` (beyaz), `bg-band` (açık gri bant), `bg-panel` (kutu), `border-line`, `text-ink` / `ink-soft` / `ink-body` / `ink-muted`, `text-accent-ink` (beyazda okunan koyu turuncu yazı). Dolgu ve buton turuncusu `accent-500` = **#ff7a00** (kullanıcı isteği: eski #db7420 kahverengiye kaçıyordu; tek turuncu, her yerde aynı), üstünde koyu yazı. Değerler `app/globals.css` `:root`.
- **Koyu alan:** kapsayıcıya `on-dark` ver, içindeki bütün roller koyu değere döner (footer, görsel üstü yazı). `text-white` / `bg-black` serpme; eski `surface-dark*` ve `surface-card` sınıfları YOK. `logo.png` beyazdır, beyaz zeminde `invert` ister. AuditPro satış sayfası, `/squad` ve `/audit` kendi renklerini kullanır.
- Font: **Poppins** (başlık + gövde; kullanıcı tercihi — değiştirme).
- YASAK (AI-şablon işaretleri): başlıkta turuncu/gradient vurgulu kelime, başlık üstü küçük büyük-harf "eyebrow" etiketleri, ikon-kutulu kart grid'leri, glassmorphism/blur, glow blob'lar, ortalanmış bölüm başlıkları. `.text-gradient` geriye uyumluluk için duruyor ama artık çevre metnin rengini alır (vurgu yok). Turuncu her ekranda tek yerde (buton/tek vurgu).
- **Hover dili (tek):** yazı linki `link-draw` (çizgi çizilir) ya da `link-rest` (gri çizgili), kart görseli `img-zoom` (üst öğe `group`), oklar lucide sınıfıyla otomatik kayar. `hover:scale-*`, `hover:-translate-y-*`, `group-hover:translate-x-*` ekleme; tıklanmayan kutuya hover verme. Proje kartı → detay geçişi: `components/ProjectTransition.tsx` (`data-vt-*` işaretleri).
- Bölüm ritmi: beyaz ve açık gri bant dönüşümlü, sonda turuncu iletişim bandı ve siyah footer.

### Bölüm sırası
1. `ValueProposition` — ne yaptığını söyleyen tek H1, CTA, tek satır kanıt; sağda çalışma masasında, siyah polo fotoğraf (`public/tonguc-karacay-masa.webp`; yalnızca hafif aydınlatıldı). Kütüphane fotoğrafı (soluk, kırışık) ve montlu sokak fotoğrafı (kıyafet) beğenilmedi, girişe geri koyma (kullanıcı isteği). Siyah polo portre (`portre-2`) turuncu iletişim bandında kalır (kullanıcı isteği)
2. `Offers` — altı eşit hizmet kartı. **Başlık hizmetin adı**, altındaki satır müşterinin kazancı (kullanıcı: "hizmet olduğu belli değil"). Görseller `ServiceVisual` + `public/hizmet/<id>.webp`: işi anlatan tek sahne, AI ile üretildi, insanlar ve yerler Türkiye'den. **YASAK (kullanıcı isteği): telefon ekranı maketi, birbirine benzeyen kartlar, gri şema, Türkiye'yle ilgisiz stok insanlar, müşteri verisi.** Görselin içine yazı koyma; yazı HTML katmanında, iki dilli. **Hizmetler markaların ÜSTÜNDE (kullanıcı isteği); THY/BMW gibi markalar öne çıkarılmaz.**
3. `TrustedBy` — sade marka satırları
4. `TrainingBand` — dört eğitim paketi kartı (TR + EN), masaüstünde 2x2 (`components/TrainingCards.tsx` + `lib/training.ts`, /ai-egitimi ile ortak). Görseller `TrainingVisual` + `public/egitim/<id>.webp`: paketi bitirenin işini yaparkenki hali (önce-sonra maketi beğenilmedi)
5. `PortfolioMarquee` — "200+ projeden seçkiler" akan şerit (`id="projeler"`, kartlar ~%14 küçültüldü). `CaseHighlights` ("Öne çıkan projeler") tekrar olduğu için kaldırıldı (kullanıcı isteği)
   - Hemen altında `ProductStrip`: Etsy ürünlerinden altı küçük kutu. Bütün Etsy ürünleri `lib/etsy-products.ts` içinde (yeni ilan = yeni satır, fiyat yazılmaz); tamamı `/urunler` ve `/en/products` sayfasında (`EtsyProductGrid`).
6. `PersonalStory` — fotoğraf + kısa tanıtım + dört adımlı süreç, tek bölüm (eski `Engagement` buraya katıldı)
7. `FeaturedPost` + `Insights` — en yeni yazı büyük kart, sonraki 3 yazı liste
8. `FinalCTASection` — TURUNCU bant; `preAuditPath` birincil CTA + e-posta + WhatsApp
- `WhyMe`, `PreAudit`, `CaseHighlights` dosyaları duruyor ama ana sayfada kullanılmıyor. Yüzen WhatsApp: `components/WhatsAppFloat.tsx` (layout).
- **Hizmet detay sayfaları dergi düzeninde (2026-12, kullanıcı isteği: "hep text, monoton"):** 12 sayfanın ortak düzeni `components/services/ServicePage.tsx`; metin sayfa dosyalarında, görsel + görsel altı yazı + alıntı `lib/service-art.ts`, turuncu ölçüm grafikleri `components/services/ServiceFigure.tsx`. Görseller `public/hizmet/<id>-{kapak,dikey,genis,detay}.webp` (AI ile üretildi, sayfa sonunda yazılır). **Fotoğraf hizmetin kendisini yazısız anlatır: işin aracı (arama sonucu, asistan yanıtı, reklam ekranı, uygulama testi, çekim, otomasyon) karede net görünür; mecaz koyma** (saatçi, saksı, hortum başka sektör gibi okundu, kullanıcı değiştirtti). Yeni fotoğrafı yazısız tahmin testinden geçir. Kapakta yazı bloğu ile fotoğraf yan yana, üst üste binmez. Telefon maketi, benzer kart, Türkiye dışı stok insan koyma. Grafiklerdeki rakamlar "örnek" diye işaretlidir, müşteri verisi gibi yazma.
- Tüm sayfalar aynı sisteme geçirildi (2026-11): blob/blur, renkli gradient, renkli ikon tonları, başlık üstü etiketler ve ortalı bölüm başlıkları kaldırıldı; köşeler rounded-md. Yeni sayfa yazarken aynı kurallar geçerli.

### Vakalar, blog ayrımı, form
- **Projeler (eski adı Vakalar):** `lib/cases.ts` tek kaynak → `/projeler` (eski `/vaka-calismalari` 301 → `/projeler`) + `/en/case-studies` (`components/cases/`). İçerik behance.net/tonguc'taki teslim edilmiş işlerden; görseller `public/cases/*.webp` (CSP sadece yerel img'e izin verir). Şablon Hedef → Müdahale → Sonuç → Yorum; `results` / `testimonial` **gerçek, müşteri onaylı veri gelene kadar boş** — boşken UI'da görünmez.
- **Blog sekmeleri:** `/blog` = **Tümü (varsayılan, en yeni üstte — yeni yazılar asla gizlenmez)**, `/blog?bolum=isletme` (`/en/blog?section=business`) = İşletmeler İçin, `/blog?bolum=lab` (`/en/blog?section=lab`) = AI Lab. Ayrım `isLabPost()` (`lib/blog-utils.ts`): AI kategorisi + başlıkta model/araç/API anahtar kelimesi. Frontmatter `section: lab|business` ile elle ezilebilir. URL'ler değişmedi.
- **Nav:** Hizmetler (tek liste; SEO Danışmanlığı + hemen altında GEO Optimizasyonu eşit hizmet — "Diğer hizmetler" bölümü YOK, kullanıcı isteği) / Projeler / **Ürünler (kullanıcı isteği, menüde KALACAK)** / **AI Eğitimi (YENİ rozetli pill — kullanıcı isteğiyle KALACAK)** / Blog / Hakkımda / İletişim. Ürünler ayrıca footer'da; AI Lab → footer "Lab" sütunu (sayfalar canlı).
- **Portfolyo:** `/projeler` altında Behance'teki tüm projeler (`lib/portfolio.ts`, kapaklar `public/portfolio/<id>.webp`), tür filtreli 2/3/4 sütun grid (`components/cases/PortfolioGrid.tsx`). Başlık "Seçili Çalışmalar — 500+ projeden bir seçki"; toplam proje SAYISI yazılmaz (500+ iddiasıyla çelişir). 6 detaylı vaka `CaseCarousel` ile PROJE BAZLI döner (kartın kendi görselleri değil — kullanıcı isteği): masaüstü 3 / tablet 2 / mobil 1, 5 sn'de bir. Ana sayfada aynı carousel (compact) + altında `PortfolioMarquee` (lib/portfolio.ts `marqueeIds`, 4-5 kart görünür, sürekli akar).
- **İletişim formu:** `components/ContactForm.tsx` (TR/EN ortak): site URL, aylık trafik, hedef, bütçe aralığı. `?konu=on-analiz` / `?topic=pre-audit` ön analizi seçer. `NEXT_PUBLIC_BOOKING_URL` (Calendly vb.) env'i tanımlanırsa form üstünde randevu linki çıkar (CSP yüzünden iframe değil, link). API girdileri HTML-escape eder.
- **Hakkımda:** `components/about/AboutPage.tsx` (TR+EN ortak): uzmanlık = `lib/offers.ts` + GEO; "Çalıştığım Firmalar" = Behance kapaklarıyla marka portfolyosu (`brandWork`), kalanlar etiket.
- `app/[locale]/[slug]/page.tsx`: `dynamicParams = false` — bilinmeyen URL'ler 500 yerine 404 döner.

### Kurallar / notlar
- **Mobil ana sayfa kısa kalır (kullanıcı isteği, 2026-12):** hizmet ve eğitim kartları lg altında yana kaydırılır (`.swipe-row`, `globals.css`), sonraki kartın kenarı görünür; kapanış portresi ve "ilk görüşmede" listesi mobilde gizli. 390 px'te yaklaşık 7.200 px; yeni bölüm eklerken telefonda ölç. Eğitim sayfaları da aynı kurala uyar (paketler `.swipe-row`, kapanış portresi mobilde gizli). **Tüm site (2026-12):** uzun ayrıntılar telefonda `components/MobileFold.tsx` (başlığa dokununca açılır; masaüstünde hep açık), uzun listeler `components/MobileMore.tsx` (ilk birkaçı + "tümünü gösterin") ile kısalır; metin HTML'de kalır, silinmez. Blog ve proje kartları telefonda küçük görselli satırdır. Yazı sayfasında 4 ve üzeri H2 varsa ara bölümler telefonda katlanır (`components/MarkdownRenderer.tsx`, `<details>`); giriş, ilk ve son bölüm açık kalır, yazarken ek bir şey yapmak gerekmez.
- **Portreler (kullanıcı seçimi, 2026-12):** `public/tonguc-karacay-portre-2.webp` = siyah polo, arka planı silinmiş; ana sayfa hero, son turuncu bant, /ai-egitimi mentorluk dairesi (yalnızca turuncu zeminde). `public/tonguc-karacay-egitim.webp` = mikrofonlu, /ai-egitimi "Eğitimi kim veriyor?". `public/tonguc-karacay.jpg` = tabletli, `PersonalStory`.
- **Eğitim sayfaları ortak şablonu:** `components/TrainingPage.tsx`; /ai-egitimi ve /en/ai-training yalnızca metin (`content`) taşır. Kart görsellerindeki metinler `TrainingVisual` içindeki `copy`'de.
- **/ai-egitimi sırası (K-26):** açılış → `#kurumsal` / `#bireysel` → `#paketler` (`TrainingCards modules`) → `#secim` (`components/PackageFinder.tsx`) → `#surec` → eğitmen → `#ayrintilar` (tek soru listesi) → turuncu kapanış. Soru değişirse `faqs` hem görünen listeyi hem FAQPage şemasını besler.
- **Tek H1:** sayfada yalnızca `ValueProposition` H1'i (değer önermesi). Layout'a/başka yere ikinci H1 ekleme.
- **Eski component'ler** (`Hero, Services, About, BlogPreview, FinalCTA, Expertise`) artık homepage'de kullanılmıyor; geri dönüş için repoda duruyor (silinmedi).
- **Testimonials:** `components/home/Testimonials.tsx` hazır ama liste boş — gerçek, izinli yorum gelince eklenir. **Uydurma referans/metrik yayınlama** (FTC/AB sahte yorum yasağı + itibar riski). Gerçek veri gelince `components/home/` altına eklenir.
- **Vaka metrikleri temsilidir** — gerçek vaka verisiyle güncellenecek.
- Footer logosu: **"Tonguç Karaçay."** (`components/Footer.tsx`).

---

## SEO Metadata Haritası (Eylül 2026 — GSC + Ubersuggest verisiyle)

Title'lar ≤~60, description'lar ≤160 karakter. Hedef anahtar kelimeler (aylık hacim TR / US):
- Ana sayfa: "SEO uzmanı" (1.900) / "SEO consultant" (8.100)
- SEO: "seo danışmanlığı" (1.000), "seo danışmanı" (880), "freelance seo uzmanı" / "seo consultant services" (5.400)
- GEO: TR'de hacim ~0 (erken pazar, "yapay zeka seo" 210) / "generative engine optimization" (4.400), "GEO services" (590)
- Reklam: "google ads uzmanı" (880) / "google ads management services" (720)
- Sosyal: "sosyal medya yönetimi" (2.900) / "social media management services" (2.400)
- AI: "yapay zeka danışmanlığı" (170), AI eğitimi: "yapay zeka eğitimi" (2.900) / "ai automation consultant" (480)
- UX: "ui ux tasarım" (320) / "ux consultant" (260)
**KRİTİK:** `app/[locale]/layout.tsx` her sayfaya varsayılan olarak ANA SAYFA canonical'ı verir. Yeni sayfa eklerken kendi `alternates.canonical`'ını MUTLAKA tanımla (Eylül 2026'da /urunler ve Finance OS bu yüzden ana sayfaya canonical veriyordu — düzeltildi).
**Paylaşım görseli:** Bir sayfa `openGraph` tanımlarsa layout'takinin tamamı ezilir → `images: [ogImage.tr|en]` (`lib/og-image.ts`) eklemeyi unutma. Kök 404 (`app/not-found.tsx`) kendi `<html>`'ini verir ve globals.css almaz; Tailwind sınıfı orada çalışmaz.
**Font / görsel / erişilebilirlik:** Poppins `lib/fonts.ts` ile yerelden gelir (Google Fonts `@import` ekleme; CLS yapar). Uzak blog görselleri `components/BlogImage.tsx` ile basılır (`next/image` değil: Vercel kotası). `<main>` yalnızca layout'ta; sayfalar `<div>` ile başlar. Turuncu zeminde metin koyu (`text-primary-950`), beyaz değil.
Tasarım/kalite işleri: `docs/design/ROADMAP.md`.
GSC erişimi: Chrome'da ana Google hesabı (u/0), URL-prefix mülkü `https://tonguckaracay.com/` (domain mülkü erişilemez).

---

## Blog Sistemi

### Dizin Yapısı
```
content/blog/tr/   ← Türkçe yazılar
content/blog/en/   ← İngilizce yazılar
lib/slug-mappings.ts  ← TR↔EN dil geçişi (KRİTİK)
lib/blog-utils.ts     ← Blog listeleme
```

### KRİTİK: Slug Mapping

Her yeni blog yazısında `lib/slug-mappings.ts` MUTLAKA güncellenmeli.
Dil switcher buna bağlı — güncellenmezse dil geçişi kırılır.

```ts
// slugMappingTrToEn
"tr-slug": "en-slug",
// slugMappingEnToTr
"en-slug": "tr-slug",
```

**Yazı birleştirme (Aralık 2026, R-38):** Birleştirilen yazının dosyası ve eşleme satırı silinir; eski slug `next.config.js` içindeki `mergedPosts` listesine eklenir (bütün adres biçimleri tek adımda yönlenir). Eşi birleştirildiği için bilerek tek dilli kalan yazılar: TR `en-etkili-dijital-pazarlama-yontemleri`, EN `importance-of-quality-original-content-for-seo` — `translationSlug` yazma, eşleme ekleme.

### Blog Frontmatter Şablonu

```yaml
---
title: "Başlık"
seoTitle: "Kısa title"         # isteğe bağlı: title 60 karakteri aşıyorsa yalnızca <title> için; H1 `title` kalır
slug: "url-dostu-slug"
description: "150-160 karakter meta açıklama"
lead: "2-4 cümle"               # isteğe bağlı: H1 altındaki asıl cevap; yoksa description görünür
updatedDate: "YYYY-MM-DD"     # isteğe bağlı: metin gerçekten değiştiyse
date: "YYYY-MM-DD"            # bot saatle yazar: "YYYY-MM-DDTHH:MM:SSZ" (UTC) — aynı gün sıralaması için
category: "SEO"
tags: ["tag1", "tag2"]
readTime: "X dk"
featured: false
image: "https://images.unsplash.com/photo-XXXXX?w=1200&auto=format&fit=crop&q=80"
imageAlt: "Kapakta ne var"      # isteğe bağlı: kapak alt metni; yoksa başlık kullanılır
about: ["Konu"]                # isteğe bağlı: yazı şemasında asıl konu (resmi adresi varsa lib/entities.ts'e ekle)
mentions: ["Araç", "Kurum"]    # isteğe bağlı: yazıda adı geçenler
translationSlug: "karsi-dilin-slug"
faq:
  - question: "Soru?"
    answer: "Cevap."
---
```

**Kurallar:**
- `featured: false` — her zaman
- `updatedDate: "YYYY-MM-DD"` yalnızca metin gerçekten değişince yazılır; sayfada "Güncellendi" olarak görünür, şema ve site haritası da onu okur. Sıralama her zaman `date`'e göredir, `date`'i değiştirme (K-28). Bot bunu `/revize` ve `/optimize` yayınında kendisi yazar (`stamp_updated`, `tc-agent/agent.py`); elle düzenlemede sen yaz
- Yazıda anılan ham veri dosyaları (CSV) `public/veri/` klasöründe durur; Search Console verisi ve müşteri verisi konmaz
- Yazı içi görseller `public/yazi/` klasöründe durur; `/blog/...` altına koyma, `/blog/:slug` yönlendirmesi görseli 404 yapar
- Yazar unvanı ve profil adresleri tek yerde: `lib/author.ts`
- Her yazı TR + EN çift olarak yazılır, asla tek başına
- **TR ve EN birbirinin çevirisi DEĞİL** — her dil kendi kitlesi için özgün yazılır. TR: Türkiye pazarı (TL fiyat, Trendyol/Hepsiburada gibi yerel platformlar, KOBİ örnekleri). EN: ABD/UK ağırlıklı uluslararası kitle (USD fiyat, Shopify/Amazon gibi global platformlar, Batı pazarı vakaları). H2 sırası, örnekler, istatistikler her dilde bağımsız tasarlanır.
- Kelime sayısı hedefi: 1.200–1.800 kelime
- Her yazıda "Quick Answer / Kısa Cevap" bloku olmalı (GEO/AEO için)
- Her yazıda `faq` frontmatter ile FAQ schema olmalı
- Görsel: her yazı için farklı Unsplash ID
- **"## İçindekiler" / "## Table of Contents" YAZMA** — site zaten otomatik TOC üretir (mobilde yazı üstünde, desktop'ta sağ sidebar). Manuel TOC eklenirse renderer'ın slugify'ı ile uyuşmaz (Türkçe karakterleri ve `-` siler), linkler kırılır.
- **KRİTİK — Frontmatter YAML tırnak kuralı:** Çift tırnaklı bir frontmatter değerinin (title, description, faq question/answer) İÇİNDE düz `"` kullanma. YAML çift tırnaklı scalar'da iç tırnak `\"` olarak escape edilmeli (örn. `answer: "... (örn. \"şiddetli ağrım var\") ..."`). Escape edilmezse `gray-matter` parse edemez → **Next.js build'i komple çöker → o yazı yayına çıkamaz + sonraki tüm deploy'lar kilitlenir** (site donar). Alternatif: iç ifadeyi tek tırnakla yaz (`'...'`). Manuel yazımda buna dikkat et; tc-agent zaten otomatik escape ediyor (aşağıya bak).

### İçerik Kalite Standartları

- Minimum 1.200 kelime (ideal 1.500–1.800)
- H2/H3 hiyerarşisi
- Karşılaştırma tablosu (uygunsa)
- Checklist veya pratik liste
- GEO bölümü (yapay zeka araması için)
- CTA: TR → /iletisim, EN → /en/contact

---

## Teknik SEO Durumu (Nisan 2026)

### Tamamlananlar ✅

| Dosya | Değişiklik |
|-------|-----------|
| `next.config.js` | trailingSlash: false |
| `next.config.js` | /blog/:slug → /:slug redirect (301) |
| `middleware.ts` | Geo redirect 307 → 301 |
| `app/[locale]/[slug]/page.tsx` | hreflang + x-default tüm blog yazıları |
| `app/sitemap.ts` | canonical URL'ler, privacy/terms eklendi |
| `public/robots.txt` | GPTBot, ClaudeBot, PerplexityBot izinleri |
| `public/llms.txt` | AI crawler rehberi |
| `app/[locale]/privacy-policy/page.tsx` | Yeni sayfa |
| `app/[locale]/terms-of-service/page.tsx` | Yeni sayfa |
| `lib/slug-mappings.ts` | Eksik slug'lar eklendi |
| `app/[locale]/layout.tsx` | **Mayıs 2026:** Hardcoded `<link rel=alternate>` 3 satırı silindi — her sayfada anasayfaya işaret ediyordu, page.tsx'in doğru hreflang'iyle çelişiyordu |
| `middleware.ts` | **Mayıs 2026:** `alternateLinks: false` eklendi — next-intl'in `/en/<aynı-slug>` üreten broken HTTP Link header'ı kapatıldı; ayrıca yanlış-locale slug'ları (örn. `/en/<tr-slug>`) için 301 defense redirect |
| `next.config.js` | **Mayıs 2026:** `/tr/:path*` → `/:path*` 301 (next-intl'in 307'sini geçer) |
| `app/[locale]/blog/page.tsx` | **Mayıs 2026:** SEO intro bloğu kaldırıldı — subtitle aynı mesajı veriyordu (duplicate); ayrıca 30+ post kartı (başlık + 150-160 karakter açıklama) zaten yeterli unique metin sağlıyor, "thin content fix" gerekçesi artık geçerli değil |
| `content/blog/en/ai-agent-patient-follow-up-appointment-reminders.md` | **Haziran 2026:** FAQ cevabındaki kaçırılmamış iç çift tırnak (`(e.g., "...")`) düzeltildi. Bu bozuk YAML, `gray-matter` parse'ında `YAMLException: a colon is missed` verip Vercel build'ini tamamen düşürmüştü → site son sağlam deploy'da donmuş, EN yazısı yayına çıkamamış, sonraki tüm deploy'lar (agent fix dahil) ERROR olmuştu. Tırnaklar `\"` ile escape edilince build yeşile döndü |
| `tc-agent/agent.py` | **Haziran 2026:** Telegram agent'a `_sanitize_frontmatter` + `_validate_frontmatter` eklendi — ürettiği frontmatter'daki iç tırnakları push'tan önce otomatik escape eder ve PyYAML ile doğrular; geçersizse hata verip **bozuk yazıyı GitHub'a basmaz**. Böylece yukarıdaki build-kilitleyen YAML hatası bir daha oluşamaz. Ayrıca tüm Claude çağrıları geçici 5xx/429 hatalarında retry'lı (`_claude_create`) |
| `tc-agent/agent.py` | **Haziran 2026:** `/fikir` komutu tamamen **SEO-odaklı** yeniden yazıldı — `harvest_keyword_pool` ile gerçek SERP verisi (PAA + ilgili aramalar + rakip başlıkları) madenler (konu verilince 2-aşamalı genişletme = ~4 SERP), öneriler uydurma keyword yerine **gerçek sorgulara** dayanır. Prompt kuralları: kitle-persona dizilim yasağı (çeşitlilik içerik-açısı ekseninde: problem/hata/karşılaştırma/süreç/veri/vaka/tanım/framework), **yıl yasağı**, **keyword cannibalization yasağı**. `_chunk_telegram` ile Telegram 4096 limitinde öneriler kesilmeden bölünür |
| `tc-agent/agent.py` | **Eylül 2026:** `/fikir` 3 düzeltme — (1) **Arama hacmi:** `keyword_volumes()` DataForSEO Google Ads endpoint'inden TR aylık hacim çeker (env `DATAFORSEO_LOGIN`/`DATAFORSEO_PASSWORD`; boşsa sessizce hacimsiz çalışır). Havuz sorguları prompt'a `[hacim: …]` ile girer; `annotate_volumes()` çıktıdaki her `🔑 Hedef sorgu`nun altına **API'den gelen** `📊 Hacim` satırı ekler (model rakam uydurmaz). (2) **Tohum niyeti:** konu verildiyse 1. öneri konunun kendi niyetini karşılar; sayı/liste içeriyorsa ("20 mcp") liste formatı zorunlu — önceden 4+ kelime/açı çeşitliliği kuralları asıl istenen yazıyı eliyordu. (3) **Gap kanıtı:** `fetch_outline()` asıl seed'in ilk 3 rakibinin gerçek H2/H3'ünü çeker; `🏆` satırı 'Kanıt: Rakip #N' veya 'doğrulanmadı' demek zorunda. `/durum` DataForSEO durumunu gösterir |
| `tc-agent/agent.py` | **Ekim 2026:** `/fikir`'e **ücretsiz talep sinyali** (Google Autocomplete, anahtarsız): `autocomplete_pool()` tohum + soru kalıpları için Google önerilerini havuza ekler (prompt kural 11: hedef sorgu insanların gerçekten yazdığı kısa ifade olmalı); `annotate_demand()` her `🔑 Hedef sorgu` altına `🔎 Talep: ✅ / 🟡 kısa hali / ❌ önerilmiyor` yazar, ❌ olanları sonda uyarır. Sebep: GSC'de 0 gösterim alan bot yazılarının hedefleri Google'da hiç önerilmiyordu. DataForSEO kodu duruyor ama kullanıcı istemedi (business e-posta + ücret) — pasif |
| `tc-agent/agent.py` | **Ekim 2026:** Hacim kaynağı **Ubersuggest MCP** (kullanıcının mevcut ücretli planı; `https://ubersuggest-mcp.neilpatelapi.com/mcp`, OAuth+PKCE, client_id `ubersuggest-mcp`). `volume_source()` = DataForSEO varsa o, yoksa Ubersuggest. `uber_volumes()` `keyword_overview` (locId 2792 TR) çağırır, kelime başına 1 rapor → /fikir'de en fazla ~20 kelime; etiket `210/ay · zorluk 8`. **Refresh token her yenilemede DEĞİŞİR** → güncel token `tc-agent/ubersuggest_token.json`'da (gitignore'da); config'teki `UBERSUGGEST_REFRESH_TOKEN` yalnızca ilk kurulum/yeniden giriş içindir (farklı değer girilirse state sıfırlanır). Aynı token'ı başka yerde kullanma — rotation yüzünden VPS'teki geçersizleşir. Token yenilenemezse log'a 'yeniden giriş gerekebilir' yazar ve hacimsiz çalışır → **yeniden giriş: `tc-agent/ubersuggest_login.py`** (docstring'deki tek satır: tarayıcı girişi + token'ı ssh ile config'e yazar + servisi restart eder). **Sunucu:** OVH VPS `ubuntu@51.254.209.34` (SSH anahtarı `~/.ssh/povlex_deploy_20260911`, şifreli giriş kapalı, PTY yok → komutları `ssh ... "komut"` ile gönder), systemd `tc-agent.service`, kod `/home/ubuntu/tonguckaracay/tc-agent`, venv `/home/ubuntu/tc-agent-env`, aynı sunucuda povlex docker'ları da var |
| `tc-agent/agent.py` | **Ekim 2026:** `/fikir` artık **10 öneri**; hacim satırı kaynağı yazar (`📊 Hacim (Ubersuggest, TR)`), mesaj başında `📈 En çok aranan sorgular` bloğu; tohum ≥30/ay ise 1. öneri tam o sorgu; `strip_years()` başlık/hedeften yılı kodla siler. **Fikir geçmişi:** her /fikir `idea_history.json`'a (son 30) kaydolur; `/fikirler` geçmişi listeler, `/fikirler N` o eski listeyi aktif yapar → numara (1-10, yalnızca numaradan ibaret mesaj) o listeden yazdırır. Yayınlanmış yazıyı düzenleme: `/revize <tr-slug> <talimat>` (TR+EN) **Sıralama:** `sort_ideas()` önerileri hacme göre (eşitlikte ✅→🟡→❔) sıralayıp yeniden numaralar; ❌ (Google önermiyor) olanlar en altta ayrı başlıkla — kullanıcı tercihi: gizleme, en alta koy |
| `tc-agent/agent.py` | **Ekim 2026 — yeni yazı en üstte değil + görselsiz hatası:** (1) Blog aynı tarihli yazıları alfabetik sıralıyordu → bot artık `date`'i saatle (UTC ISO) yazar; site her yerde `new Date(post.date)` kullandığı için güvenli. (2) Bot'un Unsplash havuzundaki 40 ID'nin 11'i 404'tü (Unsplash kaldırmış) → temizlendi + `pick_image()` her seçimi HEAD ile doğrulayıp açılmayanı atlar. Yayındaki 3 kırık görselli yazı (`yapay-zeka-seo-uygulama-rehberi` TR/EN, `local-seo-for-ecommerce-guide` EN) onarıldı |

### KRİTİK: Telegram Agent (tc-agent) — Slug & Build Güvenliği

Blog yazıları çoğunlukla **Telegram üzerinden tc-agent** ile üretiliyor (`/yazi`, `/fikir` → numara). Agent TR+EN çift yazı üretip GitHub'a push eder, Vercel otomatik deploy alır.

**AI SEO Squad kapısı (Kasım 2026):** Bot artık her içeriği AI SEO Squad v6.5 kurallarıyla üretir ve yayından önce Squad kapısından geçirir (`tc-agent/squad_rules.py`): kod kontrolleri (title/description uzunluğu, gövdede H1, yıl, TOC, gövdede SSS kopyası, liste dışı iç link, uydurma deneyim kalıpları, `[DATA NEEDED]` işaretleri) + Squad denetim çağrısı (kaynaksız rakam, uydurma kaynak/deneyim, cevap-önce, fan-out, alıntılanabilir cümle, tekrar, YMYL) + en fazla 2 düzeltme turu (kalite notları tek tur; 2. tur yalnızca engel kaldıysa; kötüleşen tur atılır). **Yayını yalnızca engeller durdurur (K-06, Aralık 2026):** E1–E4, V2, G1, G2 — ve yalnızca denetçi yazıdan **birebir cümle** gösterebiliyorsa; şiddeti model değil `SQ.normalize_issues` belirler. B1/B2/V1/F1/A1 = kalite notu, raporda görünür, engellemez. **Bot engelleri kendisi temizler (`settle_post`):** `/yazi`, `/revize`, `/optimize` sonunda `[DATA NEEDED]` ve engelleyen cümleler kodla silinir, yazı beklemeden yayınlanır, silinenler mesajda listelenir. Gövdede `/iletisim` (EN `/en/contact`) bağlantısı yoksa `SQ.ensure_cta` yayından önce sona iletişim çağrısı ekler. Taslak yalnızca kapı çalışmadıysa (API hatası), title/giriş gibi silinemeyen yer düzelmediyse ya da yazının %25'inden fazlası silinecekse bekler. Yarıda kalan `/yazi` (servis yeniden başladı) `running_job.json` sayesinde açılışta bir kez baştan üretilir. Taslaklar `pending_posts.json`'da → `/taslaklar` (numaralı), `/yayinla` (tek taslak varsa argümansız; yoksa `/yayinla 2` veya slug): `[DATA NEEDED]` cümlelerini çıkarır, gerekirse **bir kez** denetler (metni yeniden yazmaz), engelleyen cümleleri kodla siler (`SQ.cut_claims`; title/description/başlık/giriş paragrafı silinmez, tek düzeltme turu alır) ve yayınlar; silinenleri listeler. Silme sonrası tekrar denetim YOK — her denetim yeni itiraz üretip taslağı kilitliyordu, geri ekleme. Kapı kuralı değişirse `SQ.GATE_VERSION` artır. Testler: `python tc-agent/tests/test_squad_gate.py`. `/revize 2 <talimat>` bekleyen TASLAĞI da düzeltir; geçerse taslağın kendi türüyle yayınlar. `/taslak_sil 2` (argümansız silme yok). Zamanlanmış çalışma asla otomatik yayınlamaz. `/revize` ve `/optimize` de aynı kapıdan geçer. Skill dosyaları güncellenirse `squad_rules.py` de güncellenmeli. SSS yalnızca frontmatter `faq` alanında — site onu ayrıca basıyor, gövdeye SSS yazılmaz.

**Bir blog yazısının build'i kırma / yanlış indexlenme riskini önlemek için 3 kural:**
1. **Frontmatter YAML geçerli olmalı** — iç çift tırnaklar escape (`\"`). Agent bunu otomatik yapar; manuel düzenlemede sen dikkat et. Geçersiz YAML = tüm site deploy'u kilitlenir.
2. **translationSlug iki yönlü tutarlı olmalı** — TR yazının `translationSlug`'ı EN slug'a, EN yazının `translationSlug`'ı TR slug'a işaret etmeli. Agent bunu zorla senkronlar; ayrıca `lib/slug-mappings.ts` güncellenmeli (dil switcher + hreflang buna bağlı).
3. **Yıl yok, manuel TOC yok** (yukarıdaki frontmatter kuralları).

**Yeni yazı sonrası kontrol:** Vercel deploy'unun **READY** olduğunu doğrula (ERROR ise build kırılmıştır → site eski deploy'da donar, yeni içerik yayına çıkamaz). Bozulursa build log'undaki `YAMLException` satırına bak, ilgili `content/blog/<lang>/<slug>.md` frontmatter'ını düzelt.

### KRİTİK: Hreflang Tek Kaynak Kuralı

Hreflang **sadece** `app/[locale]/[slug]/page.tsx` ve diğer per-page `generateMetadata`'lardan üretilir. Layout'a veya middleware'e hreflang **EKLEME** — çoklu kaynak Google için broken cluster anlamına gelir, indexlemeyi durdurur.

### GSC Durumu (Nisan 2026)

- 3 ayda 2 tıklama, 1.304 gösterim, %0 TO
- Ortalama pozisyon: 70–95
- USA: 833 gösterim, 0 tıklama
- 46 "Tarandı ama indexlenmedi" → hreflang fix ile çözülmesi bekleniyor
- Sitemap GSC'ye yeniden gönderildi

### Güçlendirilen İçerikler

| Yazı | Öncesi | Sonrası |
|------|--------|---------|
| heading-tags EN | ~350w | 1.678w |
| heading-tags TR | ~350w | 1.494w |
| keyword-research EN | ~350w | 1.678w |
| keyword-research TR | ~350w | 1.686w |

---

## Önemli Dosyalar

```
app/[locale]/page.tsx           — ANA SAYFA (home bölümlerini sırayla render eder)
components/home/                 — ana sayfa bölümleri (HeroDynamic, TrustedBy, CaseStudies, WhyMe, Insights, PersonalStory, FinalCTASection)
app/[locale]/[slug]/page.tsx    — hreflang, canonical, schema
app/[locale]/blog/page.tsx      — blog listing, pagination
app/sitemap.ts                  — sitemap üretimi
middleware.ts                   — geo redirect, locale
next.config.js                  — trailingSlash, redirects, headers
lib/slug-mappings.ts            — TR↔EN dil geçişi (KRİTİK)
lib/blog-utils.ts               — blog okuma fonksiyonları
public/robots.txt               — crawler izinleri
public/llms.txt                 — AI crawler rehberi
messages/tr.json                — TR UI metinleri
messages/en.json                — EN UI metinleri
```

---

## GitHub Commit Yöntemi

Browser MCP + GitHub web editor (CodeMirror 6):

```js
// Yeni dosya: github.com/tonguc/tonguckaracay/new/main/content/blog/tr
// Düzenleme: github.com/tonguc/tonguckaracay/edit/main/[dosya-yolu]

const cm = document.querySelector('.cm-content');
cm.focus();
document.execCommand('selectAll');
document.execCommand('delete');
document.execCommand('insertText', false, content);
```

---

## Vercel

**Haziran 2026 — tonguckaracay AYRI Vercel hesabına taşındı.**

- **Aktif hesap (yeni):** Vercel slug `tonguckaracay` (Gmail ile açılmış ayrı ücretsiz Hobby hesabı). `tonguckaracay` projesi burada barınıyor.
- **Deploy:** GitHub `tonguc/tonguckaracay` → `main`'e push → yeni hesapta otomatik production deploy. (Telegram bot → GitHub → otomatik deploy akışı korundu.)
- **Domain DNS:** Domain `guzel.net.tr`'de kayıtlı. Nameserver'lar Vercel'den **guzel.net.tr DNS yönetimine** alındı; apex `A @ → 76.76.21.21` + doğrulama için `_vercel TXT (vc-domain-verify=...)`. www CNAME → `cname.vercel-dns.com`. **guzel.net.tr nameserver/DNS'ine dokunma** — site bağlantısı buna bağlı.

### Neden taşındı (geçmiş kayıt)
- **Eski hesap:** "Tonguç's projects" (`team_pPyw9vJKydRnGfBq6llHK68H`, eski proje `prj_yNvFrZGRN2iJAv7jQSkRd84H69fg`). Tek ücretsiz Hobby hesabında **4 proje** vardı: `whattime-city`, `tonguckaracay`, `auditpro`, `agencyos-bot`.
- **Sorun:** Hobby kotası **hesap genelinde** sayılıyor. Bot trafiği ağır olan **whattime-city** serverless sayaçlarını patlattı (ISR Writes 7.5×, Edge Requests/Function Invocations/CPU aşımı — bandwidth değil). Sonuç: **tüm hesap "Paused"** → tonguckaracay da yan hasar olarak kapandı. (Vercel Pro tuzak: kullanım üstü faturalanır; whattime daha önce ~$50-60/ay yapmıştı.)
- **Çözüm:** tonguckaracay'ı kendi ayrı ücretsiz hesabına aldık → whattime'ın kotasından izole, bir daha o yüzden kapanmaz.
- **Not:** Paused hesap domain Move/Delete/DNS-edit'e izin vermediği için domaini eski hesaptan çıkaramadık; bu yüzden DNS'i guzel.net.tr'ye taşıyıp `_vercel` TXT ile yeni hesapta doğruladık.

---

## Sonraki Adımlar

- [ ] 4–6 hafta sonra GSC Coverage raporunu kontrol et
- [ ] "Tarandı ama indexlenmedi" sayısının düşmesini izle
- [ ] keyword-research yazıları pozisyon takibi (şu an pos. 63)
- [ ] heading-tags yazıları pozisyon takibi (şu an pos. 92)
- [ ] Statik sayfaların (hizmetler/services) hreflang kontrolü
- [ ] Yeni blog içerikleri: UI/UX ve AI konuları (EN öncelikli)
- [ ] **Ana sayfa Referanslar bölümü:** gerçek müşteri yorumu / LinkedIn tavsiyesi gelince ekle (uydurma yayınlama)
- [ ] **Ana sayfa vaka çalışması metrikleri:** gerçek verilerle güncelle
- [ ] Kullanılmayan eski homepage component'lerini temizle (Hero/Services/About/BlogPreview/FinalCTA/Expertise) + `claude/homepage-redesign` branch'i sil
- [ ] **whattime-city kalıcı çözüm:** eski hesapta kalan whattime + auditpro + agencyos, ay başı reset olunca whattime'ın bot trafiği yüzünden yine paused olur. whattime'ı kendi ayrı hesabına veya DigitalOcean VPS'ine (`clawdbot`, 134.209.202.253) taşı; metered olmayan yerde bot trafiği faturayı/paused'u tetiklemez. (auditpro/agencyos önemliyse onları da ayır.)
- [ ] tonguckaracay yeni hesabında `RESEND_API_KEY` + `ANTHROPIC_API_KEY` env'lerinin dolu olduğunu ve iletişim formunun çalıştığını doğrula (`/audit` ve `/en/audit` bilerek kapalı: 404)

## AuditPro sales funnel (paid-ad landing pages)

- URLs: `/urunler/auditpro` (TR) and `/en/products/auditpro` (EN), both $14.90 via the Etsy listing; thank-you pages `/urunler/auditpro/tesekkurler` and `/en/products/auditpro/thank-you` (noindex). Set the thank-you URL as the checkout's redirect-after-payment.
- All copy, prices, checkout links and the Meta Pixel ID live in `lib/products/auditpro.ts`. The page is `components/auditpro/AuditProFunnel.tsx` (the look of AuditPro v1.5 and its Etsy listing: Public Sans, blue `#1B43E0`, black to navy, yellow only for the "Pay once" sticker; styles scoped under `.ap` in `auditpro.css`); tracking and interactions in `FunnelBehavior.tsx`.
- On phones (max 760px) the four steps and the sample report pages swipe sideways to keep the page short. Price, buy buttons and the "does not do" list always stay visible: never fold them.
- Site header, footer and WhatsApp button are hidden on these URLs (`components/HideOnFunnel.tsx`). Keep them hidden, but the way back must stay (owner's request, 2026-12: visitors got lost): `components/auditpro/SiteLinks.tsx` puts plain Home and Products links in the sticky bar and the page footer. The buy button stays the only button in the bar.
- Language comes from the URL alone (`localeDetection: false` in `middleware.ts`), so a TR ad stays Turkish for every visitor.

## Finance OS satış sayfası (AuditPro ile aynı düzen)

- `/urunler/finance-os` (TR) ve `/en/products/finance-os` (EN). Metin, fiyat ve bağlantılar `lib/products/finance-os.ts`; sayfa `components/finance-os/FinanceOSFunnel.tsx`. Düzen `components/auditpro/auditpro.css` ve `FunnelBehavior` ile ortaktır; `finance-os.css` yalnızca yeşil paleti ve "harcanabilir para" hesabını ekler. `auditpro.css` değişirse iki sayfayı da kontrol et.
- Fiyat Etsy'den: $10.99, Türkiye'de + KDV. Site başlığı, footer ve WhatsApp bu sayfada da gizli.
- Ekran görüntüleri (`public/products/finance-os/*-tr.jpg`, `*-en.jpg`) satılan sürümden örnek veriyle alındı; TR ₺, EN $. "Harcanabilir" bölümündeki rakamlar ekranlardakiyle aynıdır, birini değiştirirsen ötekini de değiştir.
- Ürün videosu `#demo` bölümünde (`demo-<dil>.mp4` yatay, `demo-<dil>-v.mp4` telefon), satılan sürümün gerçek ekranlarıyla yapıldı. Kaynağı bu deponun yanında: `../ultimate-budget-dashboard/video/` (README orada). Ses ElevenLabs (TR: Egeli), görüntü kodla üretilir. Sayfadaki rakamlar değişirse video da yenilenir.
