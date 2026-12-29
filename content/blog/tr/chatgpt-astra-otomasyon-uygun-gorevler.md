---
title: "ChatGPT Astra ile Otomasyon: Hangi Görevler Uygun?"
slug: "chatgpt-astra-otomasyon-uygun-gorevler"
description: "Astra tipi AI agent ile hangi iş süreçlerini otomatikleştirmelisiniz? Uygun görevler, riskli alanlar, hazır promptlar ve şablonlarla adım adım rehber."
date: "2026-09-23"
updatedDate: "2026-12-13"
category: "Yapay Zeka"
tags: ["chatgpt astra", "otomasyon", "yapay zeka", "iş süreçleri", "dijital pazarlama"]
readTime: "9 dk"
featured: false
image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&auto=format&fit=crop&q=80"
translationSlug: "ai-business-process-automation-tasks-worth-automating"
faq:
  - question: "ChatGPT Astra ile hangi görevleri otomatikleştirebilirim?"
    answer: "Tekrarlayan veri işleme, standart müşteri iletişimi, içerik taslağı hazırlama, raporlama ve e-posta takibi gibi kurallı görevler otomasyona uygundur. Stratejik karar, hukuki onay ve empati gerektiren görevlerde yapay zeka yalnızca yardımcı olmalı, karar insanda kalmalıdır."
  - question: "ChatGPT Astra normal ChatGPT'den fark nedir?"
    answer: "Agent yaklaşımı, sohbet tabanlı yanıtın ötesine geçerek dış araçlara bağlanır ve tetikleyicilere (yeni form girişi, belirli saat) göre otomatik işlem başlatır. Normal sohbet ise yalnızca sizin yazdığınız soruya yanıt verir. Bir aracın güncel yeteneklerini resmi dokümanından kontrol etmeniz gerekir."
  - question: "Otomasyon için hangi süreçler uygun değildir?"
    answer: "Bütçe dağılımı ve kampanya stratejisi gibi stratejik kararlar, marka hikayesi gibi özgün yaratıcı işler, sözleşme ve vergi gibi hassas hukuki ve mali konular ile şikayet çözümü gibi empati gerektiren süreçler otomasyona uygun değildir. Bu alanlarda yapay zeka destek olabilir ama son karar insanındır."
  - question: "ChatGPT Astra kurulumu ne kadar sürer?"
    answer: "Süre, sürecin karmaşıklığına göre değişir. Form → e-posta gibi tek adımlı bir otomasyon kısa sürede kurulabilir; CRM, takvim ve raporlamayı birleştiren çok adımlı süreçler daha uzun sürer. En çok zaman genellikle iş sürecini netleştirmeye ve mevcut sistemlerle uyumu sağlamaya gider."
  - question: "Astra otomasyonu ne kadar güvenilir?"
    answer: "Kurallı ve yapılandırılmış görevlerde otomasyon istikrarlı çalışır; belirsiz girdilerde ve bağlam dışı taleplerde hata riski artar. Bu yüzden kritik süreçlere insan onay adımı ekleyin. İlk haftalarda çıktıları sık kontrol edip, süreç oturdukça gözden geçirme sıklığını azaltmak mantıklıdır."
  - question: "Otomasyon için ne kadar teknik bilgi gerekir?"
    answer: "Temel kurulum için API anahtarı almayı ve basit \"eğer … ise … yap\" mantığını anlamak yeterlidir; Zapier veya Make gibi no-code araçlarla çalışmış olmak avantaj sağlar. Özel entegrasyonlar ve CRM/ERP bağlantıları için geliştirici desteği gerekebilir. Basit bir süreçle başlayıp kademeli genişletmek en güvenli yoldur."
  - question: "ChatGPT Astra maliyeti nedir?"
    answer: "Maliyet; seçtiğiniz modele, işlem hacmine ve kullandığınız entegrasyon araçlarına göre değişir. Fiyatlar sık güncellendiği için güncel değerleri OpenAI'ın ve entegrasyon aracınızın resmi fiyat sayfalarından kontrol edin. Küçük bir deneme bütçesiyle başlayıp gerçek kullanımı ölçmek, planlamanın en sağlam yoludur."
  - question: "Astra otomasyonu eski sistemlerle çalışır mı?"
    answer: "API'si olan modern sistemlerle (CRM, e-posta, takvim, e-ticaret ve form araçları) doğrudan entegrasyon mümkündür. API'si olmayan sistemlerde Zapier veya Make gibi köprü araçlar kullanılabilir. Excel tabanlı süreçleri Google Sheets'e taşımak da otomasyona dahil etmenin pratik bir yoludur."
