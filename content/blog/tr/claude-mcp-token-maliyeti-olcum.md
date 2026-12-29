---
title: "Claude MCP Token Maliyeti: Gerçek Ölçüm ve Optimizasyon"
slug: "claude-mcp-token-maliyeti-olcum"
description: "Claude MCP entegrasyonunda token maliyeti hangi katmanlardan oluşur, nasıl ölçülür ve nasıl düşürülür? Hesaplama şablonları ve optimizasyon teknikleri."
date: "2026-10-01"
updatedDate: "2026-12-13"
category: "Yapay Zeka"
tags: ["claude", "mcp", "token maliyeti", "ai optimizasyon"]
readTime: "11 dk"
featured: false
image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1200&auto=format&fit=crop&q=80"
translationSlug: "claude-mcp-integration-token-cost-comparison-chart"
faq:
  - question: "Claude MCP entegrasyonunda token maliyeti nasıl hesaplanır?"
    answer: "Maliyet; sistem promptu, bağlam verisi, MCP sunucu yanıtları ve model çıktısı olmak üzere dört kalemin toplam token sayısının, kullandığınız modelin input ve output birim fiyatıyla çarpılmasıyla bulunur. Birim fiyatlar sık değiştiği için hesap yapmadan önce Anthropic'in resmi fiyat sayfasını kontrol edin."
  - question: "MCP kullanırken token tüketimini nasıl optimize edebilirim?"
    answer: "En etkili yöntemler bağlamı filtrelemek, MCP sunucusundan yalnızca gerekli alanları döndürmek, yanıt uzunluğunu max_tokens ile sınırlamak ve tekrar eden statik içerikte prompt caching kullanmaktır. Tasarruf miktarı kurulumunuza göre değişir, bu yüzden değişiklikten önce ve sonra kendi token kayıtlarınızı karşılaştırın."
  - question: "Hangi Claude modeli MCP için en uygun maliyete sahip?"
    answer: "Genel kural olarak küçük model basit ve yüksek hacimli işlerde, orta ve büyük modeller ise karmaşık analiz ve çok adımlı planlamada tercih edilir. Model seçimini sabit bir listeyle değil, görevin zorluğu ve kabul edilebilir hata oranıyla yapın; güncel model adları ve fiyatlar için resmi Anthropic dokümanlarına bakın."
  - question: "MCP sunucu yanıtları token maliyetine nasıl etki eder?"
    answer: "Veritabanı sorgusu veya API çağrısı ham haliyle döndüğünde, JSON içindeki gereksiz alanlar input token sayısını hızla şişirir. Sunucu tarafında alanları filtrelemek, sonuçları sayfalamak ve uzun veriyi önceden özetlemek bu yükü belirgin biçimde azaltır."
  - question: "Günlük kaç istekte Claude MCP maliyeti kabul edilebilir olur?"
    answer: "Kabul edilebilir seviye, istek başına maliyeti ve o istekten elde ettiğiniz değeri karşılaştırmanıza bağlıdır; evrensel bir eşik yoktur. Kendi istek başı maliyetinizi ölçüp müşteri başına gelir veya çalışan saati tasarrufuyla kıyaslamak en doğru yöntemdir."
  - question: "Claude MCP token maliyetini gerçek zamanlı nasıl izlerim?"
    answer: "Her API yanıtındaki usage alanından input ve output token sayılarını okuyup bir veritabanına kaydedebilir, bu kayıtlardan günlük maliyet özeti çıkarabilirsiniz. Bir panelle görselleştirip belirlediğiniz eşik aşıldığında Slack veya e-posta uyarısı göndermek, sonsuz döngü gibi hataları erken yakalamanızı sağlar."
  - question: "MCP entegrasyonunda hangi hatalar token israfına neden olur?"
    answer: "En yaygın hatalar tüm konuşma geçmişini her istekte göndermek, aynı sistem talimatını önbelleğe almadan tekrarlamak, basit işler için gereksiz büyük model kullanmak, çıktı limiti koymamak ve hatalı format yüzünden istekleri tekrar etmektir. Bunların hepsi kayıt altına alınan token verisiyle kolayca tespit edilir."
  - question: "Claude MCP ile GPT-4 API maliyeti nasıl karşılaştırılır?"
    answer: "Aynı görev için ortalama input ve output token sayınızı ölçüp her iki sağlayıcının güncel birim fiyatlarıyla çarpmak adil bir kıyas verir. Fiyatlar sık güncellendiği için resmi sayfalara bakın; ayrıntılı bir kıyas için [Claude ve GPT-4 token maliyet karşılaştırması](/claude-gpt-4-token-maliyet-karsilastirmasi) yazımıza göz atabilirsiniz."
