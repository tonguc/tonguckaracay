---
title: "Prompt Mühendisliği Nedir? Ne İş Yapar, Nasıl Kazandırır?"
slug: "prompt-muhendisligi-ile-para-kazanma"
description: "Prompt mühendisliği, yapay zekaya verilen talimatı tasarlayıp test etme işidir. Ne iş yaptığını, nasıl öğrenileceğini ve gelire nasıl dönüşebileceğini okuyun."
date: "2026-04-11"
updatedDate: "2026-12-26"
category: "Yapay Zeka"
tags: ["prompt mühendisliği", "prompt yazma", "yapay zeka", "freelance"]
readTime: "5 dk"
image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&auto=format&fit=crop&q=80"
translationSlug: "ai-prompt-engineering-ways-to-make-money"
faq:
  - question: "Prompt ne demek?"
    answer: "Prompt, yapay zeka modeline verdiğiniz girdidir. Çoğunlukla yazılı bir soru ya da talimattır; görsel veya ses de olabilir. Türkçede istem ya da komut da denir."
  - question: "Prompt mühendisi olmak için yazılım bilmek şart mı?"
    answer: "Sohbet araçlarıyla çalışmak için şart değil. Prompt'u bir uygulamanın içinde çalıştıracak ya da testleri otomatikleştirecekseniz temel programlama ve API bilgisi gerekir."
  - question: "Prompt mühendisi maaşı ne kadar?"
    answer: "Bu yazıda rakam vermiyorum, çünkü gelir; role, şirkete, deneyime ve ek becerilere göre çok değişir. Güncel ilanlara prompt kelimesiyle bakın ve ilanın istediği diğer becerileri de not edin."
  - question: "Prompt mühendisliği eğitimi almak gerekir mi?"
    answer: "Başlamak için gerekmez. OpenAI, Anthropic ve Google'ın prompt kılavuzları herkese açık. Eğitim, işinize özel bir akış kurmak ya da ekibinizi birlikte ilerletmek istediğinizde anlam kazanır."
  - question: "Hazır prompt satarak para kazanılır mı?"
    answer: "Mümkün, ama tek başına bir prompt kolayca kopyalanır. Kullanım kılavuzu, örnekler ve güncelleme içeren, belirli bir işe odaklı paketlerin değerini anlatmak daha kolaydır."
---

