# SEO / GEO Yol Haritası — tonguckaracay.com

> **Bu dosya tek doğru kaynaktır.** Sohbet (claude.ai Project) ve kod tarafı (Claude Code) bu dosyayı okur ve günceller.
> Bir işe başlamadan önce oku; işi bitirince **Durum** ve **Tarih** sütununu güncelle, gerekirse `KARARLAR.md`'ye satır ekle.
> Kaynak analiz: [`2026-11-gsc-analiz.md`](./2026-11-gsc-analiz.md) (GSC + Ubersuggest, 2026-11-27)

**Durum değerleri:** `bekliyor` · `engelli (neden)` · `devam` · `hazır (PR #)` · `yayında (tarih)` · `ölçülüyor` · `kapandı` · `iptal (neden)`

**Kurallar**
- Her analizde **GSC + Ubersuggest** birlikte kullanılır (Ubersuggest MCP, proje: tonguckaracay.com). Hacim = Ubersuggest (TR locId 2792, US 2840); gerçek performans = GSC.
- Yeni yazı = TR + EN dosya çifti + iki yönlü `lib/slug-mappings.ts` kaydı (bkz. `CLAUDE.md`).
- Yeni sayfa açmadan önce aynı sorguyu alan mevcut bir sayfa var mı kontrol et (GSC sorgu × sayfa, R-00; Ubersuggest rank tracking hangi URL'nin sıralandığını da gösterir). Varsa yeni sayfa değil, mevcut sayfayı güçlendir.
- `main`'e push = production. Her değişiklik önce branch + Vercel preview.
- Yayına alınan her değişiklik için yayın tarihini yaz; ölçüm D+31 (title/meta) ve D+37 / D+65 (içerik) günlerinde yapılır.

## Açık işler

| ID | Öncelik | İş | URL | Kanıt | Bağımlı | Durum | Tarih |
|---|---|---|---|---|---|---|---|
| R-00 | P1 | GSC sorgu × sayfa verisi çek (OpenSEO GSC bağlantısı veya "Search Analytics for Sheets", Group By: Query + Page, son 6 ay, Web) | — | — | — | bekliyor | |
| R-01 | P1 | Search Console → Ayarlar → "Search generative AI" ayarı **Include** mı? Exclude ise AI Overviews/AI Mode'dan çıkarılırsın | GSC mülkü | — | — | bekliyor (Tonguç) | |
| R-05 | P1 | Title/meta: "how do i choose vps of physical ai for my business?" 81 gösterim, poz. 6, 0 tıklama | /en/ai-agent-vps-vs-own-server-comparison | GSC: sayfa 796 gösterim TO %0,38 | — | bekliyor | |
| R-08 | P1 | **Ubersuggest ayarlarını düzelt** (Tonguç onayıyla — hesabında değişiklik): (a) AI görünürlük prompt'ları "H1 etiketi hizmeti" gibi kimsenin aramadığı konular → gerçek hizmetlere göre yeniden yaz; (b) marka adı "Tonguckaracay" → "Tonguç Karaçay" + takma adlar; (c) rank tracking'e US lokasyonu + yeni kümeler (geo nedir, generative engine optimization, yapay zeka seo, seo danışmanlığı, ui ux design, how to get cited by chatgpt); (d) AI yanıtlarında çıkan rakipleri ekle (WTR Ajans, Agenzia, Magna Dijital) | Ubersuggest projesi | Mevcut AI görünürlük %6,67 = sadece marka adını içeren 1 prompt'tan; markasız 28 yanıtta 0 | onay | bekliyor | |
| R-09 | P2 | **Yeni:** AI görünürlük ölçüm araçları karşılaştırması — önce TR (rekabet yok), sonra EN | yeni TR + EN | GSC: ~20 gösterim, poz. 1–12 · Ubersuggest: "ai visibility tools" US 880/ay ama SD 57 (zor) · TR hacim raporlanmıyor | R-00 | bekliyor | |
| R-10 | P2 | **Yeni (EN):** "How to run an AI agent on a VPS" + mevcut yazıya "VPS vs cloud" bölümü | yeni /en/… + /en/ai-agent-vps-vs-own-server-comparison | GSC: ~150 gösterim · Ubersuggest: "vps for ai agents" US 10/ay (CPC $58) — hacim küçük, uzun kuyruk | R-00 | bekliyor | |
| R-11 | P2 | Başlığı "Generative Engine Optimization checklist" olarak netleştir — "geo-targeted" konum hedefleme sorgularını çekiyor | /en/geo-targeted-content-optimization-checklist | Ubersuggest: "geo checklist" US 40/ay SD 13 | — | bekliyor | |
| R-13 | P2 | 6 ayda **0 gösterim** alan 13 TR + 16 EN yazı: GSC → Sayfa dizine ekleme nedenleri; birleştir / güçlendir / bırak | liste: analiz §5 | Ubersuggest: backlink nedir 880/ay, inbound nedir 480/ay, serp nedir 210/ay — ilk 100'de değiliz | R-29 | devam: analiz tamam (2026-12-dizin-analizi.md), B ve C grupları bekliyor | 2026-12-26 |
| R-28 | P1 | A grubu 8 adres için Search Console'da "Dizine eklenmesini iste" (Tonguç): /ai-egitimi, 4 EN hizmet sayfası, /en/blog, iki GEO nedir yazısı; 2 hafta sonra URL denetimini tekrarla | liste: 2026-12-dizin-analizi.md §A | URL denetimi 2026-12-26: 119/168 dizinde | R-03 | bekliyor (Tonguç) | |
| R-14 | P2 | **Yeni (EN):** "Uizard alternatives" + AI UI generator vs manuel tasarım | yeni /en/… | Ubersuggest: US 30/ay SD 14 · GSC: poz. 1–11 uzun kuyruk | R-00 | bekliyor | |
| R-15 | P2 | Diğer hizmet sayfaları: ui-ux-tasarim (poz. 70), online-reklamcilik (36), yapay-zeka-cozumleri (34), sosyal-medya-yonetimi (20) | /hizmetler/* + /en/services/* | GSC | — | bekliyor | |
| R-16 | P2 | AI tarafı için birinci el veri: GSC generative AI gösterim raporu + Bing Webmaster AI Performance — başlangıç değerlerini kaydet | GSC / Bing WMT | — | — | bekliyor | |
| R-17 | P3 | Anahtar kelime analizi nasıl yapılır rehberi | yeni TR | Ubersuggest: 10/ay — düşük | R-00 | bekliyor | |
| R-18 | P3 | Küçük bölümler: Perplexity checklist, managed vs self-host agent memory, VPC vs on-premise | ilgili EN yazılar | GSC uzun kuyruk | — | bekliyor | |
| R-19 | P3 | Eski URL varyantlarının GSC'den düşmesini izle (kodda zaten 301 var) | analiz §7 | — | — | bekliyor | |
| R-20 | P3 | Hatay SEO yerel sayfası — **önerim: açma** | — | Ubersuggest: "hatay seo" 10/ay · GSC 38 gösterim · doorway riski | Tonguç kararı | karar bekliyor | |
| R-21 | izle | "ui designer nedir" 4 → 76'ya düştü (Ubersuggest, 29.10 → 26.11); R-02 sonrası tekrar bak | /ui-ux-designer-nedir-nasil-calisirlar | Ubersuggest | R-02 | bekliyor | |

## Tamamlananlar

| ID | İş | Yayın tarihi | Ölçüm tarihleri | Sonuç |
|---|---|---|---|---|
| R-33 | AI agent: TR "AI agent nedir" niyetine göre baştan yazıldı, EN başlık + giriş "AI agents for marketing" niyetine çekildi; 3 yazıdan bağlantı (/ai-agent-nedir-dijital-pazarlamada-nasil-kullanilir, /en/what-is-ai-agent-digital-marketing-guide; bkz. K-14) | 2026-12-26 (PR #52) | 2027-01-09: TR URL denetimi (baz: "Discovered - currently not indexed", hiç taranmamış; EN dizinde); 2027-01-26 (D+31): "ai agent nedir" (720/ay), "yapay zeka ajanı nedir" (320/ay), "ai agents for marketing" US (480/ay); baz 0 gösterim | etki ölçülecek |
| R-32 | Prompt mühendisliği: TR "nedir / ne iş yapar" niyetine göre sıfırdan yazıldı, EN başlık + giriş "side hustle" niyetine çekildi; 4 yazıdan bağlantı (/prompt-muhendisligi-ile-para-kazanma, /en/ai-prompt-engineering-ways-to-make-money; bkz. K-13) | 2026-12-26 (PR #51) | 2027-01-09: TR URL denetimi (baz: "Crawled - currently not indexed"; EN dizinde); 2027-01-26 (D+31): "prompt mühendisliği" (1.600/ay), "ai prompt engineering side hustle" US (390/ay); baz 0 gösterim | etki ölçülecek |
| R-31 | Backlink yazısı TR + EN sıfırdan yazıldı; 7 yazıdan bağlantı; sosyal medya yazılarında dayanaksız madde değiştirildi (/kaliteli-backlink-nedir-nasil-alinir, /en/what-are-quality-backlinks-how-to-get-them; bkz. K-12) | 2026-12-26 (PR #50) | 2027-01-09: URL denetimi, dizine girdi mi (baz: dizinde değil); 2027-01-26 (D+31): "backlink nedir" (880/ay), "what are backlinks" US (2.900/ay); baz 0 gösterim | etki ölçülecek |
| R-30 | "SEO nedir" yazısı TR + EN sıfırdan yazıldı; her dilde 4 yazıdan bağlantı; 6 eski yazıda yanlış cümle düzeltildi (/seo-nedir-nasil-yapilir, /en/what-is-seo-how-does-it-work; bkz. K-11) | 2026-12-26 (PR #49) | 2027-01-09: URL denetimi, dizine girdi mi (baz: ikisi de "Crawled - currently not indexed"); 2027-01-26 (D+31): "seo nedir" (5.400/ay), "what is seo" US (22.200/ay); baz 0 gösterim | etki ölçülecek |
| R-29 | "İlgili yazılar" konu yakınlığına göre seçiliyor, yazı başına alt/üst öneri sınırı var (`lib/related-posts.ts`, test: `scripts/related-posts.test.mjs`); her yazı en az 3 yazıdan bağlantı alıyor | 2026-12-26 (PR #48) | 2027-01-26 (D+31): 168 adresi yeniden denetle (baz: 119 dizinde, 49 değil; 2026-12-dizin-analizi.md) | etki ölçülecek |
| R-03 + R-12 | GEO nedir yazıları TR + EN baştan yazıldı, kavram ve GEO–SEO farkına odaklandı; TR GEO çakışması çözüldü; her dilde 4 yazıdan bağlantı (/geo-nedir-nasil-yapilir, /en/what-is-geo-generative-engine-optimization; bkz. K-10) | 2026-12-26 (PR #47) | 2027-01-09: URL denetimi, dizine girdi mi (baz: ikisi de "Crawled - currently not indexed"); 2027-01-26 (D+31): "geo nedir" (1.000/ay), "geo vs seo" US (2.900/ay); baz 0 gösterim | etki ölçülecek |
| R-04 | SEO danışmanlığı hizmet sayfası TR + EN baştan yazıldı, hizmet arayanlara hedeflendi; doğrulanamayan rakam ve marka iddiaları çıkarıldı (/hizmetler/seo-danismanligi, /en/services/seo-consulting; bkz. K-09) | 2026-12-26 (PR #46) | 2027-01-26 (D+31): "seo danışmanlığı" (1.300/ay), "seo danışmanı" (1.300/ay), "seo uzmanı" (1.900/ay): baz ilk 100 dışında; GSC baz (22.09–22.12): "hatay seo danışmanı" 8 gösterim, poz. 38; EN sayfada "seo consult…" sorgusu 0 gösterim | etki ölçülecek |
| R-07 | GEO hizmet sayfası TR + EN baştan yazıldı, hizmet aramasına hedeflendi (/hizmetler/geo-optimizasyonu, /en/services/geo-optimization; bkz. K-08) | 2026-12-26 (PR #45) | 2027-01-26 (D+31): "geo danışmanlığı" (baz: 18 gösterim, poz. 21,4, 0 tık); "yapay zeka seo hizmeti/hizmetleri" + "yapay zeka için seo hizmeti" (baz: 128 gösterim, hepsi rehberde) hangi sayfaya düşüyor; rehberde "yapay zeka seo" korunuyor mu (398, poz. 39, 8 tık) | etki ölçülecek |
| R-06 | ChatGPT citation yazısı (EN) ve TR eşi baştan yazıldı; "mention vs citation" ve ölçüm bölümü eklendi (/en/how-to-get-cited-in-chatgpt, /chatgpt-geo-nasil-yapilir) | 2026-12-26 (PR #44) | 2027-01-26 (D+31): "how to get cited by chatgpt" (baz: 290 gösterim, poz. 16,9), "what factors increase likelihood…" (97, poz. 8,6), "geo nasıl yapılır" (61, poz. 44,1); hepsi 0 tık | etki ölçülecek |
| R-27 | Kaynak tarihleri düzeltildi: ecd2f15 (2026-01-11) dört yazıda bütün "2025"leri "2026" yapmıştı. Rakamlar kaynağından doğrulandı, doğrulanamayanlar çıkarıldı; `date` değişmedi, gözden geçirme tarihi metinde | 2026-12-26 (PR #44) | — | tamamlandı |
| R-02 | UI/UX yazısı (TR) "UI/UX nedir" niyetine göre yeniden yazıldı: kısa cevap, fark tablosu, süreç, nasıl olunur, SSS, yeni title/description; maaş bölümü yok (doğrulanmış kaynak yok); EN eşinde bir cümle düzeltildi (/ui-ux-designer-nedir-nasil-calisirlar) | 2026-12-26 (PR #42) | 2027-01-26 (D+31): "ui ux nedir" (baz: 47 gösterim, poz. 44), "ux nedir" (33, poz. 41,5), "ux design nedir" (44, poz. 53,1); "ui ux design" gösterimi bot şüpheli, tek başına ölçüt değil | canlıda doğrulandı; etki ölçülecek |
| R-22 | Title'lar ≤60 karakter: marka eki yalnızca sığarsa eklenir (`lib/seo-title.ts`); uzun başlıklarda isteğe bağlı `seoTitle` (H1 değişmez) (blog, AI projeleri, projeler, 7 statik sayfa) | 2026-12-25 (PR #40) | 2027-01-25 (D+31) | canlıda doğrulandı; etki ölçülecek |
| R-23 | 6 yazının başlığından yıl çıkarıldı (2 TR + 4 EN) | 2026-12-25 (PR #40) | 2027-01-25 (D+31) | canlıda doğrulandı; etki ölçülecek |
| R-24 | Blog: "İşletmeler" filtresi `noindex, follow`; 2+ sayfalarda title/description'a sayfa numarası; AI Lab title'ı açıklayıcı (/blog?…, /en/blog?…) | 2026-12-25 (PR #40) | 2027-01-25 (D+31) | canlıda doğrulandı; etki ölçülecek |
| R-25 | `/squad` ve Finance OS demosu `noindex`; `/squad` artık ana sayfaya canonical vermiyor (/squad, /en/squad, /demos/finance-os/index.html) | 2026-12-25 (PR #40) | 2027-01-25: GSC'de dizinden çıktı mı | canlıda doğrulandı; etki ölçülecek |
| R-26 | Ürün listesi: açıklayıcı title/description + kısa giriş; ürün listesi ve Finance OS sayfaları sitemap'te (/urunler, /en/products, …/finance-os) | 2026-12-25 (PR #40) | 2027-01-25: GSC'de dizine girdi mi | canlıda doğrulandı; etki ölçülecek |
