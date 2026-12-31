# ChatGPT kaynak deneyi (EN): plan (2026-12-31)

İş: R-59. Durum: **tamamlandı.** 30/30 cevap, 9/10 Google sonucu (Q09 alınamadı). Sonuç: [2026-12-chatgpt-kaynak-deneyi-sonuc.md](./2026-12-chatgpt-kaynak-deneyi-sonuc.md).
Kayıtlar: [`deney-chatgpt-kaynak/`](./deney-chatgpt-kaynak/) · Hesap: `scripts/chatgpt-citation-experiment.mjs`

## Neden

`/en/how-to-get-cited-in-chatgpt` başkalarının araştırmalarını özetliyor, kendi verisi yok. "how to get cited by chatgpt" sorgusunda 2-29 Aralık'ta 285 gösterim, 0 tıklama, ortalama sıra 19,8 (Search Console). Deney yazıya başka yerde olmayan bir veri ekler. Sıralamayı yükselteceği kanıtlı değildir.

## Araştırma sorusu

**ChatGPT, Google'ın ilk 10 sonucunda olan siteleri mi kaynak gösteriyor ve aynı soruda hep aynı siteleri mi seçiyor?**

Türkçe yazıdaki 27 Aralık testinin çevirisi değildir. O test Türkçe sorularda kimin kaynak gösterildiğine baktı; bu deney İngilizce sorularda Google ile karşılaştırma ve tekrar ölçer. İki testin sayıları birbiriyle karşılaştırılmaz (soru, dil ve ülke farklı).

## Sorular

10 soru, beş tür, hiçbirinde marka adımız yok. Her biri 31 Aralık'ta Ubersuggest'ten alınan ABD Google önerilerinden birine dayanır; soru cümlesi bizimdir (Q03 ve Q08 öneriyle aynı).

| Kod | Tür | Soru |
|---|---|---|
| Q01 | nasıl yapılır | How do I get my business cited by ChatGPT? |
| Q02 | nasıl yapılır | How do I do generative engine optimization for a Shopify store? |
| Q03 | tanım | What does generative engine optimization mean? |
| Q04 | tanım | What is the difference between generative engine optimization and traditional SEO? |
| Q05 | fiyat | How much does an SEO consultant cost? |
| Q06 | fiyat | How much does generative engine optimization cost? |
| Q07 | araç | What are the best AI visibility tools for small businesses? |
| Q08 | araç | How do different AI visibility tools compare on pricing? |
| Q09 | uzman | Who are the best generative engine optimization experts? |
| Q10 | uzman | Which SEO consultant would you recommend for a law firm? |

## Denemeden önce yazılan beklentiler

Sonuç ne çıkarsa çıksın üçü de yazıda söylenir.

1. Fiyat ve uzman sorularında siteler, araç sorularına göre daha çok değişir.
2. Tanım sorularında kaynak göstermeyen cevap, diğer türlerden daha sık çıkar.
3. Kaynak gösterilen sitelerin yarısından azı Google'ın ilk 10'unda bulunur.

İlk ikisi Türkçe testte gördüklerimize dayanır, üçüncüsü tahmindir.

## Yöntem