---
Claude MCP entegrasyonunda token maliyeti dört kalemden oluşur: sistem promptu, bağlam verisi, MCP sunucu yanıtları ve model çıktısı. Bu kalemlerin toplam token sayısı, kullandığınız modelin input ve output birim fiyatıyla çarpılarak istek başına maliyeti verir; en büyük tasarruf genellikle sunucu yanıtlarını ve bağlamı küçültmekten gelir.

## Claude MCP Token Maliyeti Hangi Katmanlardan Oluşur?

1. **Sistem promptu:** Her istekte gönderilen temel talimat, MCP araç tanımları ve kullanılabilir araçların listesi. Bu bölüm sabittir ve önbelleğe alınabilir.

2. **Bağlam verisi:** Geçmiş mesajlar, kullanıcı profili veya ürün özeti gibi her istekte değişen veriler. Gereksiz geçmişi göndermek en sık yapılan hatadır.

3. **MCP sunucu yanıtı:** Veritabanı sorgusu, API çağrısı veya dosya okumasından dönen ham veri. Filtrelenmediğinde input token sayısının en büyük kalemi olur.

4. **Model çıktısı:** Claude'un ürettiği yanıt. Output tokenleri genellikle input tokenlerinden daha pahalıdır, bu yüzden yanıt uzunluğunu kontrol etmek önemlidir.

5. **Hata ve tekrar denemeleri:** Zaman aşımı, format hatası veya yanlış çıktı yüzünden tekrarlanan istekler görünmeyen bir maliyet yaratır. İyi hata yönetimi bu kalemi küçültür.

## Hazır Token Hesaplama Şablonları

### Temel Maliyet Formülü

```
Tek İstek Maliyeti =
  (Input Token × Input Birim Fiyatı) +
  (Output Token × Output Birim Fiyatı)

Input Token =
  Sistem Promptu + Bağlam Verisi + MCP Sunucu Yanıtı

Aylık Maliyet =
  Tek İstek Maliyeti × Günlük İstek Sayısı × 30
```

Birim fiyatlar sık güncellendiği için formüle girmeden önce Anthropic'in resmi fiyat sayfasından güncel değerleri alın.

### Örnek Hesap: Müşteri Destek Botu

Aşağıdaki rakamlar yalnızca hesabın nasıl yapıldığını göstermek için seçilmiş **örnek varsayımlardır**; gerçek değerler değildir.

```
Varsayımlar:
- Input birim fiyatı: 1.000.000 tokenda 3 USD (örnek)
- Output birim fiyatı: 1.000.000 tokenda 15 USD (örnek)
- Sistem promptu: 400 token
- Bağlam (son birkaç mesaj): 800 token
- MCP sunucu yanıtı (ürün verisi): 1.200 token
- Model yanıtı: 600 token
- Günlük istek: 300

Hesap:
Input = 400 + 800 + 1.200 = 2.400 token
Input maliyeti  = 2.400 × 3 / 1.000.000  = 0,0072 USD
Output maliyeti = 600 × 15 / 1.000.000   = 0,0090 USD
İstek başı      = 0,0162 USD
Günlük          = 0,0162 × 300           = 4,86 USD
Aylık           = 4,86 × 30              = 145,80 USD
```

Aynı şablona kendi ölçtüğünüz token sayılarını ve güncel fiyatları yazarak kendi bütçenizi çıkarabilirsiniz. Optimizasyonun etkisini görmek için bağlamı ve sunucu yanıtını küçülttüğünüzde aynı hesabı yeniden yapın.

