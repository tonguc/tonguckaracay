import type { Locale } from "./cases";

/**
 * Hizmet detay sayfalarının dergi görselleri (2026-12).
 * KURAL (kullanıcı isteği): fotoğraf hizmetin kendisini yazısız anlatır, yani işin aracı (arama sonucu, asistan yanıtı, reklam ekranı,
 * uygulama testi, çekim, otomasyon) karede net görünür. Mecaz (saatçi, saksı, hortum) koyma: başka sektör gibi okunuyor. Metinler sayfa dosyalarında; burada yalnızca görsel, görsel altı yazı ve
 * tam genişlik alıntı var. Alıntı, sayfanın kendi metnindeki bir cümledir; yeni vaat ekleme.
 * Dosyalar `public/hizmet/<id>-{kapak,dikey,genis,detay}.webp`, AI ile üretildi (sayfa sonunda belirtilir).
 */
export type ServiceId = "seo" | "geo" | "ai" | "ux" | "social" | "ads";
type L = Record<Locale, string>;

export interface ServiceArt {
  /** Masaüstü kapakta yazının durduğu bloğun rengi */
  cover: "orange" | "black" | "white";
  /** Telefonda kapak kırpması (object-position) */
  coverFocus: string;
  coverAlt: L;
  coverNote: L;
  portrait: { alt: L; note: L };
  detail: { alt: L; note: L; focus?: string };
  quote: { text: L; alt: L; at: "top" | "middle" | "bottom"; focus: string };
  /** `extra[0]` maddelerinin yanındaki gerçek iş görselleri (sıra, maddelerin sırası); null = görseli yok */
  work?: Record<Locale, (string | null)[]>;
}