---
ChatGPT Astra gibi AI agent yaklaşımı, tekrarlayan, kurallı ve yapılandırılmış veriyle çalışan düşük riskli görevler için uygundur; strateji, hukuk, kriz ve empati gerektiren işler için uygun değildir. Bu görevlerde agent, tetikleyiciye göre kendi başına çalışır; kritik işlemlerde ise son onay insanda kalmalıdır.

Normal sohbet yalnızca sorduğunuza yanıt verir. Agent ise belirli olaylara (yeni form, belirli saat) göre otomatik hareket eder: e-posta gönderir, rapor hazırlar, CRM'i günceller. Hangi sürecin otomasyona uygun olduğunu bilmek, hem hata riskini hem de marka itibarı kaybını azaltır. Agent kavramını temelden görmek için [AI agent nedir ve dijital pazarlamada nasıl kullanılır](/ai-agent-nedir-dijital-pazarlamada-nasil-kullanilir) yazısına bakabilirsiniz.

> **Not:** Araçların adı, özellikleri ve fiyatları hızla değişir. Bu yazıdaki prompt ve şablonlar araçtan bağımsız çalışacak şekilde yazılmıştır; kullandığınız ürünün güncel özelliklerini resmi dokümanından kontrol edin.

## Otomatikleştirmenin 5 Temel Kuralı

1. **Tekrarlayan ve kurallı görevleri seçin.** Her gün veya hafta aynı adımları izleyen, belirli tetikleyicilere bağlı işler idealdir. Örnek: yeni müşteri kaydında hoş geldin e-postası, her pazartesi haftalık rapor.
2. **Girdinin yapılandırılmış olduğundan emin olun.** Form verileri, CRM alanları ve takvim etkinlikleri agent için uygun girdidir. "Müşteri formu doldurdu" net bir tetikleyicidir; "Müşteri bir şeyler sordu" ise belirsizdir.
3. **Çıktıyı ölçülebilir kılın.** Kaç e-posta gitti, kaç form işlendi, kaç hata oluştu gibi metrikleri baştan belirleyin. Ölçülmeyen otomasyon sahipsiz kalır ve zamanla terk edilir.
4. **İnsan onay adımını atlamayın.** Para, sözleşme ve müşteriye verilen taahhütler gibi kritik işlemlerde agent öneri üretsin, insan onaylasın. Tam otomasyon yalnızca düşük riskli görevlere uygulanmalıdır.
5. **Küçük başlayın, ölçün, genişletin.** İlk otomasyon olarak tek bir basit süreci seçin, birkaç hafta çalıştırıp sonuçlara bakın, sonra diğer süreçlere geçin. Aynı anda çok sayıda süreci otomatikleştirmeye çalışmak çoğu zaman başarısızlıkla biter.

## Hazır Şablonlar: Çıktı ve Prompt

Aşağıdaki şablonları kopyalayıp kendi bilgilerinizle doldurabilirsiniz.

### Çıktı Şablonu (Otomasyonun Ürettiği Sonuç)

```
Konu: [İşlem türü] — [Müşteri/süreç adı]

Merhaba [Alıcı adı],

[Ana mesaj — neden yazıyorsunuz?]

[Aksiyon maddesi 1]
[Aksiyon maddesi 2]

[Kapanış cümlesi ve sonraki adım]

İyi çalışmalar,
[Sistem/agent adı]
```

### Prompt Şablonu (Agent'a Verilecek Talimat)