- **Araç:** OpenRush `check_ai_answers`, motor yalnızca `chatgpt`, konum United States, dil English. Google için `inspect_serp`, aynı soru metni, aynı konum ve dil.
- **Tekrar:** her soru 3 kez, toplam 30 deneme. Bir tur = 10 sorunun hepsi (5'erlik iki çağrı); tur bitmeden sonraki başlamaz.
- **Zaman:** üç tur ve Google sonuçları aynı gün alınır; her satıra UTC saat yazılır.
- **Hata:** teknik hata aynı ayarla en çok 2 kez yeniden denenir; son durum bir kez sayılır, denemeler `note` alanına yazılır. Cevap vermeyi reddetme bir sonuçtur, yeniden denenmez.
- **Soru değiştirme yok:** ilk denemeden sonra soru, tür ya da tanım değişmez.
- **Bizim site:** `domain` tonguckaracay.com; ad olarak "Tonguç Karaçay" ve "Tonguc Karacay" aranır, eşleşmeler cevap metninde gözle doğrulanır.

### Kayıt

| Dosya | Bir satır | Not |
|---|---|---|
| `questions.csv` | bir soru | sabit |
| `runs.csv` | bir deneme (30 satır) | `status`: completed / refused / technical_error · `search_shown`: yes / no / unknown · `source_count`: kaydedilen adres sayısı |
| `sources.csv` | bir kaynak adresi | cevaptaki **bütün** adresler, araç nasıl verdiyse öyle. İlk 5'te kesilmez |
| `google.csv` | bir organik sonuç | yalnızca 1-10. sıra; reklam, video ve yapay zeka özeti yazılmaz |

`page_type`: official (konunun resmi kaynağı: OpenAI, Google) · vendor (araç ya da yazılım satan) · agency (ajans, danışman) · publisher (haber, dergi, blog) · research (akademik yayın) · community (Reddit, Quora, YouTube) · directory (liste, dizin, pazar yeri) · other. İki türe uyan sayfada **siteyi işleten kurumun işi** belirler; aynı adres her yerde aynı türü alır.

### Hesap

- **Üç denemede de çıkan site payı** = üç cevabın hepsinde kaynak olan site ÷ üç cevapta çıkan benzersiz site. Üç deneme de cevaplanmadıysa ya da hiç kaynak yoksa hesaplanmaz.
- **Google ile ortak site payı** = kaynak gösterilen benzersiz sitelerden Google'ın ilk 10'unda olanlar ÷ hepsi. Aynı sayfa sayısı ayrıca verilir.
- **Bizim sonucumuz** = kaynak gösterildiğimiz ve adımızın geçtiği deneme ÷ cevaplanan + reddedilen denemeler. Teknik hatalar paydaya girmez.
- Genel rakam soru ortalamasıdır; çok kaynak veren tek soru sonucu belirlemesin diye.
- Site = adresteki alan adı, baştaki `www.` atılır; diğer alt alan adları ayrı sayılır. Adresten takip parametreleri ve `#` parçası silinir.

```bash
node scripts/chatgpt-citation-experiment.mjs
```

Betik eksik ya da çelişkili kayıtta tablo üretmez. Türkçe testte kalan iki eksiği özellikle arar: kesilmiş adres listesi ve boş saat.

## Maliyet

| Adım | Çağrı | OpenRush kredisi |
|---|---|---|
| ChatGPT: 3 tur × 2 çağrı | 6 | 150 |
| Google: 10 soru | 10 | 30 |
| Tam cevapların dışa aktarımı (gerekirse, cevap kümesi başına 1) | en çok 6 | 6 |
| **Toplam** | | **en çok 186** (yeniden deneme hariç) |

Fiyatlar 31 Aralık'ta aracın kendi listesinden okundu (25 / 3 / 1). Kredi 27 Aralık'ta bitmişti; **31 Aralık 11:16 UTC'de ilk çağrı "yetersiz kredi" (402) ile reddedildi, hiç cevap alınmadı.** Bu, deneme sayılmaz. Kredi aynı gün yüklendi ve denemeler başladı. Yeniden deneme çağrı başına 25 kredi ekler. Bakiye yetmezse yarım veriyle yazı yazılmaz: eksik turlar kredi gelince, üç tur birden baştan alınır.

## Uygulama notları (31 Aralık)

- **Önbellek:** ikinci turda Q01-Q05 çağrısı birinci turun cevaplarını aynen verdi (`cache_hit: true`, saatler aynı). Yeni deneme sayılmadı; beş soru üçüncü turdan sonra (11:31 UTC) yeni bir sırayla yeniden soruldu ve yeni cevap geldi; `run` = 2 olarak yazıldı. Aynı sorular kısa süre sonra aynı sırayla gönderilince araç yeni soru sormuyor.
- **Soru sırası:** bu yüzden üçüncü turda iki çağrının içindeki soru sırası ters çevrildi. Soru metinleri ve ayarlar değişmedi, cevaplar yeni geldi (`cache_hit: false`).
- **Teknik hata:** Q08 birinci turda cevaplanmadı. Tonguç'un onayıyla 11:31 UTC'de bir kez tekrarlandı ve cevaplandı.
- **Tur sırası bozuldu:** altı eksik deneme üçüncü turdan sonra alındı. `run` numarası bu altısında zaman sırasını göstermez.
- **Konum:** bazı cevaplar Washington DC ve Kuzey Virginia'ya, biri de Kansas City'ye göre yazılmış. Konum "United States" seçildi, ama özellikle Q10 bu bölgeye ait siteler verdi.
- **Google sonuçları:** `inspect_serp` sayfa değil yalnızca site adresi veriyor; "aynı sayfa" karşılaştırması yapılamaz. Adresi boş gelen sonuçlar (video ve forum gibi görünenler) yazılmadı; Q01 ve Q04'te araç 10. sırayı da vermedi. Soru başına 8-9 sonuç var. Q02 ilk denemede, Q09 üç denemede de aracın sunucu hatasıyla (40101) dönmedi; hatalı çağrılar kredi yazmadı. Q02 tekrarda alındı; Q09 `google.csv` içinde `technical_error` ve ortalamaya girmiyor.
- **Arama:** araç arama sorgusu göstermediyse `search_shown` = unknown yazıldı; bu, arama yapılmadığını kanıtlamaz.
- **Sayfa türü:** Shopify, HubSpot ve Semrush'ın bütün sayfaları (yardım ve dizin sayfaları dahil) vendor; Backlinko (Semrush'ın) vendor, heycarson agency, Bing Webmaster official sayıldı. Türler sitelerin ana sayfasına bakılarak verildi.
- **Adres parametreleri:** `rc`, `trk`, `y`, `authuser` gibi ekler tanım gereği silinmez, bu yüzden aynı sayfa iki adres sayılabilir. Site düzeyindeki paylar etkilenmez.

