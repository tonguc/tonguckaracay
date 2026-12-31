# ChatGPT kaynak deneyi (EN): sonuç (2026-12-31)

İş: R-59. Plan ve tanımlar: [2026-12-chatgpt-kaynak-deneyi.md](./2026-12-chatgpt-kaynak-deneyi.md) · Kayıtlar: [`deney-chatgpt-kaynak/`](./deney-chatgpt-kaynak/)
Tabloyu yeniden üretmek için: `node scripts/chatgpt-citation-experiment.mjs`

## Kısa cevap

31 Aralık 2026'da 10 İngilizce soruyu ChatGPT'ye üçer kez sorduk (30 cevap, OpenRush, konum ABD). **ChatGPT'nin kaynak gösterdiği siteler, aynı soru cümlesinin Google ilk 10'undaki sitelerle neredeyse hiç örtüşmedi: soru ortalaması %6 (7 soru).** Aynı soru tekrarlanınca liste değişti: üç cevapta çıkan sitelerin ortalama %27'si üç cevabın hepsinde vardı (8 soru; soruya göre %10 ile %67 arası). Bizim sitemiz 30 cevabın hiçbirinde ne kaynak gösterildi ne de adı geçti.

Bu küçük bir gözlemdir; ChatGPT'nin genel davranışını kanıtlamaz.

## Tablo

| Soru | Tür | Kaynak sayısı (1., 2., 3. deneme) | Benzersiz site | Üçünde de çıkan | Google ilk 10'da da olan |
|---|---|---|---|---|---|
| Q01 ChatGPT'de kaynak gösterilmek | nasıl yapılır | 2, 2, 4 | 6 | 1 (%17) | 0 |
| Q02 Shopify için GEO | nasıl yapılır | 11, 14, 4 | 9 | 2 (%22) | 1 (%11) |
| Q03 GEO ne demek | tanım | 0, 0, 0 | 0 | yok | yok |
| Q04 GEO ve SEO farkı | tanım | 0, 0, 0 | 0 | yok | yok |
| Q05 SEO danışmanı ücreti | fiyat | 3, 2, 3 | 3 | 2 (%67) | 0 |
| Q06 GEO ücreti | fiyat | 3, 3, 3 | 7 | 1 (%14) | 1 (%14) |
| Q07 küçük işletme için araçlar | araç | 9, 12, 11 | 18 | 5 (%28) | 3 (%17) |
| Q08 araç fiyatları | araç | 10, 10, 8 | 16 | 3 (%19) | 0 |
| Q09 en iyi GEO uzmanları | uzman | 11, 11, 12 | 16 | 6 (%38) | ölçülemedi |
| Q10 hukuk bürosu için SEO danışmanı | uzman | 4, 9, 9 | 10 | 1 (%10) | 0 |

Google'da da çıkan siteler: shopify.com (Q02), webfx.com (Q06), zapier.com, tryprofound.com ve searcheye.io (Q07). Yedi sorunun site sayıları toplanınca 69'da 5 (birden çok soruda çıkan site her soruda ayrı sayılır; ayrı site sayısı 60).

## Önceden yazdığımız üç beklenti

| Beklenti | Sonuç |
|---|---|
| Fiyat ve uzman sorularında siteler, araç sorularına göre daha çok değişir | **Doğrulanmadı.** Üçünde de çıkan site payı fiyatta %40 (%67 ve %14), uzmanda %24 (%38 ve %10), araçta %23 (%28 ve %19). Fiyat ve uzman türlerinde iki soru arasındaki fark (52 ve 28 puan), türler arasındaki en büyük farktan (17 puan) büyük; tür başına iki soruyla türler karşılaştırılamaz |
| Tanım sorularında kaynaksız cevap daha sıktır | **Doğrulandı.** Tanımda 6 cevabın 6'sı kaynaksız; diğer türlerde 24 cevabın 24'ü kaynaklı. Tanım cevaplarında araç arama sorgusu göstermedi; kaynak vermemesinin nedeninin arama yapmaması olup olmadığı bilinmiyor |
| Kaynak sitelerin yarısından azı Google ilk 10'dadır | **Doğrulandı.** Ortalama %6; hiçbir soruda %17'yi geçmedi |

"Doğrulandı" yalnızca bu 30 cevap içindir. İstatistik testi yapılmadı.

## Kimler kaynak gösterildi

170 kaynak gösterimi (bir cevaptaki her adres bir kez): araç ve yazılım satan 75, ajans ve danışman 61, resmi kaynak (OpenAI, Google, Bing) 17, yayın 9, dizin 6, araştırma 1, topluluk 1.