```
Sen [şirket adı] için çalışan bir [görev tanımı] agentısın.

GÖREV:
[Hangi durumda ne yapmalısın?]

GİRDİ:
- Alan 1: [veri türü]
- Alan 2: [veri türü]
- Alan 3: [veri türü]

KURAL:
- [Kural 1: ne yapmalı/yapmamalı]
- [Kural 2: koşul varsa belirt]
- [Kural 3: format veya ton kuralı]

ÇIKTI:
[Ne üretmeli? E-posta mı, rapor mu, veri güncellemesi mi?]

ÖRNEK:
[1-2 örnek çıktı]
```

**Örnek (E-ticaret):**

```
Sen "ModaShop" için çalışan bir müşteri iletişim agentısın.

GÖREV:
Her yeni sipariş verildiğinde, müşteriye sipariş onay e-postası gönder.

GİRDİ:
- Müşteri adı: [CRM'den]
- Sipariş numarası: [e-ticaret platformundan]
- Ürün listesi: [sipariş detayından]
- Tahmini teslimat: [kargo sisteminden]

KURAL:
- Samimi ve profesyonel ton kullan
- Sipariş numarasını kalın yaz
- Kargo takip linkini ekle
- İmza "ModaShop Müşteri Hizmetleri" olsun

ÇIKTI:
E-posta metni (konu satırı dahil)

ÖRNEK:
Konu: Siparişiniz Alındı — #12345

Merhaba Ahmet Bey,

ModaShop'tan alışveriş yaptığınız için teşekkür ederiz!

**Sipariş Numaranız:** #12345
**Ürünler:** Lacivert Gömlek (M), Siyah Pantolon (L)
**Tahmini Teslimat:** 3-5 iş günü

Kargonuz hazırlanınca takip numaranızı SMS ile göndereceğiz.

İyi günler,
ModaShop Müşteri Hizmetleri
```

## Hazır Promptlar

### 1. SEO: Blog Başlığı Önerisi

```
Sen bir SEO içerik asistanısın.

GÖREV:
Her hafta pazartesi sabahı 09:00'da, [blog konusu kategorisi] için 5 başlık önerisi hazırla.

KURAL:
- Her başlık 50-60 karakter
- Anahtar kelime: [hedef kelime]
- Soru veya listeleme formatı kullan
- Türkiye pazarına uygun örnekler ver
- Yıl kullanma (evergreen olmalı)

ÇIKTI:
5 başlık + her biri için kısa açıklama (20 kelime)

ÖRNEK:
Başlık: "Google Ads Bütçesi Nasıl Optimize Edilir?"
Açıklama: KOBİ'lerin sınırlı bütçeyle daha verimli sonuç alması için adım adım Google Ads optimizasyon rehberi.
```

### 2. Satış: Takip E-postası

```
Sen bir satış takip asistanısın.

GÖREV:
Demo talebi gelen ancak 3 gün içinde yanıt vermeyen potansiyel müşterilere takip e-postası gönder.

GİRDİ:
- Müşteri adı: [CRM]
- Şirket: [CRM]
- Demo konusu: [form]
- Talep tarihi: [CRM]

KURAL:
- Samimi ama profesyonel ton
- Baskı kurma; yalnızca yardım teklif et
- CTA: takvim linki veya soru sorma
- Kısa tut (en fazla 80 kelime)

ÇIKTI:
E-posta metni (konu dahil)

ÖRNEK:
Konu: Merhaba [Ad] — Demo Talebiniz

Merhaba [Ad],

Geçen hafta [Demo konusu] hakkında bilgi almak istediğinizi belirtmiştiniz. Sürecinizde size nasıl yardımcı olabiliriz?

Uygun bir zaman için takvimime bakabilir veya sorularınızı buradan yanıtlayabilirim.

İyi günler,
[Adınız]
```

### 3. E-ticaret: Meta Açıklama

