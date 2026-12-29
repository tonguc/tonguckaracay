---
title: "Google Analytics Nedir, Ne İşe Yarar? Kurulum ve Kullanım"
slug: "google-analytics-ile-site-optimizasyonu"
description: "Google Analytics nedir, nasıl kurulur, hangi raporlara bakılır? GA4 kurulumu, önemli etkinlikler, çerez izni ve raporu karara çevirme adımları."
date: "2022-01-20"
updatedDate: "2026-12-26"
category: "UI/UX"
tags: ["Google Analytics", "GA4", "Web Analytics", "Site Optimizasyonu"]
readTime: "9 dk"
featured: false
image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80"
translationSlug: "website-optimization-with-google-analytics"
faq:
  - question: "Google Analytics ücretsiz mi?"
    answer: "Evet, standart Google Analytics ücretsizdir. Büyük kurumlar için Analytics 360 adında sözleşmeli, ücretli bir sürüm de vardır; küçük işletmelerin çoğu standart sürümle başlar."
  - question: "Google Analytics ile Search Console arasındaki fark nedir?"
    answer: "Search Console, kişi siteye gelmeden önce Google aramasında ne olduğunu gösterir: sorgu, gösterim, tıklama ve sıra. Google Analytics ise siteye geldikten sonra ne yaptığını gösterir."
  - question: "Analytics verisi neden sipariş sayımla tutmuyor?"
    answer: "Çerezi reddeden, reklam engelleyici kullanan ya da sayfayı etiket yüklenmeden kapatan ziyaretçiler eksik sayılabilir. Sipariş ve ciro için e-ticaret panelinizi esas alın, Analytics'i kanalları ve sayfaları karşılaştırmak için kullanın."
  - question: "Eski Universal Analytics verilerime ulaşabilir miyim?"
    answer: "Hayır. Standart Universal Analytics mülkleri 1 Temmuz 2023'te veri işlemeyi durdurdu, 1 Temmuz 2024 haftasında da tamamen kapatıldı. Daha önce dışa aktardığınız dosyalar varsa yalnızca onları kullanabilirsiniz."
---

**Kısa Cevap:** Google Analytics, sitenize gelen kişilerin nereden geldiğini, hangi sayfalara baktığını ve istediğiniz işlemi yapıp yapmadığını gösteren ücretsiz bir ölçüm aracıdır. Güncel sürümün adı Google Analytics 4, kısaca GA4'tür. Sitenize bir etiket eklersiniz, etiket ziyaretleri etkinlik olarak kaydeder, siz de raporlardan hangi sayfayı ve hangi kanalı iyileştireceğinize karar verirsiniz.

## Google Analytics ne işe yarar?

Google Analytics dört soruya cevap verir:

| Soru | Bakılacak rapor | Verebileceğiniz karar |
|---|---|---|
| Ziyaretçi nereden geliyor? | Edinme > Trafik edinme | Hangi kanala zaman ve bütçe ayıracağım? |
| İlk hangi sayfaya geliyor? | Etkileşim > Açılış sayfası | Önce hangi sayfayı düzelteceğim? |
| Nelere bakıyor? | Etkileşim > Sayfalar ve ekranlar | Hangi içeriği geliştireceğim? |
| Hangi cihazı kullanıyor? | Teknoloji > Teknoloji ayrıntıları | Sorun yalnızca telefonda mı? |

Analytics nedenini söylemez. Teklif sayfasından çok kişinin ayrıldığını gösterir ama fiyatın mı, formun mu, yavaşlığın mı sorun olduğunu sizin araştırmanız gerekir.

## Google Analytics nasıl kurulur?

Kurulum için bir Google hesabı ve sitenizin paneline erişim yeterlidir. Google'ın [kurulum sayfasındaki](https://support.google.com/analytics/answer/9304153?hl=tr) sıra şöyle:

1. Google Analytics'e girin ve **Ölçüme Başla** düğmesine basın.
2. Hesap ve mülk oluşturun. Saat dilimini Türkiye, para birimini Türk lirası seçin.
3. **Veri Akışları** bölümünde **Akış ekle > Web** yolunu izleyip site adresinizi yazın.
4. Akış ayrıntılarındaki "G-" ile başlayan **Ölçüm Kimliği**'ni kopyalayın.
5. Site panelinizde Google etiketi alanı varsa kimliği oraya yapıştırın. Yoksa verilen kodu sayfaların head bölümüne ekleyin ya da Google Etiket Yöneticisi kullanın.
6. Sitenizi başka bir cihazdan açın ve gerçek zamanlı raporda kendinizi görün.

Verinin gelmesi 30 dakikayı bulabilir. Aynı etiketi hem eklentiyle hem elle eklemeyin; ziyaretler iki kez sayılabilir.

## GA4'te hangi etkinlikler kendiliğinden ölçülür?

