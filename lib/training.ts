/** AI eğitim paketlerinin kısa bilgileri: ana sayfa ile /ai-egitimi ve /en/ai-training kartları buradan beslenir. `result`: eğitim sonunda ne yapabileceği. */
export const trainingPackages = [
  { id: "ofis", title: "Hızlı Ofis", hours: 4, result: "Teklif, sunum ve raporlarınızı yapay zekayla hazırlarsınız.", who: "Masa başı işleri çok zaman alanlar için", items: ["Teklif, sunum ve e-posta", "Rakip araştırması", "Excel raporu ve faturadan tablo"] },
  { id: "icerik", title: "İçerik Stüdyosu", hours: 6, result: "Paylaşımlarınızı görseli ve videosuyla kendiniz üretirsiniz.", who: "Hesabını kendi yönetenler için", items: ["Aylık sosyal medya planı", "Ürün fotoğrafı ve reklam görseli", "Tanıtım videosu ve Reels"] },
  { id: "otomasyon", title: "Dijital Asistan", hours: 6, result: "Müşteri sorularına yanıt hazırlayan bir asistan kurarsınız.", who: "Aynı soruları yanıtlayan ekipler için", items: ["WhatsApp yanıtları", "Şirketinizi bilen asistan", "Tekrarlanan işlerin otomasyonu"] },
  { id: "web", title: "Web Atölyesi", hours: 8, result: "Kendi sitenizi kurar, güncellemesini de kendiniz yaparsınız.", who: "Sitesini kendisi yapmak isteyenler için", items: ["Web sitesi ve Telegram'dan güncelleme", "Google'da ve ChatGPT'de bulunma", "Kod bilmeden küçük uygulama"] },
];

/** EN paketler: süreler TR ile aynı, metin ve örnekler uluslararası okura göre özgün (ROADMAP R-44). id'ler görselleri eşler. */
export const trainingPackagesEn = [
  { id: "ofis", title: "Office Essentials", hours: 4, result: "Draft proposals, slides and reports with AI.", who: "For people buried in documents and email", items: ["Proposals, slides and email", "Competitor research", "Spreadsheet reports from invoices"] },
  { id: "icerik", title: "Content Studio", hours: 6, result: "Plan and produce your own posts, images and short video.", who: "For teams running their own channels", items: ["A month of social posts", "Product photos and ad creative", "Promo video and Reels"] },
  { id: "otomasyon", title: "AI Assistant", hours: 6, result: "Build an assistant that drafts replies for you.", who: "For teams answering the same questions", items: ["Customer reply drafts", "An assistant that knows your business", "Automation for repeat tasks"] },
  { id: "web", title: "Website Workshop", hours: 8, result: "Launch your own site and update it by sending a message.", who: "For owners who want to run their own site", items: ["A website you update by chat", "Getting found on Google and ChatGPT", "A small app without code"] },
];