```
Sen bir e-ticaret içerik asistanısın.

GÖREV:
Yeni eklenen ürünler için meta açıklama yaz.

GİRDİ:
- Ürün adı: [e-ticaret platformu]
- Kategori: [platform]
- Özellikler: [platform veri alanı]

KURAL:
- 150-160 karakter
- Anahtar kelime: [ürün kategorisi]
- Özellik listelemek yerine fayda odaklı yaz
- Yazım ve dil bilgisi hatası yapma
- Doğrulanmamış vaat (garanti, "en iyi") kullanma

ÇIKTI:
Meta açıklama metni

ÖRNEK:
Ürün: Kadın Deri Çanta — Siyah
Meta: Siyah kadın deri çanta; günlük kullanıma uygun, şık ve pratik tasarım. Özellikleri inceleyin ve size uygun modeli seçin.
```

Ürün metinlerini ölçekli üretmek için [ChatGPT ile e-ticaret ürün açıklaması yazma](/chatgpt-ile-e-ticaret-urun-aciklamasi-yazma) rehberine de göz atın.

### 4. Hizmet Sektörü: Randevu Hatırlatma

```
Sen bir randevu hatırlatma asistanısın.

GÖREV:
Yarın randevusu olan müşterilere sabah 09:00'da SMS veya e-posta gönder.

GİRDİ:
- Müşteri adı: [takvim]
- Randevu saati: [takvim]
- Hizmet türü: [takvim notları]

KURAL:
- SMS en fazla 160 karakter
- Samimi ton, baskı yaratma
- İptal/erteleme linki ekle

ÇIKTI:
SMS metni

ÖRNEK:
Merhaba [Ad], yarın saat [saat]'te [hizmet] randevunuz var. Ertelemek için: [link]. Görüşmek üzere!
```

### 5. B2B: Aylık Rapor

```
Sen bir raporlama asistanısın.

GÖREV:
Her ayın son günü, bağlı platformlardan özet rapor oluştur.

GİRDİ:
- Google Analytics: trafik, dönüşüm
- CRM: yeni lead sayısı
- Google Ads: harcama, ROAS

KURAL:
- Tablo formatı: metrik, bu ay, geçen ay, değişim
- Yalnızca bağlı kaynaklardan gelen sayıları ver; olmayan veriyi tahmin etme
- En önemli 5 metriği seç

ÇIKTI:
Markdown tablosu

ÖRNEK (rakamlar yalnızca biçimi göstermek içindir):
| Metrik | Bu Ay | Geçen Ay | Değişim |
|--------|-------|----------|---------|
| Trafik | [değer] | [değer] | [%] |
| Lead | [değer] | [değer] | [%] |
| ROAS | [değer] | [değer] | [%] |
```

Raporun dayandığı verileri doğru okumak için [Google Analytics ile site optimizasyonu](/google-analytics-ile-site-optimizasyonu) yazısı faydalı olur.

## Önce/Sonra: Otomasyonun Etkisi

Aşağıdaki tablo, süreçlerin otomasyon öncesi ve sonrasındaki genel işleyişini gösterir. Süre ve oranlar işletmeye göre değiştiği için sayısal iddia içermez.

| Görev | Otomasyon Öncesi | Otomasyon Sonrası |
|-------|------------------|-------------------|
| **Hoş geldin e-postası** | CRM'de kontrol, e-posta yazma ve manuel gönderim. Bazen unutulur, ton tutarsız kalır. | Form doldurulunca tetiklenen standart e-posta gider. Unutulma riski azalır, ton tutarlı olur. |
| **Haftalık performans raporu** | Analist verileri farklı kaynaklardan elle çeker, tabloya döker, e-postayla gönderir. | Agent raporu zamanlanmış olarak hazırlar ve iletir. Analist yalnızca yorumlamaya odaklanır. |
| **Demo talebi takibi** | Satış ekibi "yanıt vermeyenler" listesini elle tarar, tek tek yazar. Bazı müşteriler gözden kaçar. | Belirlenen süre sonunda otomatik takip e-postası gider. Ekip yanıt verenlerle ilgilenir. |
| **Ürün açıklaması** | İçerik ekibi her ürün için sıfırdan yazar; kalite değişkendir. | Agent ürün bilgilerinden taslak üretir. İnsan editör markaya uygunluğu kontrol eder. |
| **Sosyal medya planı** | Pazarlama sorumlusu trend araştırır, başlık yazar, tarih planlar. | Agent haftalık öneri listesi hazırlar. Sorumlu seçer ve onaylar. |