## Hazır Token Optimizasyon Promptları

### Genel Kullanım: Kısa ve Odaklı Yanıt

```
Sen bir e-ticaret müşteri destek asistanısın. Kurallar:
- Yanıtını en fazla 3 cümleyle sınırla
- Sadece sorulan soruya cevap ver, ek bilgi ekleme
- Ürün önerisi istenmediği sürece katalog aramasına gitme

Müşteri sorusu: {kullanici_mesaji}
```

### SEO İçin: Yapılandırılmış Çıktı

```
Anahtar kelime: {anahtar_kelime}
Rakip URL'ler: {rakip_listesi}

Çıktı formatı (yalnızca JSON, açıklama ekleme):
{
  "meta_title": "50-60 karakter",
  "meta_description": "150-160 karakter",
  "h2_basliklar": ["başlık1", "başlık2", "başlık3"],
  "ana_noktalar": ["nokta1", "nokta2", "nokta3"]
}
```

Yapılandırılmış format, serbest metin yanıta göre gereksiz giriş ve kapanış cümlelerini ortadan kaldırarak output token sayısını azaltır.

### E-Ticaret İçin: Toplu Ürün Açıklaması

```
Ürün listesi (CSV):
{urun_adi},{kategori},{ozellikler}

Her ürün için 2 cümle yaz:
1. Cümle: Ana faydası (en fazla 20 kelime)
2. Cümle: Teknik özellik (en fazla 15 kelime)

Format: [Ürün Adı]: [Cümle 1] [Cümle 2]
Her ürünü bu formatta yaz, ek açıklama yapma.
```

Birden fazla ürünü tek istekte işlemek, her ürün için sistem promptunu yeniden göndermekten daha ucuzdur. Ürün açıklaması üretimi için [ChatGPT ile e-ticaret ürün açıklaması yazma](/chatgpt-ile-e-ticaret-urun-aciklamasi-yazma) yazımıza da bakabilirsiniz.

## Model Seçimi ve Maliyet İlişkisi

Anthropic modelleri genel olarak üç sınıfa ayrılır: hızlı ve ucuz küçük modeller, dengeli orta modeller ve pahalı büyük modeller. Model adları ve fiyatları sık değiştiği için güncel listeyi ve birim fiyatları resmi dokümandan kontrol edin.

| Model Sınıfı | Tipik Kullanım | Maliyet Eğilimi |
|--------------|----------------|-----------------|
| Küçük ve hızlı | Basit sorular, veri çıkarma, formatlama, kategorileme | En düşük |
| Orta, dengeli | İçerik üretimi, kod yazımı, çok aşamalı sohbet | Orta |
| Büyük, güçlü | Karmaşık analiz, çok adımlı planlama, yüksek doğruluk gerektiren işler | En yüksek |

### Hangi Model Ne Zaman Kullanılmalı?

**Küçük model, yüksek hacimli basit işlerde:**
- Sık sorulan sorulara ve sipariş durumu sorgularına yanıt
- JSON veya CSV dönüşümü, metin temizleme
- Ürün etiketleme, duygu analizi, spam tespiti
- HTML'den bilgi çekme ve log ayrıştırma

**Orta model, standart otomasyonlarda:**
- Blog taslağı, ürün açıklaması, sosyal medya metni
- Kod üretimi ve hata ayıklama
- Rakip içerik incelemesi ve performans özeti
- Bağlam takibi gereken çok aşamalı sohbetler

**Büyük model, kritik ve karmaşık işlerde:**
- Pazarlama veya SEO stratejisi tasarımı
- Birden fazla veri kaynağını birleştiren analiz
- Büyük kod tabanı üzerinde mimari kararlar
- Hata maliyetinin yüksek olduğu içerikler