Üç cevabın üçünde de çıkanlar: developers.openai.com (Q01) · shopify.com, help.shopify.com (Q02) · backlinko.com, goodfirms.co (Q05) · webfx.com (Q06) · otterly.ai, peec.ai, hubspot.com, semrush.com, ahrefs.com (Q07) · tryprofound.com, otterly.ai, peec.ai (Q08) · growth-memo.com, ipullrank.com, aleydasolis.com, kalicube.com, zyppy.com, firstpagesage.com (Q09) · blusharkdigital.com (Q10).

## Sınırlar

- **Google karşılaştırması soru cümlesiyle yapıldı.** ChatGPT kendi arama sorgularını yazıyor (örneğin Q05'te "SEO consultant pricing 2026 hourly monthly retainer project cost United States"). O sorguların Google sonuçları alınmadı; düşük örtüşmenin bir bölümü bundan olabilir.
- **"Kaynak" iki şeyi birlikte sayar:** bilgi alınan sayfa ve önerilen aracın ya da kişinin ana sayfasına verilen bağlantı. Q07-Q10'da ikincisi çoktur.
- **"İlk 10" tam 10 değil:** soru başına 8-9 sonuç var. Araç bazı sonuçların adresini boş verdi, Q01 ve Q04'te ise 10. sırayı hiç vermedi.
- **Google sonuçları eksik:** Q09 üç kez araç hatası verdi, ölçülemedi. Adresi boş gelen sonuçlar (video ve forum gibi görünenler) yazılmadı. Q01'de kaynak gösterilen YouTube, Google'daki adressiz videonun sitesi olsaydı ortalama %6 yerine %8 olurdu.
- **Aynı sayfa ölçülemedi:** araç Google sonuçlarında yalnızca site adresi veriyor.
- **Denemeler birbirine yakın:** hepsi 11:23-11:31 UTC arasında; günler arası değişimi göstermez. Altı cevap üçüncü turdan sonra alındı ve soru sırası turlar arasında değişti.
- **Konum:** bazı cevaplar Washington DC, Kuzey Virginia ya da Kansas City'yi örnek aldı. Q10'un 2. ve 3. denemesinde ChatGPT "Northern Virginia Washington DC" diye aradı; Google sorgusu ABD geneliydi. Bu fark Q10'un hem Google örtüşmesini hem denemeler arası kararlılığını düşürmüş olabilir.
- **Model sürümü kayıtlı değil:** araç ChatGPT'nin hangi modelle cevap verdiğini söylemiyor.
- 10 soru tek sektörden ve bizim seçimimiz. Araç, kişisel ChatGPT hesabıyla aynı sonucu vermeyebilir.
- Alt alan adları ayrı site sayılır. Birleştirilince sonuç değişmiyor (kararlılık %27, örtüşme %7).

## Bizim için anlamı

- **Gözlem:** bu sorularda, soru cümlesinin Google ilk 10'unda olmak kaynak gösterilmek için ne gerekliydi ne yeterliydi. ChatGPT'nin kendi arama sorgularındaki sıralamanın etkisi ölçülmedi.
- **Çıkarım (kanıtlanmadı, tek soru):** Q09'un üç cevabı da "en iyi uzmanlar" listelerine kaynak verdi (Ahrefs, Profound, First Page Sage, Sona, Kalicube). Bu listelerde yer almak denenebilir; kendi sayfamızı değiştirmekten daha etkili olduğu ölçülmedi. Listeleri yayınlayanlar bu alanda araç ya da hizmet satıyor.
- Tanım sorularında kaynak gösterilmedi; "what is GEO" türü bir yazıdan ChatGPT kaynağı beklemek için bu veride dayanak yok.

## Denetim

Bağımsız denetçi (seo-vera, 31 Aralık) bütün sayıları kayıtlardan elle yeniden hesapladı ve kayıtları ham çıktıyla karşılaştırdı; sayılar tuttu. İstediği düzeltmeler (iki sitenin türü, fazla güçlü cümleler, eksik sınırlar) işlendi. Denetleyemedikleri: kredi harcaması, araç hataları ve önbellek çağrısı, sitelerin çoğunun türü.

## Yazıya geçiş

26 Ocak 2027 ölçümünden (R-06) önce yazı değişmez. Sonra planın "Yazıya nasıl girer" bölümü uygulanır; dört puan da 90 olmadan yayınlanmaz.

## Maliyet

Liste fiyatıyla 234 OpenRush kredisi: 8 ChatGPT çağrısı 200, 7 tam liste 7, 9 Google sorgusu 27. Plandaki 186'yı aşmasının nedeni önbellekten gelen bir çağrı ile bir teknik hatanın tekrarı (50) ve bir ek tam liste; Q09'un alınamaması 3 kredi düşürdü. İş sonunda bakiye 772.
