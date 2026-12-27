---
title: "Yapay Zeka SEO Nedir, Nasıl Yapılır? Uygulama Rehberi"
slug: "yapay-zeka-seo-uygulama-rehberi"
description: "Yapay zeka SEO nedir, klasik SEO'dan farkı ne, nasıl yapılır? 6 adım, hazır promptlar, ölçüm yolu ve Google'ın gerekli görmediği işler tek rehberde."
lead: "Yapay zeka SEO (AI SEO), sayfalarınızı hem Google sonuçlarında hem de ChatGPT, Gemini ve Google'ın yapay zeka yanıtlarında bulunur ve kaynak gösterilir hale getirme işidir. Önce sayfa taranabilir ve dizine açık olmalı. Sonra tek bir soruyu net cevaplayın, başka sitede olmayan bir bilgi ekleyin ve sonucu her ay ölçün."
date: "2026-10-01T18:23:23Z"
updatedDate: "2026-12-27"
category: "SEO"
readTime: "10 dk"
featured: false
image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&auto=format&fit=crop&q=80"
translationSlug: "ai-seo-strategy-implementation-guide"
tags: ["Yapay Zeka", "SEO", "ChatGPT", "GEO", "İçerik Optimizasyonu"]
faq:
  - question: "Yapay zeka SEO ile GEO aynı şey mi?"
    answer: "Büyük ölçüde örtüşürler. GEO (Generative Engine Optimization, üretken motor optimizasyonu) yalnızca yapay zeka yanıtlarında görünmeye odaklanır; yapay zeka SEO ise klasik arama sonuçlarını ve SEO işlerinde yapay zeka kullanmayı da kapsar. Ayrıntısı [GEO nedir ve nasıl yapılır](/geo-nedir-nasil-yapilir) yazısında."
  - question: "Google yapay zeka ile yazılan içeriği cezalandırır mı?"
    answer: "Yalnızca yapay zeka ile yazıldığı için cezalandırmaz. Google, okura değer katmadan çok sayıda sayfa üretmeyi spam sayar. Yapay zeka çıktısını taslak olarak kullanın, bilgileri elle doğrulayın ve kendi deneyiminizi ekleyin."
  - question: "llms.txt dosyası eklemek gerekli mi?"
    answer: "Google Arama için gerekli değil; Google bu dosyayı kullanmadığını açıkça yazıyor. Dosyanın Google'daki görünürlüğe zararı da yararı da yok. Bu dosyayı okuyan başka bir hizmet için eklemek isterseniz ekleyebilirsiniz."
  - question: "Yapay zeka SEO ücretsiz yapılabilir mi?"
    answer: "Evet, küçük bir site için başlangıç ücretsizdir. Google Search Console, PageSpeed Insights ve bir yapay zeka asistanının ücretsiz sürümü ilk düzeltmeler için yeterlidir. Arama hacmi ve rakip verisi gerektiğinde ücretli bir anahtar kelime aracı eklersiniz."
---
Google'ın kendi görüşü de bu yönde. [Üretken yapay zeka özellikleri rehberi](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), yapay zeka araması için yapılan çalışmanın hâlâ SEO olduğunu söyler. Yani yeni bir meslek değil, [bildiğimiz SEO'nun](/seo-nedir-nasil-yapilir) yeni bir yüzü. Yakın anlamda GEO (Generative Engine Optimization) ve AEO (Answer Engine Optimization) adlarını da görürsünüz; bu ikisi yalnızca yapay zeka ve hazır yanıtlardaki görünürlüğe odaklanır. Yapay zeka SEO'nun ikinci anlamı da SEO işlerinde yapay zekadan yararlanmaktır; aşağıda ikisi de var.

