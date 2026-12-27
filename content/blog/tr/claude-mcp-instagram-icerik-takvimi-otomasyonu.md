---
title: "Claude Instagram'a Nasıl Bağlanır? MCP ile İçerik Takvimi"
slug: "claude-mcp-instagram-icerik-takvimi-otomasyonu"
description: "Claude'u Instagram'a bağlama adımları: gereken hesap türü, Metricool bağlayıcısı, ücretsiz plan sınırı, örnek haftalık takvim ve yayın öncesi onay."
lead: "Claude tek başına Instagram'a gönderi yayınlayamaz. Bağlamak için bir Instagram işletme veya içerik üretici hesabı ve arada çalışan bir hizmet gerekir. İçerik takvimi için Metricool'u, yorum ve mesaj otomasyonu için benim de kullandığım ChatPlace'i bağlayabilirsiniz. Metricool'da takvime giren gönderi saati gelince yayınlanır; onayınızı eklemeden önce verin."
date: "2026-05-26"
updatedDate: "2026-12-27"
category: "Yapay Zeka"
tags: ["Claude MCP", "Instagram Otomasyonu", "İçerik Takvimi", "AI Agent"]
readTime: "9 dk"
featured: false
image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80"
translationSlug: "automate-instagram-content-calendar-claude-mcp"
faq:
  - question: "Claude Instagram mesajlarına ve yorumlarına cevap verebilir mi?"
    answer: "Metricool bağlantısıyla hayır; gelen kutusu, mesajlar ve yorumlar o bağlantının dışında. ChatPlace bağlantısıyla evet: yoruma belirli bir kelime yazana otomatik mesaj gönderen akış kurabilir, sohbetlere cevap yazabilirsiniz."
  - question: "Aynı bağlantı ChatGPT'de de çalışır mı?"
    answer: "ChatPlace'te evet. ChatPlace'in rehberine göre ChatGPT'ye de aynı adres eklenir; tek fark, önce ChatGPT ayarlarında geliştirici modunu açmanızdır."
  - question: "Claude Instagram için görsel ya da Reels videosu hazırlar mı?"
    answer: "Claude metni, carousel planını ve video senaryosunu yazar; bitmiş videoyu kurgulamaz. Metricool ile çalışırken görsel veya video dosyasını siz hazırlar, Claude'a herkese açık bir bağlantı olarak verirsiniz. ChatPlace'in rehberine göre o bağlantıyla tasarımlı carousel de ürettirebilirsiniz."
  - question: "Kişisel Instagram hesabı Claude'a bağlanır mı?"
    answer: "Hayır. Meta'nın yayın arayüzü yalnızca profesyonel hesaplarda, yani işletme ve içerik üretici hesaplarında çalışır. Hesap türünü Instagram ayarlarından değiştirebilirsiniz."
  - question: "Bağlantıyı sonradan kaldırabilir miyim?"
    answer: "Evet. Claude'da Customize, ardından Connectors bölümüne girip bağlantıyı kesin. ChatPlace kullanıyorsanız oradaki API anahtarını da iptal edin. Ekipten biri ayrıldığında ya da denemeniz bittiğinde bunu yapın."
---
Aşağıdaki adımlar 27 Aralık 2026'da [Metricool](https://metricool.com/schedule-instagram-posts-claude/), [Claude](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) ve [Meta](https://developers.facebook.com/docs/instagram-platform/content-publishing/) belgelerinden alındı. Ana örnek Metricool, çünkü Claude'un dizininde ve ücretsiz planla çalışıyor. Kendi hesabımda ise ChatPlace bağlı; onu aşağıda ayrı bir bölümde anlattım.

![Claude ile Instagram arasındaki zincir: Claude metni yazar, siz onaylarsınız, Metricool takvime koyar, Instagram yayınlar](/yazi/claude-instagram-baglanti-zinciri.webp)

## Claude, MCP ve Metricool ne işe yarar?

Üç ad sık karışır, görevleri farklıdır:

- **Claude**, Anthropic'in yapay zeka asistanıdır. Metni yazar, takvimi kurar.
- **MCP** (Model Context Protocol), asistanların dış araçlarla konuşmasını sağlayan [açık standarttır](https://modelcontextprotocol.io/docs/getting-started/intro). Bir uygulama değil, ortak bir bağlantı dilidir.
- **MCP sunucusu**, o dili konuşan hizmettir. Metricool'un sunucusu Claude'a "takvimi oku" ve "gönderi planla" gibi işler açar. Claude ekranında bunun adı bağlayıcıdır (connector).

MCP'nin arkasındaki "aracı kullanan yapay zeka" fikrini [AI agent nedir](/ai-agent-nedir-dijital-pazarlamada-nasil-kullanilir) yazısında anlattım.

## Claude, Metricool ile Instagram'da neyi yapabilir, neyi yapamaz?

Claude, Metricool bağlantısıyla gönderi yazar, planlar ve istatistik okur; mesajlara ve yorumlara dokunamaz. Kaynak: [Metricool'un sık sorulan sorular belgesi](https://help.metricool.com/faqs-about-the-metricool-mcp-1i3w0).

| Yapabilir | Yapamaz |
|---|---|
| Açıklama metni ve carousel planı yazmak | Bitmiş video kurgulamak |
| Gönderi, carousel, Reels ve hikaye planlamak | Mesaj ve yorumlara cevap vermek |
| Planlanmış gönderiyi değiştirmek | Hikayeye çıkartma veya bağlantı eklemek |
| İstatistikleri okumak, en iyi saati önermek | Reklam kampanyası yönetmek |

## Claude'u Instagram'a bağlamak için ne gerekir?

| Gereken | Ayrıntı |
|---|---|
| Instagram hesabı | İşletme veya içerik üretici hesabı; kişisel hesap olmaz |
| Metricool hesabı | Ücretsiz plan yeterli, ayda en çok 20 gönderi planlar |
| Claude hesabı | Ücretsiz sürüm de olur |
| Görsel veya video | Herkese açık bir bağlantı. Google Drive bağlantısı için Drive'ı Metricool'a bağlamak gerekir; bu özellik [ücretsiz planda yok](https://help.metricool.com/main-differences-between-free-and-paid-plans-bl0v9) |

Plan sınırları [Metricool'un kendi belgesinden](https://help.metricool.com/mcp-limits-and-plan-requirements-h72jg). Haftada üç gönderi ayda yaklaşık 13 eder ve ücretsiz plana sığar. Her gün paylaşacaksanız sığmaz.

Başka araçlar da bağlayacaksanız şunu bilin: Claude'un yardım sayfası ücretsiz sürümde tek özel bağlayıcı (adresini elle eklediğiniz bağlayıcı) sınırı yazıyor. Metricool'un rehberi ise ücretsiz sürümde aynı anda tek bağlayıcı kullanılabildiğini söylüyor. İkinci bir aracı eklemeden önce bunu deneyin.

## Claude Instagram'a nasıl bağlanır? Adım adım

1. Instagram hesabınızı işletme veya içerik üretici hesabına çevirin.
2. Metricool'da hesap açın ve Instagram'ı bağlayın.
3. Claude'u tarayıcıda veya masaüstü uygulamasında açın.
4. **Customize > Connectors** bölümüne girin, Connectors yanındaki **+** işaretine basın.
5. Dizinde "Metricool" yazıp **Connect** deyin.
6. İzin ekranını okuyun, yalnızca gereken markayı seçin ve **Grant access** (erişim ver) ile onaylayın. İzin ekranı geniş yazılmıştır, ama [Metricool'a göre](https://help.metricool.com/mcp-limits-and-plan-requirements-h72jg) Claude yalnızca planlama ve istatistik işlerini yapabilir.
7. Yeni bir sohbette sorun: "Metricool'da hangi markalarım bağlı?"

Claude marka adınızı yazıyorsa bağlantı çalışıyordur. Metricool'a hiç bakmadan cevap veriyorsa sohbetteki **+** menüsünden bağlayıcının açık olduğunu kontrol edin.

### Bağlantı çalışmıyorsa ne yapmalı?

Önce bağlantının hangi halkada koptuğunu bulun:

| Belirti | Olası neden | Çözüm |
|---|---|---|
| Claude markalarınızı görmüyor | Bağlayıcı bu sohbette kapalı | Sohbette **+ > Connectors** altından Metricool'u açın |
| Marka var, Instagram yok | Instagram, Metricool'a bağlı değil | Metricool'da hesabı yeniden bağlayın |
| Gönderi planlanmıyor | Aylık plan sınırı dolmuş | Metricool'da planınızın aylık gönderi sınırını kontrol edin |
| Görsel yüklenmiyor | Görselin adresi herkese açık değil | Paylaşım iznini açın; Drive kullanıyorsanız Drive'ı Metricool'a bağlayın (ücretli plan gerekir) |

## Benim kullandığım yol: Claude'u ChatPlace ile bağlamak

ChatPlace, Instagram'da yorum ve mesajlara otomatik cevap veren akışlar kurduğunuz bir hizmettir. Kendi hesabım [@tonguckaracay](https://www.instagram.com/tonguckaracay/) Claude'a ChatPlace üzerinden bağlı. Yoruma belirli bir kelime yazan takipçiye otomatik mesaj gönderen akışlarım orada çalışıyor. Bağlamak bir iki dakikalık iş: bir anahtar alıyor, bir adres yapıştırıyorsunuz. Süreyi kronometreyle ölçmedim; ChatPlace kendi rehberinde beş dakika diyor.

[ChatPlace'in rehberindeki](https://blog.chatplace.io/tr/chatplace-claude-tek-bir-komutla-huni-bot-veya-carousel-olusturun/) adımlar şöyle:

1. Instagram hesabınızı ChatPlace'e bağlayın.
2. ChatPlace'in API ayarlarında **Create key** ile anahtar oluşturup kopyalayın. Anahtar bir daha gösterilmez; kimseyle paylaşmayın.
3. Claude'da **Customize > Connectors > + > Add custom connector** yolunu açın.
4. Ad olarak "ChatPlace", adres olarak `https://mcp.chatplace.io/mcp` yazın, sonra anahtarı yapıştırın.
5. Sohbette **+** menüsünden ChatPlace'i açın ve sorun: "Hangi Instagram hesabım bağlı?"

### Metricool mu, ChatPlace mi?

Takvim için Metricool, yorum ve mesaj otomasyonu için ChatPlace daha uygun. ChatPlace satırlarındaki yayın bilgisini kendi bağlantımdaki araçlardan 27 Aralık 2026'da kontrol ettim.

| | Metricool | ChatPlace |
|---|---|---|
| İleri tarihe planlama | Var | Claude'daki yayın aracında tarih alanı yok; gönderi hemen yayınlanır |
| Yoruma ve mesaja otomatik cevap | Yok | Var |
| Bağlama biçimi | Dizinden seçip izin verme | Adres ve anahtar yapıştırma |
| Ücret | Ücretsiz planla çalışır | Ücretli plan ister; 14 günlük deneme var, kart gerekir |

İki uyarı: ChatPlace'ten yapılan yayın geri alınamaz, bu yüzden Claude'a "önce bana göster" deyin. Claude'un ücretli planı gerekip gerekmediğinde ise kaynaklar çelişiyor: ChatPlace gerekir diyor, Claude'un yardım sayfası ücretsiz sürümde bir özel bağlayıcıya izin veriyor.

## İlk gönderi sohbetten nasıl planlanır?

Claude'a beş bilgi verin: marka, tarih, saat, metin ve görselin bağlantısı.

```
Metricool'da [marka adı] Instagram hesabı için bir gönderi hazırla.
Tarih: 14 Ocak Perşembe, 10.30
Metin: [onaylı metin]
Görsel: [herkese açık bağlantı]
Doğrudan yayına alma. Önce bana özetini göster, ben "onaylıyorum" yazınca takvime ekle.
```

[Metricool'un anlatımına göre](https://metricool.com/schedule-instagram-posts-claude/) hikayeye çıkartma veya bağlantı yalnızca Instagram uygulamasında eklenir. Böyle bir hikayede otomatik yayın yerine hatırlatma seçin. Ekip yönetimi olan ücretli planlarda gönderi, onay için bir başkasına da gönderilebilir.

## Bir haftalık Instagram takvimi yapay zeka ile nasıl hazırlanır?

Üç adım yeter: Claude'a marka notu verin, takvimi isteyin, onayladığınız takvimi tek mesajla planlatın.

### Örnek takvim

Bu takvim örnektir; hayali bir mahalle kahvecisi için yazıldı. Kendi işinize uyarlarken "dayanak" sütununu atlamayın: yanlış fiyat ve bitmiş kampanya hatası orada yakalanır.

| Gün | Biçim | Konu | Dayanak | Onaylayan |
|---|---|---|---|---|
| Salı 10.30 | Carousel | Evde filtre kahve: 4 adım | Dükkândaki tarif kartı | Barista |
| Perşembe 18.00 | Reels | Çekirdeği kavurduğumuz an | Kendi çekimimiz | İşletme sahibi |
| Cumartesi 11.00 | Tek görsel | Hafta sonu tatlısı ve fiyatı | Güncel menü | İşletme sahibi |

### Marka notu ve takvim isteği

Takvimi yazdırmadan önce Claude'a kısa bir marka notu verin. Aynı notu her sohbette kullanırsanız metinlerin dili tutarlı kalır:

```
Hedef kitle: [kim, ne arıyor]
Marka dili: [3 yazım kuralı, örn: "siz" diye hitap et, ünlem kullanma]
İçerik konuları: [3-4 konu]
Yazılmayacaklar: [kanıtsız iddia, rakip adı, sağlık vaadi]
Beğendiğimiz metin: [onaylanmış bir gönderi]
```

Bu nota şifre, müşteri bilgisi veya duyurulmamış kampanya yazmayın.

Sonra takvimi isteyin:

```
[İşletme] için bir haftalık Instagram takvimi hazırla. 3 gönderi: 1 carousel, 1 Reels, 1 tek görsel.

Hedef: [bilgi verme / ziyaret / sipariş]
Kullanabileceğin bilgiler: [ürün, fiyat, saat]
Yazma: listede olmayan fiyat, indirim, sağlık iddiası.

Tablo ver: gün ve saat, biçim, konu, açıklama metni, dayanak, onaylayan.
```

### Onaylanan takvimi tek mesajla planlatın

Takvimi kontrol edip düzelttikten sonra haftanın tamamını bir kerede gönderin:

```
Onayladığım takvimdeki 3 gönderiyi Metricool'da [marka adı] Instagram hesabına planla.
Saatleri tablodan al. Saati boş olan gönderi için Metricool'daki en iyi saati öner.
Görseller: [1. bağlantı], [2. bağlantı], [3. bağlantı]
Planlamadan önce üçünün özetini tek tabloda göster ve onayımı bekle.
```

Ardından Metricool takvimini açın ve üç gönderinin gün, saat ve görselini kendiniz kontrol edin.

Reels konularını seçmekte zorlanıyorsanız [Reels için yapay zeka ile trend analizi](/instagram-reels-yapay-zeka-trend-analizi-icerik-planlama) yazısındaki yöntemi kullanın.

## Meta'nın yayın sınırları neler?

Hangi aracı kullanırsanız kullanın son sınırı Meta koyar:

- **Hesap türü:** Yayın arayüzü yalnızca profesyonel hesaplara açıktır.
- **Görsel biçimi:** Meta'nın arayüzü yalnızca JPEG görseli kabul eder.
- **Carousel:** [Meta'nın rehberine göre](https://developers.facebook.com/docs/instagram-platform/content-publishing/) en çok 20 görsel veya video.
- **Günlük sınır:** Meta'nın rehberi 24 saatte 100 gönderi yazıyor, aynı sayfanın carousel bölümü ve [sınır belgesi](https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/content_publishing_limit) ise 50. Güvenli tarafta kalmak için 50'yi esas alın. Bir işletme takvimi bu sayıya zaten yaklaşmaz.

## Yayından önce neyi kontrol etmelisiniz?

Her gönderiye bir kişi "yayınlanabilir" desin. O kişi şunlara baksın:

- Fiyat, stok ve tarih bugünkü bilgiyle aynı mı?
- Sağlık, kazanç veya kesin sonuç vaadi var mı?
- Görseldeki kişilerin izni ve müziğin kullanım hakkı var mı?
- Metinde müşteri adı, telefon gibi kişisel veri var mı?
- Bağlantı doğru sayfaya gidiyor mu?

Metricool'un ücretsiz planında ayrı bir onay ekranı olmadığı için bu kontrolü gönderi takvime girmeden, sohbette yapın. Yeni kampanyada ve sağlık, finans gibi hassas konularda Claude yalnızca taslak yazsın.

## Ne kadara mal olur, zaman kazandırır mı?

Metricool'un ve Claude'un ücretsiz planlarıyla deneme sıfır lirayla başlar; ChatPlace ücretli plan ister. Masraf, ayda 20 gönderiyi aşınca, birden çok marka yönetince veya Claude'un ücretsiz kullanım sınırı yetmeyince çıkar. Güncel fiyat için iki hizmetin fiyat sayfasına bakın.

Zaman kazancını varsaymayın, ölçün. Aynı sayıda gönderiyi bir hafta elle, bir hafta Claude ile hazırlayın ve şu dört süreyi yazın: taslak, düzeltme, bilgi kontrolü, takvime ekleme. Düzeltme süresi taslakta kazandığınızı geri alıyorsa sorun araçta değil, verdiğiniz marka bilgisindedir.

Bağlayıcılar her sohbette ek token (modelin okuduğu metin parçası) harcar. Bunun faturaya etkisini [Claude MCP token maliyeti ölçümü](/claude-mcp-token-maliyeti-olcum) yazısında anlattım.

## Nereden başlamalı?

Tek marka, üç gönderi ve elle onayla başlayın. İkinci haftanın sonunda sürelere ve düzelttiğiniz hatalara bakıp devam edip etmeyeceğinize karar verin.

Ekibiniz bu akışı kendi kuracaksa [yapay zeka eğitimi](/ai-egitimi) uygulamalı bir başlangıç sunar. Kurulumu birlikte yapmak isterseniz [yapay zeka çözümleri](/hizmetler/yapay-zeka-cozumleri) sayfasına bakın veya [benimle iletişime geçin](/iletisim).