GA4 her şeyi etkinlik olarak kaydeder: sayfa görüntüleme de, düğmeye basma da birer etkinliktir. [Gelişmiş ölçüm](https://support.google.com/analytics/answer/9216061?hl=tr) açıkken ek kod yazmadan şunlar toplanır:

- Sayfa görüntülemeleri
- Sayfanın yüzde 90'ına kadar kaydırma
- Başka siteye giden bağlantı tıklamaları
- Site içi arama
- Sayfaya gömülü YouTube videolarıyla etkileşim
- Dosya indirme
- Formla etkileşim ve form gönderme

Form gönderimini mutlaka deneyin. Her form eklentisi aynı şekilde çalışmaz; test kaydınız raporda görünmüyorsa ayrı bir etkinlik kurmanız gerekir.

## Önemli etkinlik nedir, nasıl ayarlanır?

Önemli etkinlik, işletmeniz için değeri olan işlemdir: satın alma, teklif formu, randevu ya da telefon düğmesine basma. Eski sürümdeki "hedef" kavramının karşılığı budur.

Kaydı gelen bir etkinliği işaretlemek için **Yönetici > Veri görüntüleme > Etkinlikler** yolunu açın ve adının yanındaki yıldıza basın. Bunun için düzenleyici yetkisi gerekir. Standart raporlara yansıması [24 saati bulabilir](https://support.google.com/analytics/answer/13128484?hl=tr).

Az sayıda seçin. Her sayfa görüntülemeyi önemli sayarsanız hangi kanalın gerçekten müşteri getirdiğini göremezsiniz. Çoğu küçük işletme için satın alma, form ve telefon yeterli bir başlangıçtır.

## Hangi metriklere bakmalısınız?

Eski yazılarda geçen bazı kavramlar değişti ya da kalktı. Güncel karşılıkları:

| Eski kavram | GA4'te karşılığı | Ne anlatır? |
|---|---|---|
| Hemen çıkma oranı | Etkileşim oranı ile birlikte okunur | Hemen çıkma, etkileşim sağlanmayan oturumların oranıdır |
| Ortalama oturum süresi | Ortalama etkileşim süresi | Sayfanın ekranda ön planda kaldığı süre |
| Hedef | Önemli etkinlik | İşletme için değerli işlem |
| Davranış akışı | Dönüşüm yolu keşfi | Kişinin sayfalar arasındaki yolu |

Google'a göre [etkileşim sağlanan oturum](https://support.google.com/analytics/answer/12195621?hl=tr) 10 saniyeden uzun süren, önemli bir etkinlik içeren ya da en az iki sayfa görüntülenen oturumdur. Etkileşim oranı ve hemen çıkma oranı çoğu raporda baştan görünmez; düzenleme yetkisi olan biri raporu özelleştirip ekleyebilir.

Tek başına yüksek hemen çıkma kötü değildir. Telefon numaranızı bulup arayan biri sizin için iyi bir ziyaretçidir. Bu yüzden telefon tıklamasını ayrıca ölçün.

## Rapordan karara: 5 adımlı site optimizasyonu

1. **Tek bir işlem seçin.** Örneğin teklif formunun gönderilmesi.
2. **Açılış sayfalarını sıralayın.** Çok ziyaret alıp az form getiren sayfayı bulun.
3. **Cihazı ayırın.** Sorun yalnızca telefondaysa bütün sayfayı değil, mobil formu inceleyin.
4. **Nedenini izleyin.** Beş kişiden sayfayı kullanmasını isteyin ya da müşterilerinize sorun. Topladığınız geri bildirimi gruplamak için [yapay zeka ile kullanıcı araştırması yazısına](/yapay-zeka-kullanici-arastirmasi-otomasyonu) bakın.
5. **Bir şeyi değiştirip karşılaştırın.** Tarihi not edin, öncesi ve sonrası için aynı uzunlukta dönem kullanın.

### Örnek: Çok ziyaret alan ama form getirmeyen sayfa

Aşağıdaki işletme ve rakamlar örnektir, gerçek bir müşteriye ait değildir. Antalya'da cam balkon yapan bir firma, iki açılış sayfasını karşılaştırıyor:

| Sayfa | Oturum | Form | Form oranı |
|---|---|---|---|
| Cam balkon modelleri | 1.000 | 5 | %0,5 |
| Cam balkon fiyatını etkileyenler | 200 | 8 | %4 |

İlk sayfa kalabalık, ikinci sayfa verimli. Firma reklam bütçesini artırmadan önce modeller sayfasına ölçü ve fiyat etkenlerini, bir de kısa teklif formunu ekler. Form sayısı bu kadar düşükken tek haftalık değişime güvenmez; karar için daha uzun bir dönem bekler.

## Yapay zekadan gelen ziyaretler görünür mü?

Evet, kısmen. GA4'ün [varsayılan kanal grubunda](https://support.google.com/analytics/answer/9756891?hl=tr) ChatGPT, Gemini, Deepseek, Copilot ve Grok gibi kaynaklardan gelenler için ayrı bir yapay zeka asistanı kanalı var. Google'ın kendi yapay zeka özetlerinden ve AI Mode'dan gelenler ise organik arama içinde sayılır.

Search Console'u Analytics'e bağlarsanız [Google arama sorguları ve arama trafiği raporları](https://support.google.com/analytics/answer/10737381?hl=tr) da eklenir. Bu raporlar menüde görünmüyorsa Kitaplık bölümünden yayınlayın.

## Google Analytics ve KVKK: çerez izni gerekir mi?

Kesin cevap kurulumunuza bağlıdır. Kişisel Verileri Koruma Kurumu'nun Temmuz 2025 tarihli [Çerez Uygulamaları Hakkında Rehber](https://www.kvkk.gov.tr/SharedFolderServer/CMSFiles/fb193dbb-b159-4221-8a7b-3addc083d33f.pdf)'i, birinci taraf analitik çerezlerin açık rıza dışındaki bir şarta dayanabileceğini belirtiyor. Bunun için sıralanan koşullar dar:

- Çerez yalnızca anonim istatistik üretmeli.
- Kişiyi farklı siteler arasında izlememeli.
- Rehber, çerez ömrünün makul olmasını ve verinin üçüncü taraflara iletilmemesini de önlem olarak sayıyor.

Google Analytics verisi Google'ın sunucularında işlenir ve reklam özellikleri açılabilir. Aynı rehber, davranışsal reklam çerezleri için açık rıza arıyor ve yurt dışına veri aktarımını ayrıca kurala bağlıyor. Bu yüzden "analitik çerezdir, izin gerekmez" diye varsaymayın. İzin alıp almayacağınızı ve aydınlatma metnini bir hukukçuyla netleştirin; bu bölüm hukuki görüş değildir.

İki teknik kural da var. Google, e-posta ve telefon gibi [kişiyi tanımlayan bilgilerin Analytics'e gönderilmesini](https://support.google.com/analytics/answer/6366371?hl=tr) yasaklar; formunuz bu bilgileri adres satırına yazmamalı. İzin vermeyen ziyaretçilerin verisi de eksik kalabilir, raporu okurken bunu hesaba katın.

## Sık yapılan hatalar

- **Yalnızca ziyaretçi sayısına bakmak.** Satış ya da form getirmeyen artış işinizi büyütmez.
- **Kendi ziyaretlerinizi saymak.** Ofis trafiğini [dahili trafik filtresiyle](https://support.google.com/analytics/answer/10104470?hl=tr) ayırabilirsiniz. Önce test edin, çünkü filtrenin etkisi geri alınamaz.
- **Kampanya bağlantısını işaretlememek.** E-posta ve sosyal medya bağlantılarına utm_source, utm_medium ve utm_campaign ekleyin. Büyük ve küçük harf ayrı sayılır.
- **Veri saklama süresini unutmak.** Standart mülkte kullanıcı düzeyindeki veri 2 ya da 14 ay saklanır. Bu ayar [keşifleri ve huni raporlarını etkiler](https://support.google.com/analytics/answer/7667196?hl=tr), standart raporları etkilemez.

## İlk hafta kontrol listesi

- [ ] Etiket her sayfada bir kez çalışıyor
- [ ] Gerçek zamanlı raporda kendi ziyaretim görünüyor
- [ ] Form, telefon ve satın alma denendi
- [ ] En fazla üç önemli etkinlik işaretlendi
- [ ] Search Console bağlandı
- [ ] Çerez izni ve aydınlatma metni kontrol edildi
- [ ] Veri saklama süresi seçildi

Raporların gösterdiği sorunu tasarımda çözmek isterseniz [UI/UX tasarım hizmetime](/hizmetler/ui-ux-tasarim) bakabilir ya da [bana yazabilirsiniz](/iletisim).

**Kaynaklar:**
- [Google Analytics Yardım, web sitesi için kurulum](https://support.google.com/analytics/answer/9304153?hl=tr)
- [Google Analytics Yardım, etkileşim oranı ve hemen çıkma oranı](https://support.google.com/analytics/answer/12195621?hl=tr)
- [Google Analytics Yardım, varsayılan kanal grubu](https://support.google.com/analytics/answer/9756891?hl=tr)
- [Google Analytics Yardım, Universal Analytics'in kapanışı](https://support.google.com/analytics/answer/11583528?hl=tr)
- [KVKK, Çerez Uygulamaları Hakkında Rehber](https://www.kvkk.gov.tr/SharedFolderServer/CMSFiles/fb193dbb-b159-4221-8a7b-3addc083d33f.pdf)

*Bu yazı 26 Aralık 2026'da yeniden yazıldı. Menü adları Google tarafından değiştirilebilir.*