![Yapay zeka SEO'nun dört aşaması: sayfa taranır, dizine girer, soruyla eşleşir, yanıtta kaynak gösterilir](/yazi/yapay-zeka-seo-asamalari.webp)

## Yapay zeka SEO ile klasik SEO arasındaki fark nedir?

Temel aynıdır, hedef genişler. Klasik SEO bir sonuç listesinde tıklanmayı, yapay zeka SEO ise hazır bir yanıtın içinde kaynak gösterilmeyi de hedefler.

| | Klasik SEO | Yapay zeka SEO |
|---|---|---|
| Nerede görünürsünüz? | Google sonuç listesi | Sonuç listesi + AI Overviews, AI Mode, ChatGPT, Gemini |
| Kullanıcı ne görür? | Başlık ve kısa açıklama | Hazır yanıt ve kaynak bağlantıları |
| Sorgu | Kısa kelimeler | Uzun, koşullu sorular |
| Öne çıkan iş | Başlık, bağlantı, teknik sağlık | Bunlara ek olarak net cevap, kaynak ve özgün bilgi |
| Ölçü | Sıra, tıklama | Bunlara ek olarak kaynak gösterilme ve marka bahsi |

AI Overviews, Google sonuçlarının üstünde çıkan yapay zeka özetidir. AI Mode ise Google'ın sohbet biçimindeki aramasıdır. Google'ın rehberine göre ikisi de [bir soruyu arka planda birkaç alt soruya bölebilir](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (query fan-out). Bu yüzden konunun doğal alt sorularını da cevaplayan sayfa, tek kelimeye odaklanan sayfadan daha çok kapı açar.

## Yapay zeka SEO nasıl yapılır? 6 adım

Sırasıyla erişimi kontrol edin, sayfaya tek soru verin, cevabı başa yazın, özgün bilgi ekleyin, rakamları kaynağa bağlayın ve yazılarınızı birbirine bağlayın.

### 1. Sayfanın görünmeye uygun olduğunu kontrol edin

Google'ın yapay zeka yanıtlarında yer almak için sayfanın dizine eklenmiş ve arama sonucunda kısa açıklamayla gösterilebilir olması gerekir. Site ayrıca Search Console'daki ["Search generative AI" ayarıyla](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) hariç tutulmamış olmalıdır. Google yapay zekaya özel bir dosya veya işaretleme istemez; koşulları sağlamak da görünmeyi garanti etmez.

- **Google için:** Search Console'da URL denetimi yapın. Sayfada "noindex" (dizine ekleme) ve "nosnippet" (açıklama gösterme) etiketi olmadığına bakın.
- **ChatGPT için:** Arama botlarına izin verdiğiniz robots.txt dosyasında (siteadi.com/robots.txt) [OAI-SearchBot](https://developers.openai.com/api/docs/bots) engelli olmasın. Bu bot kapalıysa siteniz ChatGPT arama yanıtlarında gösterilmez, en fazla gezinme bağlantısı olarak çıkar.

### 2. Bir sayfaya bir soru verin

Search Console'da en çok gösterim alan sorguyu bulun ve sayfanın başlığını o soruya göre yazın. Aynı soruyu iki ayrı sayfada hedeflemeyin; iki sayfanız birbirine rakip olur. Başlık ve açıklama yazımının ayrıntısı [site içi SEO rehberinde](/site-ici-seo-nasil-yapilir).

### 3. Cevabı en üste yazın

İlk iki üç cümle soruyu tek başına cevaplasın. Ayrıntı, örnek ve istisna arkasından gelsin.

| Zayıf | Güçlü |
|---|---|
| "Kargo süreçlerimizi sürekli geliştiriyoruz." | "Saat 14.00'e kadar verilen siparişler aynı gün kargoya verilir." |
| "Backlink almak için farklı yöntemler vardır." | "Kaliteli backlink, konunuzla ilgili ve güvenilir bir sitenin içeriğinden gelen bağlantıdır." |

### 4. Başka sitede olmayan bir bilgi ekleyin

[Google'ın üretken yapay zeka rehberi](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), uzun vadede en çok işe yarayacak adımın özgün içerik olduğunu söyler. Özgün bilgi; kendi fiyat aralığınız, teslim süreniz, test sonucunuz, müşterinizin en sık sorduğu soru veya yaptığınız bir hatadır. On sitede yazanı yeniden yazmak bu işi görmez.

### 5. Her rakamı kaynağına bağlayın

Rakamın yanına kaynağın adını ve bağlantısını koyun. Doğrulayamadığınız rakamı yazmayın. Yapay zeka asistanları gerçek gibi görünen yanlış rakam üretebilir; Google da yapay zeka metinlerinin [yayından önce elle doğrulanmasını](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) ister.

### 6. İlgili yazılarınızı birbirine bağlayın

Geniş konuyu anlatan bir ana yazı ve onun alt sorularını cevaplayan küçük yazılar hazırlayın, sonra birbirine bağlayın. Bağlantı metni gidilen sayfayı anlatsın: "buraya tıklayın" yerine [GEO kontrol listesi](/geo-checklist-turkce-icerik-optimizasyonu) gibi.

Siteniz dışında da adınız geçsin. Google İşletme Profili bilgileriniz, sektör sitelerindeki sayfalarınız ve gerçek müşteri yorumları aynı adı, adresi ve hizmeti yazsın. Google, adınızı yapay yollarla başka sitelere yazdırmayı da gereksiz işler arasında sayar.

## Gerçek örnek: bu sitedeki beş yazıda ne çıktı?

Aralık 2026'da bu sitenin Google'dan en çok tıklanan beş Türkçe yazısını aynı adımlarla denetledik. Çıkan sorunlar şunlardı:

| Kontrol | Sorunlu yazı | Ne yaptık? |
|---|---|---|
| Asıl cevap görselden sonra başlıyor | 5 / 5 | Cevabı başlığın hemen altına aldık |
| Güncelleme tarihi eski görünüyor | 5 / 5 | Gerçek değişiklik tarihini sayfaya ve şemaya yazdık |
| Kapak dışında açıklayıcı görsel yok | 5 / 5 | Her yazıya konuyu anlatan bir görsel ekledik |
| Yazarın unvanı sayfada ve şemada farklı | 5 / 5 | Tek kayda bağladık |
| Ana iddialar kaynaksız | 1 / 5 | Resmi belgelere bağladık |

Kaynaksız olan, şu an okuduğunuz yazıydı. Başlığın altındaki ilk metin de değişti:

- **Önce:** "Yapay zeka ile SEO nasıl yapılır? ChatGPT, Gemini ve Perplexity için içerik optimizasyonu, hazır promptlar, şablonlar ve uygulanabilir stratejiler."
- **Sonra:** "Yapay zeka SEO (AI SEO), sayfalarınızı hem Google sonuçlarında hem de ChatGPT, Gemini ve Google'ın yapay zeka yanıtlarında bulunur ve kaynak gösterilir hale getirme işidir."

İlk metin soruyu tekrar ediyor, ikincisi cevaplıyor. Beş yazıdan çıkan ders: cevabın yeri, tarih ve yazar bilgisi sorunları tek tek yazılardan değil, hepsinin kullandığı ortak düzenden geliyordu. Kendi sitenizde de önce sayfa şablonuna bakın; bir düzeltme bütün yazılara yarar. Bu değişikliklerin sıralamaya etkisi henüz ölçülmedi.

## Google'ın "gerekmez" dediği işler neler?

Yapay zeka SEO adıyla satılan bazı işler Google için gereksizdir. [Google'ın rehberi](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) şunları tek tek sayar:

- **llms.txt ve benzeri özel dosyalar.** Google Arama bunları kullanmaz.
- **İçeriği küçük parçalara bölmek.** Google bir sayfadaki birden çok konuyu ayırt edebilir. Kısa bölümler okura kolaylık sağlar, ama sıralama koşulu değildir.
- **Yapay zeka için ayrı bir dille yazmak.** Eş anlamlıları her biçimiyle sıralamanız gerekmez.
- **Yapılandırılmış veriye (schema, arama motoruna sayfayı tarif eden kod) aşırı yüklenmek.** Yapay zeka yanıtları için özel bir schema yoktur. Zengin sonuçlar için kullanmaya devam edin.

Eski rehberlerde önerilen iki schema türü de artık Google'da görünmez: SSS (FAQPage) zengin sonucu [7 Mayıs 2026'da kaldırıldı](https://developers.google.com/search/updates), HowTo daha önce kaldırılmıştı. Bu işaretlemeyi başka amaçla tutuyorsanız sayfadaki metinle aynı olsun.

## SEO işinde yapay zekayı nasıl kullanırsınız? 2 hazır prompt

Yapay zeka asistanı kelimeleri gruplama, taslak ve denetim işinde yardımcı olur. Arama hacmi, sıra ve rakip verisi için kaynak değildir; rakamı her zaman bir araçtan alın.

**Anahtar kelime kümesi:**

```
Sen kıdemli bir SEO uzmanısın. [ürün/hizmet] için anahtar kelime kümeleri oluştur.

Hedef kitle: [örn: Türkiye'deki KOBİ sahipleri]
Her küme için yaz:
- Ana anahtar kelime
- Arama niyeti: bilgi / karşılaştırma / satın alma
- 10 uzun sorgu
- Rakiplerden ayrışacak bir içerik açısı

5 küme oluştur. Arama hacmi verme; onu ben bir araçta doğrulayacağım.
```

**Sayfa denetimi:**

```
Aşağıdaki sayfa metnini şu soruya göre denetle: "[hedef soru]"

1. İlk 3 cümle soruyu tek başına cevaplıyor mu? Cevaplamıyorsa yeniden yaz.
2. Kaynağı olmayan her rakamı ve iddiayı listele.
3. Okurun soracağı ama sayfada cevabı olmayan 5 soruyu yaz.
4. Başka sitelerde de bulunabilecek genel cümleleri işaretle.

Yeni rakam veya kaynak uydurma.
Metin: [sayfa metni]
```

## Hangi araçlar işe yarar?

Başlangıç için Google Search Console, PageSpeed Insights ve bir yapay zeka asistanı yeter; üçünün de ücretsiz kullanımı var. Ücretli araçları, cevabını bilmediğiniz belirli bir soru çıktığında ekleyin.

| İş | Araç | Ücret |
|---|---|---|
| Sorgu, tıklama, dizin durumu | Google Search Console | Ücretsiz |
| Hız ve Core Web Vitals | PageSpeed Insights | Ücretsiz |
| Taslak ve denetim | ChatGPT, Claude, Gemini | Ücretsiz sürümü var |
| Hacim ve rakip | Ubersuggest, Semrush, Ahrefs | Paket ücretli |
| Site taraması | Screaming Frog | Küçük sitede ücretsiz |

Hız tarafında Google'ın "iyi" saydığı sınırlar [ana içeriğin 2,5 saniyede görünmesi (LCP), tıklamaya 200 milisaniyeden kısa sürede tepki (INP) ve 0,1'in altında sayfa kayması (CLS)](https://developers.google.com/search/docs/appearance/core-web-vitals) şeklindedir. Araç seçimi için [SEO araçları karşılaştırmasına](/anahtar-kelime-analizi-yapan-seo-araclari) bakabilirsiniz.

## Yapay zeka SEO sonucu nasıl ölçülür?

Google tarafını Search Console'dan, diğer asistanları sabit bir soru listesiyle ölçün.

1. **Google:** Search Console'daki [üretken yapay zeka performans raporu](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), AI Overviews ve AI Mode'daki gösterimi, tıklamayı ve tıklama oranını verir.
2. **ChatGPT ve Gemini:** Müşterinizin sorduğu 10 soru seçin. Her soruyu yeni bir sohbette üç kez sorun, adınız ve bağlantınız çıktı mı not edin.
3. **Karşılaştırma:** Aynı listeyi her ay tekrarlayın. "30 denemede 4 kaynak" gibi sayıyla yazın; tek ekran görüntüsü sonuç sayılmaz.

Bu işi otomatikleştiren ürünlerin fiyatlarını [yapay zeka görünürlük araçları karşılaştırmasında](/yapay-zeka-gorunurluk-araclari-karsilastirma) topladım.

## Yapay zeka SEO ne kadar sürede sonuç verir?

Kesin bir süre yoktur. Google, bir değişikliğin etkisinin [birkaç saat ile birkaç ay arasında](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) görülebileceğini, sonucu değerlendirmek için genelde birkaç hafta beklenmesi gerektiğini yazar. ChatGPT tarafında robots.txt değişikliğinin işlenmesi [yaklaşık 24 saat](https://developers.openai.com/api/docs/bots) sürer, ama kaynak gösterilme için açıklanmış bir süre yoktur.

Tarih garantisi veren teklife temkinli yaklaşın.

## En sık yapılan hatalar neler?

En büyük hata, denetlenmemiş yapay zeka metnini yayınlamaktır. Dikkat edilecekler:

- **Yapay zeka taslağını olduğu gibi yayınlamak.** Yanlış bilgi ve özgünlük eksikliği aynı anda gelir.
- **Her soru biçimi için ayrı sayfa açmak.** Google, sıralamayı etkilemek için yapılan bu çoğaltmayı [spam politikasına aykırı sayar](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
- **Yalnızca ChatGPT'ye odaklanıp Google'ı bırakmak.** İkisi de aynı temele dayanır: taranabilir, güncel, soruyla ilgili sayfa.
- **Asistanın markanızı yanlış anlatmasını fark etmemek.** Ölçüm listenize "[markanız] ne iş yapar?" sorusunu da ekleyin.
- **Ölçmeden değiştirmek.** Önce bugünkü sayıları kaydedin, sonra düzeltin.

## Nereden başlamalı?

Google'da zaten gösterim alan ama az tıklanan tek bir sayfayla başlayın:

1. Dizin durumunu ve robots.txt'yi kontrol edin.
2. En çok gösterim alan sorguyu başlığa taşıyın.
3. Cevabı ilk üç cümleye yazın.
4. Size özgü bir bilgi ve iki kaynak ekleyin.
5. Dört hafta sonra Search Console'da aynı sorguya bakın.

E-ticaret sitesiyseniz [ürün açıklaması rehberi](/chatgpt-ile-e-ticaret-urun-aciklamasi-yazma), yalnızca ChatGPT'yi hedefliyorsanız [ChatGPT GEO rehberi](/chatgpt-geo-nasil-yapilir) sıradaki adımınız olsun.

Bu işi bir uzmanla yürütmek isterseniz [yapay zeka SEO hizmetinin](/hizmetler/geo-optimizasyonu) kapsamına bakın ya da [iletişim](/iletisim) sayfasından bana yazın.