Pratik bir yöntem model cascading'dir: istekleri önce küçük modele verin, yalnızca düşük güven skoru veya karmaşık sınıflandırma çıkan istekleri daha büyük modele yönlendirin. Bu yaklaşım, her isteği büyük modelle işlemeye göre maliyeti düşürür; gerçek etkiyi kendi trafiğinizde ölçmeniz gerekir. Bu konuda [Claude ve GPT-4 token maliyet karşılaştırması](/claude-gpt-4-token-maliyet-karsilastirmasi) yazısı da yardımcı olur.

## MCP Sunucu Yanıtlarını Optimize Etme

MCP entegrasyonunda en büyük token tüketicisi genellikle harici veri kaynaklarından dönen yanıtlardır. Yüzlerce satırlık bir sorgu sonucu JSON olarak gönderildiğinde input token sayısı hızla büyür.

### Sunucu Tarafında Filtreleme

Kötü yaklaşım, tüm alanları ve tüm satırları olduğu gibi döndürmektir:

```python
@server.call_tool()
async def get_products(category: str):
    products = await db.query(
        "SELECT * FROM products WHERE category = ?", category
    )
    return products  # tüm alanlar, tüm satırlar
```

İyi yaklaşım, yalnızca gerekli alanları ve sınırlı sayıda sonucu döndürmektir. Depo konumu, tedarikçi kimliği ve iç notlar gibi alanlar modelin yanıtı için gerekli değilse her istekte token harcatmanın anlamı yoktur:

```python
@server.call_tool()
async def get_products(category: str):
    products = await db.query(
        "SELECT id, name, price, stock FROM products "
        "WHERE category = ? AND stock > 0 LIMIT 20",
        category,
    )
    return products  # yalnızca gerekli alanlar, sınırlı satır
```

### Prompt Caching

Anthropic'in prompt caching özelliği, sık tekrarlanan input bloklarını önbelleğe alarak bu bölümlerin maliyetini düşürür. Sistem promptu, MCP araç tanımları ve değişmeyen statik veri önbelleğe alınmaya en uygun adaylardır. Önbellek fiyatlandırması ve minimum token koşulları değişebildiği için resmi dokümana bakın.

```python
response = client.messages.create(
    model="MODEL_ADI",  # güncel model adını resmi dokümandan alın
    max_tokens=1024,
    system=[
        {
            "type": "text",
            "text": "Sen bir e-ticaret asistanısın...",
            "cache_control": {"type": "ephemeral"},
        }
    ],
    messages=[...],
)
```

## Bağlam Penceresi Yönetimi

Geçmiş mesajlar ve kullanıcı verisi, input token sayısının önemli bir bölümünü oluşturabilir.

### Kayan Pencere Stratejisi

```python
# Kötü: tüm konuşma geçmişi
conversation_history = [...]  # onlarca mesaj

# İyi: son mesajlar + kısa özet
recent_messages = conversation_history[-10:]
summary = "Önceki konuşma: Kullanıcı ürün karşılaştırması sordu, bir ürün önerildi."
```

Eski mesajları tamamen göndermek yerine kısa bir özetle değiştirmek, hem token sayısını hem de modelin dikkatini dağıtan gürültüyü azaltır.

### Bağlama Göre Veri Seçimi

```python
# Kötü: tüm kullanıcı profili
user_profile = {
    "id": 98234,
    "all_orders": [...],
    "all_reviews": [...],
    "browsing_history": [...],
}

# İyi: isteğe uygun parçalar
relevant_context = {
    "recent_orders": user_profile["all_orders"][-3:],
    "preferences": extract_preferences(user_profile),
    "last_viewed": user_profile["browsing_history"][-5:],
}
```

Aynı ilke içerik üretiminde de geçerlidir. Örneğin sosyal medya içerik takvimi otomasyonunda modele tüm geçmiş paylaşımları vermek yerine yalnızca yakın dönemi ve en iyi performans gösterenleri vermek hem maliyeti hem gürültüyü düşürür. Konunun uygulamalı örneği için [Claude MCP ile Instagram içerik takvimi otomasyonu](/claude-mcp-instagram-icerik-takvimi-otomasyonu) yazısına bakabilirsiniz.

## Gerçek Zamanlı Token Takip Sistemi

Token maliyetini kontrol altında tutmanın tek yolu ölçmektir. Üç adımda basit bir takip sistemi kurabilirsiniz.