Prompt mühendisliği, yapay zeka modeline verilen talimatı tasarlama, deneme ve iyileştirme işidir. Amaç tek bir iyi cevap almak değil, aynı işte her seferinde kullanılabilir sonuç almaktır. OpenAI de bunu, modelin [isteklerinizi tutarlı biçimde karşılayan içerik üretmesi için etkili talimat yazma süreci](https://developers.openai.com/api/docs/guides/prompt-engineering) olarak tanımlıyor.

*26 Aralık 2026'da yeniden yazıldı. Şablondaki teknikler OpenAI, Anthropic ve Google'ın resmi kılavuzlarıyla karşılaştırıldı. İş adımları ve öğrenme planı benim önerim; örnekler kurgu.*

## Prompt nedir, iyi bir prompt neye benzer?

Prompt, modele verdiğiniz girdidir. "Blog yazısı yaz" da bir prompt'tur, ama neredeyse her kararı modele bırakır.

| Zayıf | Güçlü |
|---|---|
| "Ürün açıklaması yaz." | "Aşağıdaki bilgilerle 80 kelimelik ürün açıklaması yaz. Okuyan, ilk kez bambu kesme tahtası alan biri. İlk cümlede ölçüyü ve kullanım alanını söyle. Listede olmayan özellik ekleme." |
| "Bu yorumu yanıtla." | "Bu müşteri yorumuna en fazla üç cümleyle yanıt yaz. Önce sorunu kendi kelimelerinle özetle. İade sözü verme; destek hattına yönlendir." |

Güçlü olanlar daha uzun olduğu için değil, kararları netleştirdiği için işe yarar: kime, ne kadar, hangi bilgiyle, neyi yapmadan.

## Prompt mühendisi ne iş yapar?

Yazmak işin yalnızca bir parçasıdır. Tipik bir iş şöyle ilerler:

1. **İşi tanımlar.** Çıktıyı kim, nerede kullanacak? Hangi hata kabul edilemez?
2. **Örnek toplar.** Gerçek girdilerden küçük bir test grubu kurar; kolay ve zor durumları birlikte seçer.
3. **İlk prompt'u yazar.** Talimat, bağlam, örnek ve çıktı biçimini belirler.
4. **Aynı örneklerle dener.** Sonuçları önceden yazılmış ölçütlere göre puanlar.
5. **Bir seferde tek şeyi değiştirir.** Neyin işe yaradığını ancak böyle görür.
6. **Belgeler ve izler.** Sürümü, tarihi ve modeli not eder; model değişince testi tekrarlar.

Dördüncü adım prompt mühendisliğini "iyi soru sormaktan" ayırır. OpenAI, model çıktısının [her seferinde aynı olmadığını](https://developers.openai.com/api/docs/guides/prompt-engineering) hatırlatıyor. Bu yüzden tek bir güzel cevap, prompt'un iyi olduğunu kanıtlamaz.

## Prompt nasıl yazılır? Dört parçalı şablon

```
GÖREV
Ne yapılacak? Tek cümle.

BAĞLAM
Kim okuyacak, nerede, neden?

ÖRNEK
İstenen sonuca benzer
3-5 örnek.

KURALLAR
Uzunluk, biçim, yasaklar.
Bilmiyorsan "bilgi yok" yaz.
```

Bu parçalar resmi kılavuzlarda da öne çıkıyor:

- **Açık olun.** Anthropic'in önerdiği sınama basit: prompt'u konuyu bilmeyen bir iş arkadaşınıza gösterin. [Onun kafası karışıyorsa modelin de karışır](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).
- **Nedenini söyleyin.** "Kısa yaz" yerine "telefonda okunacak, kısa yaz" deyin.
- **Örnek verin.** Google, prompt'lara [her zaman birkaç örnek eklemeyi](https://aistudio.google.com/docs/prompting-strategies) öneriyor. Anthropic en iyi sonuç için 3-5 örnek diyor.
- **Tekrar deneyin.** Google, prompt mühendisliğinin [yinelemeli bir süreç](https://aistudio.google.com/docs/prompting-strategies) olduğunu söylüyor. OpenAI de prompt'ları geliştirirken sonucu testlerle izlemeyi öneriyor.

## Prompt mühendisliği bir meslek mi?

İş ilanlarına bakarken iki durumu ayırın:

- **Unvanı prompt mühendisi olan roller.** Yapay zekayı ürününün içinde kullanan ekiplerde görülebilir. Bu ilanlarda yazılım, veri ve test bilgisinin de istenip istenmediğine bakın.
- **Prompt becerisi isteyen başka roller.** Pazarlama, müşteri hizmetleri, içerik ya da ürün yönetimi ilanında bir madde olarak geçebilir.

Mesleğin on yıl sonra bu adla kalıp kalmayacağını kimse bilemez. Daha güvenli yol, prompt becerisini zaten bildiğiniz bir alana eklemektir. Muhasebe bilen ve yapay zekayla fatura sınıflandırmayı test edebilen biri, yalnızca prompt yazan birine göre işverene daha somut bir değer gösterebilir.

## Prompt mühendisliği nasıl öğrenilir?

Dört haftalık, ücretsiz bir başlangıç:

| Hafta | Yapılacak | Elinizde kalan |
|---|---|---|
| 1 | OpenAI, Anthropic ve Google kılavuzlarını okuyun | Kendi şablonunuz |
| 2 | İşinizden tek bir görev seçin, 10 örnek girdi toplayın | Test grubu |
| 3 | İki farklı prompt'u aynı 10 örnekte deneyin | Karşılaştırma tablosu |
| 4 | Kazananı belgeleyin, bir arkadaşınıza kullandırın | Portföy örneği |

Örnek girdilerde müşteri adı, telefon ya da sağlık bilgisi kullanmayın.

## Prompt mühendisliğiyle nasıl para kazanılır?

Müşteri prompt'a değil, çözülen işe ödeme yapar. "Prompt yazarım" yerine tek bir işi hedefleyin.

| Yol | Ne satarsınız? | Kime uygun? |
|---|---|---|
| Serbest çalışma | Belirli bir iş için test edilmiş prompt seti | Bir sektörü iyi bilenlere |
| Danışmanlık | İş akışının kurulması ve ekibe devri | Süreç tasarlayabilenlere |
| Eğitim | Ekibin kendi işleri üzerinde çalıştığı atölye | Anlatmayı sevenlere |
| Dijital ürün | Kılavuzlu ve güncellenen şablon paketi | Kitlesi olanlara |
| Maaşlı iş | Mevcut rolünüze eklenen beceri | Bir ekipte çalışanlara |

### İlk teklifinizi nasıl hazırlarsınız?

- **Dar bir iş seçin.** Örneğin "emlak ilanı metni" ya da "iade taleplerinin sınıflandırılması".
- **Örnek çalışma yapın.** Müşteriniz yoksa uydurma verilerle çalışın ve bunu açıkça yazın.
- **Kabul ölçütünü baştan yazın.** "20 örnekten en az 18'i düzeltilmeden kullanılabilmeli" gibi.
- **Fiyata test ve bakımı ekleyin.** Hazırlık, deneme, belgeleme ve model değiştiğinde güncelleme de iştir.

"Ayda şu kadar kazanırsınız" diyen kurslara ve paketlere mesafeli durun. Gelir; seçtiğiniz işe, tecrübenize ve müşteri bulma becerinize bağlıdır.

## Sık yapılan hatalar

- **Tek denemeyle karar vermek.** En az birkaç farklı girdiyle deneyin.
- **Her şeyi tek prompt'a yığmak.** Uzun işi adımlara bölün.
- **Cevabı doğrulamadan kullanmak.** Rakam, tarih ve kaynakları kendiniz kontrol edin.
- **Hassas veri yapıştırmak.** Önce aracın veri kullanım koşullarını okuyun.
- **Prompt'u her modele aynen taşımak.** Model değişince aynı örneklerle yeniden deneyin.

## Sıradaki adım

Hangi aracı seçeceğinizden emin değilseniz [yapay zeka araçlarını seçme rehberine](/yapay-zeka-araclari-ve-kullanim-alanlari) bakın. Gerçek bir iş üzerinde denemek isterseniz [ChatGPT ile ürün açıklaması yazma](/chatgpt-ile-e-ticaret-urun-aciklamasi-yazma) iyi bir başlangıçtır.

Ekibinizle kendi işleriniz üzerinde çalışmak isterseniz [yapay zeka eğitimi](/ai-egitimi) sayfasını inceleyin veya [iletişime geçin](/iletisim).

**Kaynaklar:**
- [OpenAI, Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering)
- [Anthropic, Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Google, Prompt design strategies](https://aistudio.google.com/docs/prompting-strategies)
