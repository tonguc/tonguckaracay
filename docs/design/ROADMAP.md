# Tasarım / Kalite Yol Haritası: tonguckaracay.com

Kaynak: design-lab jury puan kartı, 2026-12-12 (9 sayfa tipi, 40 sayfa denetimi).
Tahmini puan **6,2 / 10**; "Honorable Mention" eşiği 6,5. Puan bir tahmindir, Awwwards ile bağlantısı yoktur.
SEO işleri burada değil, [`docs/seo/ROADMAP.md`](../seo/ROADMAP.md) içinde tutulur.

**Durum değerleri:** `bekliyor` · `devam` · `hazır (PR)` · `yayında (tarih)` · `iptal (neden)`
**Efor:** S = 1 saatten az · M = yarım gün · L = 1 gün ve üzeri (kaba tahmin)

## Doğrulamada kart ile farklı çıkanlar (2026-12-12)

| Konu | Kartta yazan | Bulunan |
|---|---|---|
| Ana sayfa mobil CLS | Hero kolajına yükseklik ayır | Kolajın yüksekliği zaten sabit. Canlı ölçümde kaymanın (0,23) kaynağı metin: Poppins, Google Fonts'tan `@import` ile geç geliyor, satırlar yeniden kırılıyor. Çözüm `next/font`. |
| JS 339–384 KB | Uygulama JS'ini böl | Bunun yaklaşık 188 KB'ı Google Analytics (`gtag.js`). Asıl kazanç gtag'i geciktirmekte. WhatsApp butonu bir widget değil, düz link; ertelenecek bir şey yok. |
| Blog LCP 6,3 sn | Unsplash görselini sıkıştır | 1,1 MB'lık dosya listedeki tek bir PNG. Ayrıca 12 kart görselinin hiçbiri lazy değil ve hepsi düz `<img>`. |
| /projeler boş siyah kartlar | Kırık kart | Kırık görsel yok (85 görselde 0). Ekran görüntüsü yükleme sırasında alınmış. Yükleme zemini gerekli, kart düzeltmesi değil. |
| 404 simsiyah | Sayfa yok | Sayfa var ve 404 dönüyor, ama `app/layout.tsx` `<html>/<body>` üretmediği için hydration çöküyor. Jury'nin tarayıcısında ekran siyah kaldı, bizimkinde metin göründü. `title` ve `lang` iki durumda da boş. |
| Favicon | "Link yok" | Daha kötüsü: `/favicon.ico` ve var olmayan her uzantılı dosya **500** dönüyor (404 olmalı). |

## Faz 1: Kırık olanlar (önce bu)

Hedef: sunucu hatası, boş sayfa ve erişilebilirlik FAIL'i kalmasın. Tek PR.

| ID | İş | Dosya | Efor | Bitti sayılma ölçütü | Durum |
|---|---|---|---|---|---|
| D-01 | 404'ü düzelt: kendi `<html lang>`, `<body>`, title; TR/EN metin; Ana Sayfa ve Projeler linkleri | `app/not-found.tsx`, yeni `app/[locale]/not-found.tsx` | S | Konsolda React hatası yok, durum kodu 404, /en altında İngilizce | yayında (2026-12-12) |
| D-02 | Uzantılı bilinmeyen URL'lerde 500 → 404 | `app/[locale]/layout.tsx`, `middleware.ts` | S | `/yok.png` 404 döner | yayında (2026-12-12) |
| D-03 | Favicon + apple-touch-icon (TK işareti) | `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` | S | `/favicon.ico` 200 | yayında (2026-12-12) |
| D-04 | Footer sosyal linklerine `aria-label` | `components/Footer.tsx` | S | Denetimde 120 FAIL → 0 | yayında (2026-12-12) |
| D-05 | Header'ı tam opak yap (`/95` → dolu renk) ve üstteki 4 px boşluğu kapat. Blur **kullanma** (tasarım kuralı) | `components/Header.tsx` | S | Kaydırınca arkadan metin görünmez | yayında (2026-12-12) |
| D-06 | Varsayılan `og:image`, TR ve EN. Sayfalar `openGraph`'ı ezdiği için layout'a eklemek yetmez; ortak yardımcı gerekir | `lib/`, sayfa metadata'ları | M | 36 uyarı → 0 | yayında (2026-12-12) |

