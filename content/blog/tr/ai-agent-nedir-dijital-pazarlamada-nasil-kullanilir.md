---
title: "AI Agent Nedir? Nasıl Çalışır, İşletmede Ne İşe Yarar?"
slug: "ai-agent-nedir-dijital-pazarlamada-nasil-kullanilir"
description: "AI agent (yapay zeka ajanı), verilen hedefe ulaşmak için adımlarını kendi seçen ve araç kullanan yazılımdır. Farkını, örneklerini ve güvenli başlangıcı okuyun."
date: "2026-04-11"
updatedDate: "2026-12-26"
category: "Yapay Zeka"
tags: ["ai agent", "yapay zeka ajanı", "otomasyon", "dijital pazarlama"]
readTime: "6 dk"
image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=1200&auto=format&fit=crop&q=80"
translationSlug: "what-is-ai-agent-digital-marketing-guide"
faq:
  - question: "AI agent Türkçede ne demek?"
    answer: "AI agent, Türkçede yapay zeka ajanı demektir. Buradaki ajan, sizin adınıza iş yapan yazılım anlamına gelir."
  - question: "ChatGPT bir AI agent mı?"
    answer: "Yalnızca soru cevapladığında sohbet asistanı gibi çalışır. Kendisine araç kullanma izni verilip çok adımlı bir işi yürüttüğünde agent gibi davranır. Belirleyici olan ürünün adı değil, işi nasıl yaptığıdır."
  - question: "AI agent kurmak için yazılım bilmek gerekir mi?"
    answer: "Basit akışlar kodsuz araçlarla kurulabilir. Kendi sisteminize bağlanan, müşteri verisi okuyan ya da işlem yapan bir agent için yazılım ve güvenlik bilgisi gerekir."
  - question: "AI agent çalışanların yerini alır mı?"
    answer: "Tek tek görevleri devralabilir, ama hedefi koymak, istisnaları çözmek ve sonuçtan sorumlu olmak insanda kalmalı. Küçük işletmede ilk amaç, tekrar eden işleri azaltmak olmalı."
  - question: "AI agent hata yaparsa ne olur?"
    answer: "Yetkisi kadar zarar verebilir. Bu yüzden önce yalnızca okuma ve taslak hazırlama izni verin, önceden onaylamadığınız ve geri alınamayan her işlemde insan onayı isteyin ve yapılan işlemleri kaydedin."
---

AI agent (yapay zeka ajanı), verdiğiniz hedefe ulaşmak için hangi adımları atacağına kendisi karar veren ve bu sırada araç kullanan yazılımdır. Chatbot size cevap yazar. AI agent ise siparişi sorgular, kargo durumuna bakar, yanıtı hazırlar ve izin verdiyseniz gönderir.

*20 Eylül 2026'da güncellendi, 26 Aralık 2026'da yeniden yazıldı. Teknik tanımlar Anthropic, Google ve OpenAI belgelerinden kontrol edildi. İşletme örnekleri kurgudur.*

## AI agent, chatbot ve otomasyon arasındaki fark nedir?

Aradaki fark, bir sonraki adıma kimin karar verdiğidir.

| | Kim karar verir? | Örnek: "Kargom nerede?" |
|---|---|---|
| Klasik otomasyon | Önceden yazılmış kural | "Kargo" kelimesini görür, takip bağlantısını gönderir |
| Chatbot | Kullanıcı; bot yalnızca yanıtlar | Kargo süreleri hakkında genel bilgi verir |
| AI agent | Model, izin verilen araçlar içinde | Siparişi bulur, gecikmeyi görür, size özel yanıtı hazırlar |