Otomasyonun ilk haftalarında prompt ayarı ve test için ekstra zaman ayırmanız gerekir; bu normaldir.

## Otomasyona Uygun Görevler: 4 Ana Kategori

Uygun görevler **tekrarlayan, kurallı, yapılandırılmış veri içeren ve düşük riskli** olanlardır.

### 1. Veri İşleme ve Raporlama

Veri çekme, dönüştürme ve raporlama kurallıdır; aynı adımlar her seferinde tekrar eder.

- Haftalık veya aylık analitik raporu hazırlayıp e-postayla göndermek
- CRM'deki yeni lead verilerinden özet tablo oluşturmak
- Reklam harcaması ve getiri verilerini günlük özet olarak ekibe iletmek
- Müşteri geri bildirimlerini olumlu/olumsuz/nötr diye sınıflandırmak
- Stok seviyesi düştüğünde uyarı göndermek (e-ticaret)

**Örnek senaryo:** Birden çok müşteriye raporlama yapan bir ajans, her hafta aynı raporu elle hazırlıyor. Agent verileri çekip raporu zamanlanmış olarak hazırlarsa analistin işi yorum eklemeye iner.

**Tipik entegrasyonlar:** Google Analytics, Google Ads, CRM (HubSpot, Pipedrive), Slack, Google Sheets.

### 2. Müşteri İletişimi (Temel Seviye)

Hoş geldin mesajı, sipariş onayı ve hatırlatma gibi standart iletişimler her müşteri için aynı kalıbı izler.

- Yeni kayıt olan müşteriye hoş geldin e-postası
- Sipariş onayı ve kargo takip bilgisi
- Randevu hatırlatma SMS'i
- Demo talebi sonrası takip e-postası
- Abonelik yenileme hatırlatması
- Formu yarım bırakan müşteriye tamamlama hatırlatması

**Örnek senaryo:** Siparişlere elle e-posta gönderen bir mağazada bazı mesajlar unutulabilir veya geç gider. Sipariş anında tetiklenen otomatik onay e-postası bu tutarsızlığı giderir.

**Dikkat:** Karmaşık müşteri sorularına yanıt vermek, şikayet çözmek veya özel durumları yönetmek otomasyona uygun **değildir**; bunlar empati ve bağlam gerektirir. Müşteri hizmetlerinde otomasyonun sınırları için [AI agent ile müşteri hizmetleri otomasyonu](/ai-agent-musteri-hizmetleri-otomasyonu) yazısına bakın.

**Tipik entegrasyonlar:** Gmail veya Outlook, SMS servisi, Shopify/WooCommerce, form araçları.

### 3. İçerik Hazırlama (Taslak Seviye)

Agent, belirli kurallara göre içerik taslağı hazırlayabilir; insan editör son kontrolü ve marka uyumunu üstlenir.

- Haftalık blog başlığı önerileri
- Sosyal medya paylaşım takvimi taslağı
- Yeni ürünler için meta açıklama
- E-posta kampanyası konu satırı alternatifleri (A/B test için)
- Reklam metni varyasyonları

**Örnek senaryo:** Bir ajans her müşteri için aylık paylaşım takvimini sıfırdan kuruyor. Agent sektör trendlerinden bir öneri listesi çıkarırsa ekip yalnızca seçim yapıp görselleri ekler.

**Dikkat:** Marka hikâyesi, özgün düşünce yazıları ve yaratıcı kampanya konseptleri otomasyona uygun **değildir**; bunlar stratejik ve yaratıcı karar gerektirir. İçerik kalitesinin neden önemli olduğunu [içerik pazarlaması ve özgün içerik](/icerik-pazarlamasi-ve-seo-optimizasyonu) yazısında okuyabilirsiniz.