export const serviceArt: Record<ServiceId, ServiceArt> = {
  seo: {
    cover: "black",
    coverFocus: "100% 50%",
    coverAlt: { tr: "Dükkan sahibine arama sonuçlarındaki yerini gösteren danışman", en: "Consultant showing a shop owner where she appears in the search results" },
    coverNote: { tr: "Müşteriniz arıyor. Siz kaçıncı sıradasınız?", en: "Your customer is searching. Where do you show up?" },
    portrait: {
      alt: { tr: "Haritada yakınındaki dükkanları arayan genç adam", en: "Man looking up nearby shops on a map" },
      note: { tr: "Yakınınızda arayan biri sizi görüyor mu?", en: "Can someone nearby find you?" },
    },
    detail: {
      alt: { tr: "Arama kutusu açıkken enter tuşuna basan parmak", en: "Finger pressing enter with a search box on screen" },
      note: { tr: "Her şey bu tuşla başlar.", en: "It all starts with this key." },
      focus: "12% 50%",
    },
    quote: {
      text: { tr: "Birinci sıra garantisi vermem.", en: "I don't guarantee rankings." },
      alt: { tr: "Büyük ekranda arama sonuçlarının ilk sırasını kalemle gösteren danışman", en: "Consultant pointing a pencil at the first search result on a large monitor" },
      at: "middle", focus: "78% 50%",
    },
  },
  geo: {
    cover: "white",
    coverFocus: "50% 50%",
    coverAlt: { tr: "Mutfakta tablete soru soran kadın, ekranda üç mekan öneren yapay zeka yanıtı", en: "Woman asking a tablet a question, the AI answer suggests three places" },
    coverNote: { tr: "“Nereye gidelim?” Cevabı artık yapay zeka veriyor.", en: "“Where should we go?” Now an AI assistant answers." },
    portrait: {
      alt: { tr: "Yapay zeka yanıtında ilk sırada önerilen çiçekçi, arkada müşterisini kapıda karşılıyor", en: "The flower shop an AI assistant suggests first, with its owner welcoming a customer behind the laptop" },
      note: { tr: "Yanıttaki dükkan siz olabilirsiniz.", en: "The shop in the answer could be yours." },
    },
    detail: {
      alt: { tr: "Kahvaltı masasında tabletin mikrofon düğmesine basan kadın, ekranda otel önerisi", en: "Woman pressing a tablet's microphone button at breakfast, a hotel suggestion on screen" },
      note: { tr: "Sor, dinle, seç. Arama artık böyle de yapılıyor.", en: "Ask, listen, choose. People search this way too." },
    },
    quote: {
      text: { tr: "Tek bir ChatGPT ekran görüntüsü ölçüm değildir.", en: "One ChatGPT screenshot proves nothing." },
      alt: { tr: "Yapay zeka asistanına klinik soran kadın, ekranda sıralı üç öneri", en: "Woman asking an AI assistant for a clinic, three ranked suggestions on screen" },
      at: "middle", focus: "78% 50%",
    },
  },
  ai: {
    cover: "black",
    coverFocus: "100% 50%",
    coverAlt: { tr: "Fişleri tarayıcıya veren atölye sahibi, bilgisayarda kendiliğinden dolan tablo", en: "Workshop owner feeding receipts into a scanner while a table fills in on the laptop" },
    coverNote: { tr: "Fiş girer, tablo çıkar.", en: "Receipt in, table out." },
    portrait: {
      alt: { tr: "Beyaz tahtada iş akışını anlatan danışman: zarf, otomasyon, takvim, onay", en: "Consultant explaining a workflow on a whiteboard: envelope, automation, calendar, check" },
      note: { tr: "Önce akışı çizeriz, sonra kurarız.", en: "We draw the flow first, then build it." },
    },
    detail: {
      alt: { tr: "Çiçekçi buket sararken tezgahtaki bilgisayarda kendiliğinden yanıtlanan müşteri mesajları", en: "Florist wrapping a bouquet while the laptop on the counter answers customer messages by itself" },
      note: { tr: "Eliniz doluyken mesajlar yanıtlanır.", en: "Your hands are busy. Messages still get answered." },
      focus: "50% 8%",
    },
    quote: {
      text: { tr: "Kuralla çözülebilen adım için yapay zeka önermem.", en: "If a simple rule solves it, I'll say so." },
      alt: { tr: "Gece kapalı kuaförde bilgisayar müşteri mesajını yanıtlayıp randevuyu takvime yazıyor", en: "Hair salon closed for the night, the laptop answers a customer and books the appointment by itself" },
      at: "middle", focus: "84% 50%",
    },
  },
  ux: {
    cover: "white",
    coverFocus: "85% 50%",
    coverAlt: { tr: "Uygulamayı deneyen yaşlı adam, onu izleyip not alan tasarımcı ve duvardaki ekran", en: "Older man trying an app while a designer watches and takes notes" },
    coverNote: { tr: "Kullanıcı dener, ben izlerim.", en: "The user tries it. I watch." },
    portrait: {
      alt: { tr: "Kalemli ekranda uygulama sayfaları tasarlayan tasarımcı", en: "Designer drawing app screens on a pen display" },
      note: { tr: "Düğmenin yeri tahminle değil, testle bulunur.", en: "A button's place comes from testing, not guessing." },
    },
    detail: {
      alt: { tr: "Kağıttaki web sayfası çizimi ve arkasında aynı sayfanın bitmiş hali", en: "Paper sketch of a web page with the finished page on a laptop behind it" },
      note: { tr: "Önce kalem, sonra ekran.", en: "Pencil first, then pixels." },
    },
    quote: {
      text: { tr: "“Daha güzel oldu” ölçüt değildir.", en: "Pick the number before the redesign, not after it." },
      alt: { tr: "Geniş ekranda bir mağaza sayfasının karışık eski hali ile sade yeni halini karşılaştıran tasarımcı", en: "Designer comparing the cluttered old version of a shop page with the clean new one" },
      at: "middle", focus: "86% 50%",
    },
    work: {
      tr: ["/cases/bmw-mobil-uygulama.webp", "/cases/shopify-e-ticaret.webp", "/cases/sigorta-sirketi.webp", "/cases/fotomac.webp"],
      en: ["/cases/bmw-mobil-uygulama.webp", "/cases/shopify-e-ticaret.webp", null, "/cases/e-cuzdan.webp"],
    },
  },
  social: {
    cover: "orange",
    coverFocus: "48% 50%",
    coverAlt: { tr: "Terasta kafe sahibinin tabağını telefonla çeken içerik sorumlusu, önde kafenin sosyal medya sayfası açık bilgisayar", en: "Content manager filming a cafe owner's plate on a terrace, the cafe's social media page open on a laptop in front" },
    coverNote: { tr: "İyi paylaşımın arkasında plan vardır.", en: "Behind a good post there is a plan." },
    portrait: {
      alt: { tr: "Halka ışık önünde telefonla sabun tanıtım videosu çeken dükkan sahibi ve içerik sorumlusu", en: "Shop owner filming a soap video with a phone and ring light, helped by a content manager" },
      note: { tr: "Kamera açık, sıra ürününüzde.", en: "Camera on. Your product's turn." },
    },
    detail: {
      alt: { tr: "Sahilde havaya simit atan simitçiyi kameraya çeken kadın", en: "Woman filming a simit seller tossing a simit by the sea" },
      note: { tr: "En iyi malzeme çoğu zaman işin kendisi.", en: "The best material is often the work itself." },
    },
    quote: {
      text: { tr: "Onaylanmayan içerik yayınlanmaz.", en: "Anything you don't approve isn't published." },
      alt: { tr: "Fırınının sosyal medya profilini ve yeni pasta paylaşımını ekranda inceleyen iki kişi", en: "Baker and content manager checking the bakery's social profile and a new cake post" },
      at: "middle", focus: "86% 50%",
    },
  },
  ads: {
    cover: "orange",
    coverFocus: "50% 50%",
    coverAlt: { tr: "Zeytinyağı dükkanında danışman, dükkan sahibine bilgisayardaki reklamını ve yükselen grafiği gösteriyor", en: "Consultant showing an olive oil shop owner his online advert and a rising chart on a laptop" },
    coverNote: { tr: "Reklam açık. Karşılığı geliyor mu?", en: "The ad is on. Is it paying off?" },
    portrait: {
      alt: { tr: "Haber okurken sayfadaki turuncu reklama tıklamak üzere olan kadın", en: "Woman reading the news, about to click the orange advert on the page" },
      note: { tr: "Reklamınız doğru kişinin karşısına çıkıyor mu?", en: "Is your ad in front of the right person?" },
    },
    detail: {
      alt: { tr: "Ekranda tıklanan çanta reklamı, arkada aynı çantayı kargo kutusuna koyan dükkan sahibi", en: "A backpack advert being clicked on a laptop while the shop owner packs the same bag behind it" },
      note: { tr: "Hangi tıklama siparişe döndü?", en: "Which click became an order?" },
      focus: "50% 8%",
    },
    quote: {
      text: { tr: "Onayınız olmadan bütçe değişmez.", en: "No budget moves without your approval." },
      alt: { tr: "Aynı ayakkabı reklamı bilgisayarda, tablette ve telefonda, önünde ayakkabının kendisi", en: "The same shoe advert on a laptop, a tablet and a phone, with the real shoe in front" },
      at: "top", focus: "72% 50%",
    },
  },
};
