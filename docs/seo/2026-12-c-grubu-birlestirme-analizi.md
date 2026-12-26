# C grubu: birleştirme analizi (2026-12-26)

İlgili iş: R-13. Durum: 4 yönlendirme Tonguç tarafından onaylandı ve uygulandı (R-38, K-17).

## Kaynaklar
- Search Console (Chrome, URL-prefix mülkü, Web araması): "16 ay" seçildi, mevcut veri 10.01–24.12.2026. Son günler eksik olabilir. API bağlantısı 403 verdi, kullanılmadı.
- Search Console Bağlantılar raporu: 20 dış bağlantının tamamı ana sayfaya.
- Ubersuggest: TR 2792, US 2840 (aylık hacim / zorluk, tahmin).
- OpenSEO: çekilmedi (kullanıcı tercihi). GA4: çekilmedi.
- Sınır: gösterim çok az, anonim sorgular tabloda görünmüyor. Çakışma (cannibalization) KANITLANMADI; öneriler metin ve niyet benzerliğine dayanıyor.

## Sonuç

| Aday | Gösterim (tıklama 0) | Hacim / zorluk | Öneri |
|---|---|---|---|
| /seo-ile-organik-trafigi-artirmanin-yontemleri | 2 | "organik trafik" 0 / 17 | Birleştir → /seo-nedir-nasil-yapilir |
| /en/how-to-increase-organic-traffic-with-seo | 7 | "how to increase organic traffic" 140 / 48 | Birleştir → /en/what-is-seo-how-does-it-work |
| /kaliteli-ve-ozgun-icerigin-seo-icin-onemi | 1 | "özgün içerik" 20 / 24 | Birleştir → /icerik-pazarlamasi-ve-seo-optimizasyonu |
| /en/most-effective-digital-marketing-methods | 12 | "digital marketing strategies" 5.400 / 71 | Birleştir → /en/digital-marketing-strategies-and-tools |
| /en/digital-marketing-strategies-and-tools | 7 | aynı | Kalsın; üstteki yazıyı içine alsın |
| /site-ici-seo-nasil-yapilir | 2 (poz. 81,5) | "site içi seo" 50 / 10 | Kalsın, yeniden yaz |
| /google-analytics-ile-site-optimizasyonu | 1 | "google analytics nedir" 260 / 23 | Kalsın, yeniden yaz (eski Analytics terimleri) |
| /en/website-optimization-with-google-analytics | 1 | "google analytics website optimization" 0 / 4 | Kalsın, eski terimleri düzelt |
| /en/what-is-inbound-marketing-how-to-do-it | 7 | "what is inbound marketing" 1.000 / 60 | Şimdilik bırak; ayrı niyet |
| /en/social-media-management-and-online-marketing | 2 | "social media and seo" 880 / 72 | Şimdilik bırak; ayrı niyet |

## Yönlendirme uygulanırsa
1. Önce işe yarar bölümler hedef yazıya taşınır, sonra 301 eklenir.
2. `next.config.js` içindeki eski adresler (`…-old`, `/seoda-organik-trafigi-arttirmanin-yontemleri`) doğrudan yeni hedefe çevrilir; zincir kalmaz.
3. İç bağlantılar, `lib/slug-mappings.ts`, `translationSlug`, site haritası güncellenir. Eşi kalkan yazılar (/en/importance-of-quality-original-content-for-seo, /en-etkili-dijital-pazarlama-yontemleri) tek dilli kalır; hreflang ve dil düğmesi buna göre denetlenir.
4. Test: eski adres tek adımda 301, hedef 200, canonical kendisi.