## Faz 2: Hız ve erişilebilirlik

Hedef: mobil CLS < 0,1, blog LCP < 2,5 sn, ciddi axe ihlali 0.

| ID | İş | Dosya | Efor | Bitti sayılma ölçütü | Durum |
|---|---|---|---|---|---|
| D-07 | Poppins'i `next/font` ile yerelden sun (font aynı kalır); hiçbir yerde kullanılmayan Pacifico yüklemesini kaldır | `app/globals.css`, layout, `tailwind.config.ts` | M | Ana sayfa mobil CLS 0,29 → < 0,1; ai-egitimi masaüstü 0,158 yeniden ölçülür | yayında (2026-12-12). Ana sayfa mobil CLS 0,34 → 0, ai-egitimi masaüstü 0,12–0,16 → 0,002 |
| D-08 | Blog listesi ve yazı kapağını `next/image`'a geçir: ilk görsel `priority`, gerisi lazy | `app/[locale]/blog/page.tsx`, `app/[locale]/[slug]/page.tsx` | M | Blog mobil LCP < 2,5 sn | devam. Yayında (2026-12-12): `next/image` yerine `BlogImage` (boyutlandırmayı Unsplash CDN yapar, Vercel görsel kotası harcanmaz). Blog mobil LCP canlıda 3,4–3,8 sn (önce 6,2–7,7), < 2,5 hedefi tutmadı. Ölçüm bilgisayarındaki Kaspersky HTML sıkıştırmasını açtığı için (17 KB yerine 137 KB) değer olduğundan yüksek; kesin sayı için PageSpeed Insights'ta /blog ölçülecek. Yayında (2026-12-12): telefona 640 px / q50 görsel gidiyor, canlı mobil LCP 2,6–2,8 sn (10 ölçüm; < 2,5 hedefine çok yakın ama bu bilgisayarda tutmadı) |
| D-09 | `gtag.js`'i `next/script` ile geciktir. CSP'de engellenen `stats.g.doubleclick.net` isteği için karar: izin ver ya da GA'da Google Signals'ı kapat | layout, `next.config.js` | S | GA gerçek zamanlı raporda ziyaret görünür, konsol temiz | devam. Yayında (2026-12-12), kısmen: gtag düşük öncelikle iniyor. Head'de kaldı (Search Console doğrulaması). Konsol uyarısı sürüyor. Test edildi (2026-12-12): `allow_google_signals: false` uyarıyı KESMİYOR; kesen tek ayar Consent Mode `ad_storage: denied`, Karar (2026-12-12, kullanıcı): Analytics kodu eskisi gibi kalacak, reklam izni ayarı eklenmeyecek; zararsız konsol uyarısı kabul edildi |
| D-21 | AuditPro satış ve teşekkür sayfaları: düşük kontrast, klavyeyle kaydırma ve görsel büyütme | `components/auditpro/` | S | axe 0 ihlal (TR + EN, mobil + masaüstü) | yayında (2026-12-12), canlıda axe 0 ihlal, klavye testi geçti |
| D-22 | AuditPro satış ve teşekkür sayfalarını v1.5 tasarımına geçir: metin, ekran görüntüleri, örnek PDF'ler, TR/EN videolar (yatay + dikey), paylaşım görselleri | `components/auditpro/`, `lib/products/auditpro.ts`, `public/products/auditpro/` | L | Sayfada v1.4 ekranı kalmaz; axe 0 ihlal; 390–1920 px'te yatay taşma yok | yayında (2026-12-14) |
| D-10 | Kontrast: turuncu TR/EN düğmesinde koyu metin; WhatsApp butonunu siyah/turuncu sisteme al | `Header.tsx`, `WhatsAppFloat.tsx` | S | axe color-contrast 0 (ai-egitimi'ndeki 6 ihlal dahil) | yayında (2026-12-12) |
| D-11 | "İçeriğe geç" linki + `<main id>` | layout | S | İlk Tab'da görünür | yayında (2026-12-12) |
| D-12 | /projeler carousel: ekran dışındaki (`aria-hidden`) kartların linklerini Tab sırasından çıkar; etiket–metin uyumsuzluğu (18); "Projeyi incele" odak halkası | `CaseCarousel.tsx`, `CaseCard.tsx` | M | axe aria-hidden-focus ve label-mismatch 0 | yayında (2026-12-12) |
| D-13 | Mobil: WhatsApp butonu hero kanıt satırını örtmesin; header'dan "Blog"u çıkar (menüde var); footer linkleri 44 px | `WhatsAppFloat.tsx`, `Header.tsx`, `Footer.tsx` | S | 390 px'te örtüşme yok | yayında (2026-12-12) |
| D-14 | Başlık atlamaları (h1→h3 /projeler, h2→h4 hizmet sayfaları) | sayfa dosyaları | S | 7 uyarı → 0 | yayında (2026-12-12) |

## Faz 3: Hareket ve karakter

Hedef: Creativity (5) ve Animations (4) puanları. Faz 1–2 yayına çıkmadan başlama.

| ID | İş | Efor | Not | Durum |
|---|---|---|---|---|
| D-15 | Tek hover dili: link altı çizgisi çizilir, ok kayar, görsel hafif büyür; filtre, carousel ve dil düğmeleri dahil | M | `link-underline` sınıfı zaten var | yayında (2026-12-12). Kurallar `globals.css`: `link-draw`, `link-rest`, `img-zoom`; oklar otomatik. Tıklanmayan kutulardaki hover kaldırıldı |
| D-16 | Sayfa geçişi: proje kartı görseli → detay sayfası kapak görseli (View Transitions), diğerlerinde kısa cross-fade | L | `prefers-reduced-motion`'da kapalı; desteklemeyen tarayıcıda normal geçiş | yayında (2026-12-12), kapsam daraltıldı: yalnızca proje kartı ↔ detay (`ProjectTransition.tsx`). Menü geçişlerine cross-fade eklenmedi (gezinmeyi yavaşlatmasın). Tarayıcının geri tuşunda animasyon yok |
| D-17 | Siteye tek bir akılda kalan fikir. Öneri: 26 yılın işlerini zaman içinde gezdiren etkileşimli arşiv; eldeki portfolyo görselleriyle yapılabilir | L | Önce eskiz, sonra kod. Proje yılları Tonguç'tan doğrulanmalı | karar bekliyor |
| D-18 | /ai-egitimi hero'sunun boş sağ yarısı ve /projeler son satırdaki yalnız kart | M | | yayında (2026-12-12). /ai-egitimi: `TrainingFlow` paneli (metin `sectorDetails`ten); /projeler: son satırı dolduran Behance kutusu ve yatay son kart |

## Faz 4: İçerik derinliği

| ID | İş | Efor | Bağımlı | Durum |
|---|---|---|---|---|
| D-19 | 3 amiral vaka: problem → rol → süreç → sonuç, vaka başına 4–6 görsel. Öneri: BMW Servis, Network Hardwares, sigorta şirketi | L | Tonguç: ekran görüntüleri, süreç notları. Sonuç metriği yalnızca gerçek ve onaylıysa yazılır | engelli (malzeme) |
| D-20 | `/ai-projects/*` başlıkları: tekrarlayan "Yapay Zeka ile Geliştirilen…" kalıbını kaldır, 70 karakteri aşanları kısalt (19 sayfa) | M | SEO işi: `ai-seo-squad` üzerinden ve GSC verisine bakarak | bekliyor |

## Sıra ve ölçüm

1. Faz 1 → yayın → jury denetimini tekrarla.
2. Faz 2 → yayın → yeniden ölç. Teknik işlerin etkisi burada netleşir.
3. Faz 3 ve 4 paralel yürüyebilir. Faz 4 malzeme bekler.

Jury ağırlıkları: Design %40, Usability %30, Creativity %20, Content %10. Faz 1–2 daha çok Usability'yi ve geliştirici puanlarını, Faz 3 Design ile Creativity'yi hedefler. Eşiğin hangi fazda aşılacağı önceden bilinemez; her fazdan sonra yeniden puanlanır.
Her faz ayrı branch + Vercel preview. `main`'e push = production.
