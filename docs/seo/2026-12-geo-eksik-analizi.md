# GEO eksik analizi: tonguckaracay.com (2026-12-29)

Yöntem: AI SEO Squad (STANDARD, GEO odaklı). Rakamlar düzeltmelerden önceki durumu gösterir; R-50, R-51, R-52, R-54, R-58 ve R-53'ün şema bölümü aynı gün yapıldı. İşler [ROADMAP](./ROADMAP.md)'te: yeni R-50…R-58, açık olan R-08, R-16 ve R-28.

## Sonuç

**Erişim tarafı sağlam. En büyük eksik, birçok sayfanın Google dizininde olmaması. Ardından görünen yazıların hizmetlere bağlanmaması, eski kalan tarihler ve site dışında bağımsız bahis bulunamaması geliyor.**

- Site haritasındaki 168 adresin hepsi açılıyor, noindex yok, robots.txt hiçbir yapay zeka botunu engellemiyor, metin JavaScript olmadan okunuyor.
- Google'ın yapay zeka özelliklerinde 3 ayda **329 gösterim, 2 tık** (28.09–27.12). Gösterimlerin 199'u Türkiye'den, 77'si ABD'den.
- Görünenler yazılar, ana sayfa, Hakkımda ve İletişim. **12 hizmet sayfasının toplamı 2 gösterim**, iki eğitim sayfası 0.
- ChatGPT ve Gemini, yeni soru seti: **Ölçülmedi** (Ubersuggest'te henüz cevap yok). Perplexity: **Ölçülmedi** (izlenmiyor). Son ölçüm 26–27 Aralık: 10 Türkçe soruda ChatGPT'nin 29, Gemini'nin 15 cevabının hiçbirinde site kaynak gösterilmedi.

## Eksikler

| # | Eksik | Kanıt | Etiket |
|---|---|---|---|
| 1 | **Birçok sayfa Google dizininde değil.** Dizinde olmayan sayfa Google'ın yapay zeka yanıtlarında kaynak olamaz | 26 Aralık'ta 168 adresin 49'u dizin dışıydı, 40'ı yazı ([dizin analizi](./2026-12-dizin-analizi.md)). Bugün altı İngilizce hizmet sayfasının dördü hâlâ dışarıda: seo-consulting (tarandı, alınmadı), ui-ux-design (biliniyor, taranmadı), ai-solutions ve social-media-management (Google adresi tanımıyor). Türkçe hizmet sayfalarının altısı da dizinde | URL denetimi |
| 2 | **En çok görünen yazılar hizmetlere bağlanmıyor.** | En görünür yazılardan beşinin (MiMo TR, VPS TR ve EN, EN anahtar kelime araçları, EN ChatGPT + Claude) gövdesinde iletişim bağlantısı var, hizmet ya da eğitim bağlantısı yok. Beşi, sayfa bazındaki 381 gösterimin 142'si. Üç reklam/sosyal medya hizmet sayfasına da hiçbir yazıdan bağlantı yok | dosyada doğrulandı |
| 3 | **Yenilenen yazılar eski tarihli görünüyor.** | 38 yazı (18 TR + 20 EN) metninde, yayın tarihinden sonra güncellendiğini söylüyor ama `updatedDate` alanı boş; şema ve site haritası ilk yayın tarihini veriyor. Örnek: /geo-nedir-nasil-yapilir "26 Aralık 2026'da yeniden yazıldı" diyor, şemada `dateModified` 2026-01-06 | dosyada doğrulandı; örnek canlıda |
| 4 | **Site dışında bağımsız bahis bulunamadı.** | İki web aramasında yalnızca kendi site ve profiller çıktı. 26 Aralık örnekleminde izlenen 10 sitenin toplam 251 kaynak gösteriminden 2'si bu sitenin; webtures 100, magnadijital 91 | araç verisi, küçük örneklem |
| 5 | **Dış profillerde farklı unvanlar var.** | Dribbble: "Senior UX Designer at Central Bank of Turkey". Behance başlığı arama sonucunda: "UI/UX Lead, Growth Hacking". Sitede: "Digital Product & AI Experience Manager". LinkedIn bu analizde açılmadı | Dribbble canlıda, Behance arama sonucundan |
| 6 | **14 yazının gövdesi "neyi kaldırdık" notuyla başlıyor.** Cevap nottan sonra geliyor | 14 yazının 9'u zaten dizinde değil; dizindeki beşi öncelikli. Başlığın altında kısa açıklama görünüyor, 6 yazıda nottan sonra "Kısa cevap" var. Tek bir gözlemsel çalışmada alıntılar sayfanın ilk bölümlerinde yoğunlaşıyor | dosyada doğrulandı |
| 7 | **Ölçüm hizmetleri kapsamıyor.** | Ubersuggest'teki 15 soru Türkçe ve beş yazıyla ilgili; hizmet, marka adı ve İngilizce soru, rakip ve takma ad yok. Yapay zeka çalışmasının talebe etkisi de izlenmiyor; formda `generate_lead` olayı hazır | araç verisi, kod |
| 8 | **Proje sayfalarında ölçülmüş sonuç yok.** | 14 proje sayfası 72–111 kelime, sonuç alanı boş | canlıda doğrulandı |
| 9 | **Kişi şeması yarım.** | Hakkımda sayfalarında ProfilePage yok; İngilizce sayfalarda da açıklama Türkçe; hizmet ve kurs şemaları kişi kaydına `@id` ile bağlı değil | canlıda doğrulandı |
| 10 | **13 eski yazı zayıf.** | 6 TR + 7 EN: SSS yok, hepsi 700 kelimenin altında, 11'i dış kaynaksız | dosyada doğrulandı |
| 11 | **llms.txt eski.** | GEO hizmeti ve yapay zeka eğitimi yazmıyor, tarih Eylül 2026. Google bu dosyayı kullanmıyor | canlıda doğrulandı |

## Plan

| İş | Öncelik | Kutu | Ne yapılacak | Kim | Emek | Beklenen etki (varsayım) | Ölçüm |
|---|---|---|---|---|---|---|---|
| R-50 | P1 | HEMEN | Talep bazı: son 90 günde kaç `generate_lead` geldi, hangi sayfadan; formu bir kez dene | Claude | düşük | Etki etmez; diğer işlerin talebe yarayıp yaramadığını gösterir | GA4, 2027-01-26 ve 2027-03-26 |
| R-51 | P1 | HEMEN | Beş görünür yazıdan konuya uyan hizmet ya da eğitim sayfasına bağlantı; dizine girmeyen İngilizce hizmet sayfalarına ve bağlantısız reklam/sosyal medya sayfalarına yazılardan bağlantı | Claude | düşük | Görünen sayfadan hizmete yol açılır, taranma kolaylaşır; dizine girme garantisi yok | URL denetimi 2027-01-09; GA4 |
| R-28 | P1 | HEMEN | Dört İngilizce hizmet sayfasını izle, 9 Ocak'ta dışarıdaysa yeniden iste; kalan iki adresi gönder: /vps-ai-agent-n8n-kurulumu (Google tanımıyor) ve /en/ai-agent-vps-vs-own-server-comparison (dizinde, ama son tarama 5 Aralık, yenilenmeden önce) | Claude + Tonguç | düşük | Google'da kaynak olmanın ön koşulu | URL denetimi 2027-01-09 |
| R-52 | P2 | HEMEN | Güncellendiğini söyleyen 38 yazıya doğru `updatedDate` yaz. Git taramasında çıkan diğer yazıları tek tek oku, biçim değişikliğini sayma (K-28) | Claude | düşük | Google değişikliği doğru okur | Canlı şema, site haritası, son tarama tarihi |
| R-53 | P2 | HEMEN | Dribbble ve Behance tanıtımlarını sitedekiyle eşitle; Kişi şemasını tamamla (ProfilePage, `@id`, İngilizce açıklama) | profiller Tonguç, şema Claude | düşük | Kimlik her yerde aynı okunur | Profil kontrolü, şema testi |
| R-54 | P2 | HEMEN | 14 yazıda değişiklik notunu sona al, gövdeyi cevapla başlat; önce dizindeki 5 yazı | Claude | orta | Girişten alıntılanma şansı artabilir | 14 yazı grup olarak, GSC 2027-01-26 ve 2027-03-26 |
| R-55 | P1 | PLANLA | Üç bağımsız bahis: müşteri ya da iş ortağı sayfası, eğitim verilen kurum, konuk yazı | Tonguç (Claude liste ve taslak hazırlar) | yüksek | En yavaş iş, potansiyeli yüksek; nedensellik kanıtlanmış değil | Bağımsız bahis sayısı, 3 ayda bir |
| R-56 | P1 | PLANLA | Proje sayfalarına gerçek, izinli sonuç ekle | Tonguç verir | orta | Hem alıntı hem satış için özgün kanıt | Sonuç yazılan proje sayısı |
| R-08 | P1 | PLANLA | Ubersuggest'e önce Türkçe hizmet ve marka soruları, sonra İngilizce; takma ad ve rakipler | Claude, Tonguç onayıyla | düşük | Görünürlüğü artırmaz, ölçülebilir yapar | İlk cevap döngüsü |
| R-16 | P2 | PLANLA | Bing Webmaster'a giriş; Copilot alıntı verisi için | Tonguç | düşük | Yalnızca ölçüm | İlk rapor |
| R-57 | P2 | PLANLA | 13 eski yazıyı yeniden yaz ya da birleştir; /en/what-is-ui-ux-designer-how-do-they-work önce | Claude | yüksek | Zayıf sayfa sayısı azalır | 6 aylık gösterim |
| R-58 | P3 | DOLDUR | llms.txt'yi güncelle | Claude | düşük | Google'da etkisi yok | Canlı kontrol |

**YAPMA**
- ai.txt, özel "/ai/" dosyaları, yalnızca yapay zeka için özel şema: Google, yapay zeka özellikleri için bunlara gerek olmadığını söylüyor.
- Kelime sayısı için metin uzatmak (K-07), ücretli "en iyi ajanslar" listeleri ve bağlantı listesini görmeden bağlantı reddi: Squad görüşü.

## Yazı listeleri

**Değişiklik notuyla başlayan 14 yazı.** Dizinde olan 5:
- TR: chatgpt-ile-e-ticaret-urun-aciklamasi-yazma, hasta-takip-hatirlatma-ai-agent-kurulumu, musteri-hizmetleri-chatbotunda-token-maliyetini-dusuren-ayarlamalar, yapay-zeka-araclari-ve-kullanim-alanlari
- EN: local-seo-for-ecommerce-guide

Dizinde olmayan 9:
- TR: claude-gpt-4-token-maliyet-karsilastirmasi, google-ads-kampanya-optimizasyonu-rehberi, instagram-reels-yapay-zeka-trend-analizi-icerik-planlama
- EN: ai-agent-patient-follow-up-appointment-reminders, ai-trend-analysis-instagram-reels-content-planning, chatgpt-ecommerce-product-descriptions-guide, claude-gpt-4-token-cost-comparison, google-ads-campaign-optimization-guide, how-to-reduce-token-costs-in-customer-service-chatbots

**Tarihi eksik 38 yazı**
- TR (18): ai-agent-musteri-hizmetleri-otomasyonu, ai-agent-nedir-dijital-pazarlamada-nasil-kullanilir, e-ticaret-yerel-seo-rehberi, geo-checklist-turkce-icerik-optimizasyonu, geo-nedir-nasil-yapilir, google-analytics-ile-site-optimizasyonu, heading-tags-nedir-h1-etiketi-nasil-kullanilir, site-ici-seo-nasil-yapilir, hasta-takip-hatirlatma-ai-agent-kurulumu, icerik-pazarlamasi-ve-seo-optimizasyonu, kaliteli-backlink-nedir-nasil-alinir, kobi-yapay-zeka-egitim-programi, kullanmaniz-gereken-seo-araclari, musteri-hizmetleri-chatbotunda-token-maliyetini-dusuren-ayarlamalar, prompt-muhendisligi-ile-para-kazanma, seo-nedir-nasil-yapilir, serp-nedir-google-icin-neden-onemlidir, yapay-zeka-ui-tasarim-araclari
- EN (20): ai-agent-customer-service-automation, ai-agent-vps-vs-own-server-comparison, on-page-seo-complete-guide, website-optimization-with-google-analytics, what-are-heading-tags-how-to-use-h1, ai-agent-patient-follow-up-appointment-reminders, ai-prompt-engineering-ways-to-make-money, ai-tools-small-business-owners-training, ai-ui-design-tools, automate-instagram-content-calendar-claude-mcp, digital-marketing-strategies-and-tools, essential-seo-tools-you-should-use, geo-targeted-content-optimization-checklist, how-to-get-cited-in-chatgpt, how-to-reduce-token-costs-in-customer-service-chatbots, what-are-quality-backlinks-how-to-get-them, what-is-ai-agent-digital-marketing-guide, what-is-geo-generative-engine-optimization, what-is-seo-how-does-it-work, what-is-serp-why-it-matters-for-google

**Zayıf 13 eski yazı**
- TR (6): dijital-pazarlama-stratejileri-ve-araclari, inbound-marketing-nedir-nasil-yapilir, en-etkili-dijital-pazarlama-yontemleri, dropshipping-ile-dijital-pazarlama, sosyal-medya-yonetimi-ve-online-pazarlama, profesyonel-seo-uzmani-nedir-nasil-olunur
- EN (7): what-is-inbound-marketing-how-to-do-it, what-is-ui-ux-designer-how-do-they-work, dropshipping-and-digital-marketing, importance-of-quality-original-content-for-seo, social-media-management-and-online-marketing, content-marketing-and-seo-optimization, what-is-seo-specialist-how-to-become-one

## Veri notu

- **Çekildi (2026-12-29):** Search Console (yapay zeka raporu; 35 adresin URL denetimi, tüm site değil), canlı tarama (168 sayfa), depo ve git geçmişi, Ubersuggest, OpenRush izleyici geçmişi (26 Aralık kontrolü), geo-optimizer, iki web araması.
- **Çekilmedi:** Bing Webmaster (oturum kapalı), OpenSEO (üyelik yok), GA4 (bugün çekilmedi; 26–27 Aralık bazında yapay zeka araçlarından ziyaret görünmüyordu).
- Backlink kalitesi kontrol edilemedi: Ubersuggest 1.327 alan adından 1.356 bağlantı ve alan adı otoritesi 5 gösteriyor, ama bağlantı listesi boş döndü.
- OpenRush'ın 4 Ocak kontrolü 25 kredi istiyor, bakiye 9; çalışmayabilir.
- Yapay zeka gösterimleri normal arama gösterimlerinin içindedir, üstüne eklenmez. Sayfa bazındaki toplam 381'dir, çünkü bir sonuç birden fazla sayfayı sayabilir.
- 25–27 Aralık'ta çok sayıda iş birlikte yayına girdi. Ocak ölçümündeki bir artış tek bir işe bağlanamaz.
- Git taramasında tarihi eksik olabilecek yazı sayısı yaklaşık 50; bu sayı biçim değişikliklerini de içerebilir. 38, metninde tarihli güncelleme notu olanların sayısıdır.