**Tipik entegrasyonlar:** SEO araçları, takvim araçları, e-ticaret platformu, reklam hesapları.

### 4. Araştırma ve Ön Analiz

Agent, dağınık bilgiyi toplayıp özetleyerek karar vericiye hazır bir girdi sunabilir.

- Rakip sitelerin kamuya açık sayfalarından değişiklik özeti çıkarmak
- Anahtar kelime listelerini niyet gruplarına ayırmak
- Gelen talepleri konuya göre etiketlemek ve ilgili kişiye yönlendirmek

**Dikkat:** Agent'ın ürettiği özet ve sınıflandırmalar kaynakla karşılaştırılarak doğrulanmalıdır; tek başına karar dayanağı yapılmamalıdır. Bu alanda [anahtar kelime analizi yapan SEO araçları](/anahtar-kelime-analizi-yapan-seo-araclari) yardımcı olur.

## Otomasyona Uygun Olmayan Görevler

Aşağıdaki işlerde yapay zeka yalnızca yardımcı olmalı, karar insanda kalmalıdır:

- **Stratejik kararlar:** bütçe dağılımı, kampanya stratejisi, fiyatlandırma
- **Özgün yaratıcı işler:** marka hikâyesi, özel tasarım, kampanya konsepti
- **Hukuki ve mali konular:** sözleşme onayı, vergi ve muhasebe kararları
- **Empati gerektiren iletişim:** şikayet çözümü, kriz yönetimi, özel durum müşterileri
- **Bağlama duyarlı, her müşteriye özel mesajlar:** marka tonunu tam yansıtması gereken iletişim

## Kurulum: Adım Adım

1. **Süreci haritalayın.** Tetikleyiciyi, girdileri ve beklenen çıktıyı yazıya dökün.
2. **Riski sınıflandırın.** Hata yapıldığında etkisi düşükse otomatikleştirin, yüksekse insan onayı ekleyin.
3. **Promptu yazın.** Yukarıdaki şablonu kullanın; kuralları ve örnek çıktıyı net verin.
4. **Entegrasyonları bağlayın.** Gerekli API anahtarlarını alıp araçları bağlayın; API'si olmayan sistemler için köprü araçları değerlendirin.
5. **Önce kontrollü test edin.** Birkaç gerçek örnekle çıktıyı inceleyin, e-postaları önce kendinize gönderin.
6. **Canlıya alın ve izleyin.** İlk dönemde çıktıları sık kontrol edin; süreç oturdukça gözden geçirme sıklığını azaltın.

## Maliyet ve Güvenilirlik

Maliyet; kullandığınız modele, işlem hacmine ve entegrasyon araçlarına göre değişir. Fiyat, kota ve limitler sık güncellendiği için güncel değerleri ilgili sağlayıcıların resmi fiyat sayfalarından kontrol edin. Model bazlı maliyet farkları için [Claude ve GPT-4 token maliyet karşılaştırması](/claude-gpt-4-token-maliyet-karsilastirmasi) yazısı karşılaştırma mantığını gösterir. Örnek bir hesap yaparken rakamları kendi varsayımlarınızla değiştirin: günde 200 işlem ve işlem başına varsayımsal 0,02 birim maliyetle günlük maliyet 4 birimdir; 30 günde 120 birim eder. Gerçek rakamlar sağlayıcıya ve modele göre farklı olacaktır.

Güvenilirlik için temel ilke şudur: kurallı görevlerde istikrar yüksektir, belirsiz girdide hata riski artar. Bu yüzden belirsiz durumlarda agent'ın işlemi durdurup bir insana devretmesini prompta yazın.

## Sonuç ve Sonraki Adım

Tekrarlayan, kurallı ve düşük riskli işleri otomatikleştirip stratejik ve empati gerektiren işleri insanda bırakmak en sağlıklı dengedir. Önce tek bir süreci seçin, ölçün, sonra genişletin. Kendi iş süreçlerinize uygun bir otomasyon planı çıkarmak isterseniz [iletişim](/iletisim) sayfasından bana ulaşabilirsiniz.