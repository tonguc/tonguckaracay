# SEO Kararları

Verilen kararlar ve gerekçeleri. En yeni en üstte. Bir karar değişirse eskisini silme; yeni satır ekle ve eskisine "yerini aldı: K-xx" yaz.

| ID | Tarih | Karar | Gerekçe | Karar veren |
|---|---|---|---|---|
| K-06 | 2026-12-12 | Telegram botunun Squad kapısında yayını yalnızca kanıt sorunları durdurur: kaynaksız/uydurma rakam, deneyim, kaynak (E1–E4), çelişki (V2), kesin sağlık/hukuk/vergi hükmü (G1), garanti vaadi (G2). Her biri yazıdan birebir cümle göstermek zorunda. Kalite notları (A1, B1, B2, V1, F1) raporda görünür, yayını engellemez. `/yayinla` bir kez denetler, engelleyen cümleleri koddan siler ve yayınlar | Bir taslak 1–12 Aralık arasında kilitli kaldı: denetçinin "sorun yok" dediği G2 bile engel sayılıyor, silinemeyen "kurum kaynağı yok" notu tekrar ediyor, her düzeltme turu yeni itiraz üretip metni uzatıyordu (TR 2.700, EN 4.200 kelime) | Tonguç (istek) — Claude (uygulama) |
| K-05 | 2026-11-27 | Her SEO/GEO analizinde GSC'ye ek olarak Ubersuggest verisi (hacim, zorluk, rank tracking, AI Search Visibility) kullanılacak | Tonguç'un ücretli Ubersuggest planı bağlı; hacim ve sıralama verisi GSC'de yok | Tonguç |
| K-04 | 2026-11-27 | "UI ve UX nedir" için yeni sayfa açılmayacak; mevcut /ui-ux-designer-nedir-nasil-calisirlar güçlendirilecek (R-02) | Ubersuggest'e göre mevcut yazı "ui ux nedir" (38→23), "ux nedir" (27→14), "ux design nedir" (31→3) sorgularında yükseliyor; yeni sayfa trafiği böler | Claude (veri) |
| K-03 | 2026-11-27 | Kopya URL varyantları (sonda "/", /en'siz EN slug vb.) için yeni redirect yazılmayacak; sadece izlenecek (R-17) | `trailingSlash: false`, `next.config.js` redirect'leri ve `middleware.ts` yanlış-locale 301'leri bunları zaten karşılıyor; GSC'deki gösterimler eski kayıt kalıntısı | Claude (repo incelemesi) |
| K-02 | 2026-11-27 | "Yapay zeka SEO hizmeti" niyeti için yeni sayfa açılmayacak; mevcut /hizmetler/geo-optimizasyonu yeniden hedeflenecek (R-04) | Aynı hizmet için ikinci sayfa çakışma yaratır; mevcut sayfa zaten var ama görünmüyor (poz. 116) | Claude (öneri) — Tonguç onayı bekliyor |
| K-01 | 2026-11-27 | SEO işlerinin tek kaydı repoda `docs/seo/` altında tutulacak; sohbet ve kod tarafı buradan okuyup buraya yazacak | Sohbet ile Claude Code oturumları birbirinin hafızasını görmüyor; her iki tarafın da kesin okuduğu yer repo | Tonguç |