Anthropic de benzer bir ayrım yapıyor: iş akışlarında adımlar [önceden yazılmış kodla](https://www.anthropic.com/engineering/building-effective-agents) ilerler, agent'ta ise model kendi sürecini ve araç kullanımını yönetir.

Bir ürünün adında "AI agent" geçmesi, adımlarına kendisinin karar verdiğini göstermez. Kural tabanlı otomasyon da işinize yetebilir. Satın almadan önce "Beklenmedik bir durumda sıradaki adımı ne belirliyor?" diye sorun.

## AI agent nasıl çalışır?

Genellikle dört parçadan oluşur; [Google Cloud](https://cloud.google.com/discover/what-are-ai-agents) da model, araç, hafıza ve talimatları sayıyor:

- **Model:** Metni anlayan ve karar veren dil modeli.
- **Talimat:** Hedef, sınırlar ve yapılmaması gerekenler.
- **Araçlar:** Sipariş sistemi, takvim, e-posta ya da arama gibi bağlantılar.
- **Hafıza:** O işte ne yapıldığını ve gereken bilgileri tutan kayıt.

Çalışırken bir döngü izler: hedefi okur, bir adım seçer, aracı kullanır, sonuca bakar, sonra devam eder ya da durur. OpenAI de agent'ları [araçlarla planlama yapıp görev tamamlayan ve adımlar arasında bağlamı koruyan](https://developers.openai.com/api/docs/guides/agents) sistemler olarak anlatıyor.

Zayıf nokta da bu döngüdür. İlk adımdaki yanlış, sonraki adımlara taşınabilir. Anthropic, agent'ların [daha yüksek maliyet ve birikerek büyüyen hata riski](https://www.anthropic.com/engineering/building-effective-agents) taşıdığını söylüyor.

## İşletmede AI agent ne işe yarar? 6 örnek

| Alan | Agent ne yapar? | İnsan ne yapar? |
|---|---|---|
| Müşteri hizmetleri | Siparişi sorgular, yanıt taslağı yazar | İade ve şikayete karar verir |
| Reklam | Haftalık raporu okur, anormal harcamayı işaretler | Bütçeyi değiştirir |
| İçerik | Brief'ten taslak hazırlar, eksik bilgiyi sorar | Doğrular, yayımlar |
| Satış | Gelen formu inceler, uygun görüşme saati önerir | Teklifi verir |
| Muhasebe | Faturayı okur, kategori önerir | Kaydı onaylar |
| E-ticaret | Eksik ürün bilgisini bulur | Doğru bilgiyi girer |

Müşteri hizmetleri tarafını [AI agent ile müşteri hizmetleri](/ai-agent-musteri-hizmetleri-otomasyonu) yazısında, randevu hatırlatmayı [hasta takip sistemleri](/hasta-takip-hatirlatma-ai-agent-kurulumu) yazısında ayrıntılı anlattım.

## Size gerçekten AI agent gerekiyor mu?

Her zaman değil. Anthropic, [mümkün olan en basit çözümle başlamayı](https://www.anthropic.com/engineering/building-effective-agents) ve karmaşıklığı ancak gerektiğinde artırmayı öneriyor.

- **Adımlar hep aynıysa:** Klasik otomasyon yeterlidir. Genellikle daha ucuz ve daha öngörülebilirdir.
- **Tek bir metin gerekiyorsa:** İyi yazılmış bir [prompt](/prompt-muhendisligi-ile-para-kazanma) işi görür.
- **Adımlar duruma göre değişiyorsa:** AI agent'ı düşünün.
- **Hata pahalı ve geri alınamazsa:** Agent yalnızca öneri hazırlasın, işlemi insan yapsın.

## İlk AI agent nasıl kurulur? 5 adım

1. **Tek bir iş seçin.** Sık tekrarlanan, sonucu kolay kontrol edilen bir iş olsun. "Kargo sorularına yanıt taslağı" iyi bir başlangıçtır, "müşteri hizmetlerini yönetsin" değildir.
2. **Bugünkü durumu ölçün.** Bir hafta boyunca işin kaç dakika sürdüğünü ve hataları not edin.
3. **Yetkiyi dar tutun.** Önce yalnızca okuma ve taslak izni verin. Okuma iznini de işin gerektirdiği alanlarla sınırlayın; sipariş bilgisi paylaşmadan önce müşterinin kimliğini doğrulayın.
4. **Gerçek örneklerle deneyin.** Kişisel bilgilerini çıkardığınız 20-30 eski talebi verin, sonuçları tek tek kontrol edin.
5. **Karşılaştırın.** Düzeltmeye harcadığınız süreyi de sayın. Toplam süre azalmıyorsa işi daraltın ya da vazgeçin.

Reklam hesabına bağlanacaksanız önce deneme hesabı kullanın. [Google Ads API kılavuzu](https://developers.google.com/google-ads/api/docs/best-practices/overview) da geliştirme sırasında test hesaplarını öneriyor.

### Yetkiyi hangi sırayla artırmalısınız?

| Aşama | Agent'ın yetkisi | Örnek |
|---|---|---|
| 1 | Yalnızca okur | Haftalık raporu özetler |
| 2 | Taslak hazırlar | Yanıtı yazar, siz gönderirsiniz |
| 3 | Geri alınabilir işlem yapar | Talebe etiket ekler |
| 4 | Sınır içinde işlem yapar | Önceden onayladığınız hazır yanıtı kargo sorusuna gönderir |

Bütçe değiştirmek, iade yapmak, toplu mesaj göndermek ve kayıt silmek için her aşamada **insan onayı** isteyin.

## Maliyeti nasıl hesaplarsınız?

Aylık abonelik tek başına maliyeti göstermez. Şu hesap daha doğrudur:

`Kabul edilen görev başı maliyet = (model + araçlar + kurulum payı + kontrol süresinin maliyeti + hata maliyeti) / kabul edilen iş sayısı`

Bunu bugünkü maliyetinizle karşılaştırın. Agent'ı nerede çalıştıracağınız da hesabı etkiler; seçenekler için [VPS mi kendi sunucum mu](/ai-agent-vps-kendi-sunucu-karsilastirmasi) yazısına, adımlar için [VPS'te n8n ve AI agent kurulumu](/vps-ai-agent-n8n-kurulumu) rehberine bakın.

## Riskler ve KVKK

- **Kişisel veri:** Müşteri adı, telefonu ve yazışması kişisel veridir. KVKK'nın [üretken yapay zeka rehberi](https://www.kvkk.gov.tr/Icerik/8547/uretken-yapay-zeka-ve-kisisel-verilerin-korunmasi-rehberi-15-soruda) resmi bir başlangıç noktasıdır; kendi durumunuz için hukuk danışmanınıza sorun. Verinin hangi sağlayıcıya ve hangi ülkeye gittiğini de kontrol edin.
- **Gizli talimat:** Agent'ın okuduğu bir e-posta ya da web sayfası, onu yönlendirmeye çalışan metin içerebilir. Dışarıdan gelen metin okuyan bir agent'a geniş yetki vermeyin.
- **Kayıt eksikliği:** Neyi, ne zaman, hangi veriye göre yaptığını göremiyorsanız hatayı bulamazsınız.
- **Sorumluluk:** Her agent'ın sonucundan sorumlu bir kişi belirleyin. Daha kapsamlı bir çerçeve için [NIST'in yapay zeka risk yönetimi çerçevesini](https://www.nist.gov/itl/ai-risk-management-framework) inceleyebilirsiniz.

## Rehberden uygulamaya

Bugün tek bir şey yapacaksanız, ekibinizin haftada en az on kez yaptığı üç işi yazın. İçlerinden hatası en kolay düzeltilen, ilk agent adayınızdır.

Bu akışı ekibinizle kurmayı öğrenmek isterseniz [yapay zeka eğitimi](/ai-egitimi) sayfasına, kurulumun sizin için yapılmasını isterseniz [yapay zeka otomasyon hizmeti](/hizmetler/yapay-zeka-cozumleri) sayfasına bakın ya da [iletişime geçin](/iletisim).

**Kaynaklar:**
- [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [OpenAI, Agents](https://developers.openai.com/api/docs/guides/agents)
- [Google Cloud, What is an AI agent?](https://cloud.google.com/discover/what-are-ai-agents)
- [KVKK, Üretken Yapay Zeka ve Kişisel Verilerin Korunması Rehberi](https://www.kvkk.gov.tr/Icerik/8547/uretken-yapay-zeka-ve-kisisel-verilerin-korunmasi-rehberi-15-soruda)