### 1. API Yanıtındaki Kullanım Bilgisini Kaydedin

```python
import anthropic

client = anthropic.Anthropic(api_key="...")

response = client.messages.create(
    model="MODEL_ADI",
    max_tokens=1024,
    messages=[...],
)

usage = response.usage
print(f"Input tokens: {usage.input_tokens}")
print(f"Output tokens: {usage.output_tokens}")

# Birim fiyatları resmi fiyat sayfasından alıp yapılandırma dosyasında tutun
cost = (
    usage.input_tokens * INPUT_PRICE_PER_TOKEN
    + usage.output_tokens * OUTPUT_PRICE_PER_TOKEN
)

await db.execute(
    "INSERT INTO token_usage "
    "(timestamp, user_id, input_tokens, output_tokens, model, cost) "
    "VALUES (?, ?, ?, ?, ?, ?)",
    datetime.now(), user_id, usage.input_tokens,
    usage.output_tokens, "model-adi", cost,
)
```

### 2. Günlük Özet Sorgusu

```sql
SELECT
    DATE(timestamp) AS date,
    COUNT(*) AS total_requests,
    SUM(input_tokens) AS total_input,
    SUM(output_tokens) AS total_output,
    SUM(cost) AS daily_cost,
    AVG(cost) AS avg_cost_per_request
FROM token_usage
WHERE timestamp >= DATE('now', '-7 days')
GROUP BY DATE(timestamp)
ORDER BY date DESC;
```

Bu çıktıyı Grafana veya Metabase gibi bir araçla görselleştirerek günlük maliyet çizgisini, saat bazında istek dağılımını ve kullanıcı başına ortalama token tüketimini izleyebilirsiniz.

### 3. Eşik Uyarısı

```python
async def check_hourly_cost():
    last_hour_cost = await db.query(
        "SELECT SUM(cost) FROM token_usage "
        "WHERE timestamp >= DATETIME('now', '-1 hour')"
    )

    if last_hour_cost > HOURLY_COST_THRESHOLD:
        await send_slack_alert(
            f"Token maliyeti eşiği aştı: {last_hour_cost:.2f} USD"
        )
```

Eşiği kendi ortalama kullanımınıza göre belirleyin. Sonsuz döngüye giren bir prompt gibi hatalar bu uyarı sayesinde saatler yerine dakikalar içinde fark edilir. Kullanım verisi biriktikçe hangi isteklerin pahalı olduğunu görür, optimizasyon çabanızı doğru yere yöneltirsiniz.

## Token Optimizasyonu İçin Kontrol Listesi

1. Tüm isteklerin input ve output token sayısını kaydedin.
2. En çok token tüketen isteği bulun; çoğu zaman bu MCP sunucu yanıtıdır.
3. Sunucu tarafında alanları ve satırları filtreleyin.
4. Sistem promptu ve araç tanımlarında prompt caching kullanın.
5. Konuşma geçmişini kayan pencere ve özetle sınırlayın.
6. Her istek türü için `max_tokens` değerini ayarlayın.
7. Basit işleri küçük modele, karmaşık işleri büyük modele yönlendirin.
8. Her değişiklikten sonra kendi verinizle önce ve sonrayı karşılaştırın.

MCP kurulumlarını AI agent mimarisiyle birlikte düşünüyorsanız [AI agent nedir ve dijital pazarlamada nasıl kullanılır](/ai-agent-nedir-dijital-pazarlamada-nasil-kullanilir) yazısı genel çerçeveyi verir. Müşteri hizmetleri tarafında maliyeti ve otomasyonu birlikte ele almak için [AI agent ile müşteri hizmetleri otomasyonu](/ai-agent-musteri-hizmetleri-otomasyonu) yazısına bakabilirsiniz.

Kendi MCP kurulumunuzun token maliyetini ölçmek, hangi modeli nerede kullanacağınıza karar vermek ve bütçeyi öngörülebilir hale getirmek için [iletişim](/iletisim) sayfasından bana ulaşabilirsiniz.