## Neyi söyleyebiliriz, neyi söyleyemeyiz

- Söylenebilir: "31 Aralık'ta (ya da deneme günü) sorduğumuz 10 İngilizce soruda, 30 denemenin N'inde..."
- Söylenemez: "ChatGPT genelde böyle seçer", yüzde farklarının anlamlı olduğu, bir özelliğin kaynak gösterilmeye **neden olduğu**. Örneklem küçük, sorular tek sektörden ve bizim seçimimiz.
- Araç, ChatGPT uygulamasındaki kişisel hesapla aynı sonucu vermeyebilir; yazıda aracın adı geçer.
- Biz 30 denemede hiç çıkmazsak bu da yazılır.

## Yazıya nasıl girer

1. **26 Ocak 2027'ye kadar yazıya dokunulmaz** (R-06 ölçümü).
2. Ölçümden sonra "How does ChatGPT find and choose sources?" bölümünün altına yeni bölüm: tek cümlelik sonuç, 10 satırlık tablo, üç beklentinin sonucu, yöntem ve sınırlar.
3. CSV'ler `public/veri/` altına, kayıtları `lib/veri.ts` dosyasına eklenir.
4. Bağımsız doğruluk denetimi ve puanlama yapılır; dört puan da 90 olmadan yayınlanmaz.
5. Yayından sonra veri, konu hakkında yazan sitelere kaynak olarak önerilebilir. Mesajları Tonguç onaylar.

Yazının deneyden sonraki etkisi yeni bir ölçüm penceresiyle izlenir; 26 Ocak ölçümüyle karıştırılmaz.
