import type { Locale } from "./cases";

/**
 * Hizmet detay sayfalarının dergi görselleri (2026-12). Metinler sayfa dosyalarında; burada yalnızca görsel, görsel altı yazı ve
 * tam genişlik alıntı var. Alıntı, sayfanın kendi metnindeki bir cümledir; yeni vaat ekleme.
 * Dosyalar `public/hizmet/<id>-{kapak,dikey,genis,detay}.webp`, AI ile üretildi (sayfa sonunda belirtilir).
 */
export type ServiceId = "seo" | "geo" | "ai" | "ux" | "social" | "ads";
type L = Record<Locale, string>;

export interface ServiceArt {
  /** Masaüstü kapak: yazı fotoğrafın üstünde ("over") ya da yanındaki turuncu / siyah blokta */
  cover: "over" | "orange" | "black";
  /** Telefonda kapak kırpması (object-position) */
  coverFocus: string;
  coverAlt: L;
  coverNote: L;
  portrait: { alt: L; note: L };
  detail: { alt: L; note: L; focus?: string };
  quote: { text: L; alt: L; at: "top" | "middle" | "bottom"; note?: L; focus: string };
  /** `extra[0]` maddelerinin yanındaki gerçek iş görselleri (sıra, maddelerin sırası); null = görseli yok */
  work?: Record<Locale, (string | null)[]>;
}

export const serviceArt: Record<ServiceId, ServiceArt> = {
  seo: {
    cover: "over",
    coverFocus: "84% 50%",
    coverAlt: { tr: "Akşam karanlığında İstanbul çatıları, ışığı yanan tek teras", en: "Istanbul rooftops at nightfall with a single lit terrace" },
    coverNote: { tr: "Yüzlerce çatı, ışığı yanan bir tane.", en: "Hundreds of rooftops. One with the lights on." },
    portrait: {
      alt: { tr: "Büyüteçle saat mekanizmasını inceleyen saat ustası", en: "Watchmaker examining a clock movement through a loupe" },
      note: { tr: "Önce teşhis. Parça değiştirmek sonra gelir.", en: "Diagnosis first. Replacing parts comes later." },
    },
    detail: {
      alt: { tr: "Kartları önem sırasına dizen eller, en üstte turuncu kart", en: "Hands sorting cards by priority, an orange one on top" },
      note: { tr: "Etkisi en büyük iş en üste.", en: "The change that matters most goes on top." },
    },
    quote: {
      text: { tr: "Birinci sıra garantisi vermem.", en: "I don't guarantee rankings." },
      alt: { tr: "Eski kütüphane kart dolabı, ışık saçan tek açık çekmece", en: "Old library card catalogue with one glowing open drawer" },
      at: "middle", focus: "82% 50%",
    },
  },
  geo: {
    cover: "black",
    coverFocus: "88% 50%",
    coverAlt: { tr: "Genç bir kadına sokağın ilerisindeki dükkanı gösteren esnaf", en: "Shopkeeper pointing a young woman to a shop down the street" },
    coverNote: { tr: "Tavsiye, sorulan yerde verilir.", en: "Recommendations happen where people ask." },
    portrait: {
      alt: { tr: "Yüzünün önünde turuncu konuşma balonu tutan kadın", en: "Woman holding an orange speech bubble in front of her face" },
      note: { tr: "Müşteri soruyor. Yanıtta kimin adı var?", en: "Your buyer asks. Whose name is in the answer?" },
    },
    detail: {
      alt: { tr: "Turuncu ayraçlarla işaretlenmiş kitap ve gazete yığını", en: "Stack of books and newspapers marked with orange bookmarks" },
      note: { tr: "Yapay zeka da kaynağa bakar.", en: "AI tools check their sources too." },
    },
    quote: {
      text: { tr: "Tek bir ChatGPT ekran görüntüsü ölçüm değildir.", en: "One ChatGPT screenshot proves nothing." },
      alt: { tr: "Yan yana asılı on konuşma balonu, üçü turuncu", en: "Ten speech bubbles in a row, three of them orange" },
      at: "bottom", focus: "50% 0%",
      note: { tr: "Örnek: on deneme, üç anılma.", en: "Example: ten runs, three mentions." },
    },
  },
  ai: {
    cover: "black",
    coverFocus: "62% 50%",
    coverAlt: { tr: "Dağınık kağıt yığını düzenli destelere dönüşüyor, en üste turuncu sayfa konuyor", en: "A mess of paper turning into neat stacks, an orange sheet placed on top" },
    coverNote: { tr: "Dağınık iş, düzenli akış, son söz sizde.", en: "Messy work, an orderly flow, and you have the last word." },
    portrait: {
      alt: { tr: "Kağıt yığınının arkasından bakan ofis çalışanı", en: "Office worker peeking over a tall stack of paper" },
      note: { tr: "Her gün aynı belgeler, aynı sorular.", en: "The same documents and questions, every day." },
    },
    detail: {
      alt: { tr: "Gece kepenk indiren çiçekçi, dükkanın ışığı yanıyor", en: "Florist closing the shutter at night, the light still on inside" },
      note: { tr: "Siz çıkarsınız, ışık açık kalır.", en: "You go home. The light stays on." },
    },
    quote: {
      text: { tr: "Kuralla çözülebilen adım için yapay zeka önermem.", en: "If a simple rule solves it, I'll say so." },
      alt: { tr: "Belgeyi turuncu saplı mühürle onaylayan yönetici", en: "Manager approving a document with an orange-handled stamp" },
      at: "top", focus: "78% 50%",
    },
  },
  ux: {
    cover: "over",
    coverFocus: "56% 50%",
    coverAlt: { tr: "Parkta taş yol yerine çimdeki kestirmeden yürüyen turuncu paltolu kadın", en: "Woman in an orange coat taking a worn shortcut across the grass instead of the paved path" },
    coverNote: { tr: "Yol çizilmiş, ama herkes çimden yürümüş.", en: "Someone designed the path. Everyone took the shortcut." },
    portrait: {
      alt: { tr: "Beş ayrı kolu olan turuncu kapının önünde düşünen adam", en: "Man puzzled by an orange door with five handles" },
      note: { tr: "Hangi kol? Sorun ziyaretçide değil, kapıda.", en: "Which handle? The problem is the door, not the visitor." },
    },
    detail: {
      alt: { tr: "Ocağın düğmelerini deneyen yaşlı kadını izleyip not alan araştırmacı", en: "Researcher taking notes while an older woman works out which stove knob to turn" },
      note: { tr: "Test budur: yardım etmeden izlemek.", en: "That is a usability test: watching without helping." },
      focus: "88% 50%",
    },
    quote: {
      text: { tr: "“Daha güzel oldu” ölçüt değildir.", en: "Pick the number before the redesign, not after it." },
      alt: { tr: "Kağıttan kesilmiş sayfa taslakları, sonuncusuna turuncu düğme yerleştiriliyor", en: "Paper cut-out page layouts, an orange button being placed on the last one" },
      at: "bottom", focus: "88% 50%",
    },
    work: {
      tr: ["/cases/bmw-mobil-uygulama.webp", "/cases/shopify-e-ticaret.webp", "/cases/sigorta-sirketi.webp", "/cases/fotomac.webp"],
      en: ["/cases/bmw-mobil-uygulama.webp", "/cases/shopify-e-ticaret.webp", null, "/cases/e-cuzdan.webp"],
    },
  },
  social: {
    cover: "orange",
    coverFocus: "66% 50%",
    coverAlt: { tr: "İstanbul'da bir terasta kahvaltı masasını merdivenden çeken fotoğrafçı ve gülen işletme sahibi", en: "Photographer on a ladder shooting a breakfast table on an Istanbul terrace while the owner laughs" },
    coverNote: { tr: "İyi paylaşımın arkasında plan vardır.", en: "Behind a good post there is a plan." },
    portrait: {
      alt: { tr: "Elinde turuncu kaseyle gülen seramik ustası", en: "Laughing potter holding an orange bowl" },
      note: { tr: "Gösterecek işiniz varsa anlatacak konunuz da var.", en: "If you have work to show, you have something to post." },
    },
    detail: {
      alt: { tr: "Sahilde havaya simit atan simitçiyi kameraya çeken kadın", en: "Woman filming a simit seller tossing a simit by the sea" },
      note: { tr: "En iyi malzeme çoğu zaman işin kendisi.", en: "The best material is often the work itself." },
    },
    quote: {
      text: { tr: "Onaylanmayan içerik yayınlanmaz.", en: "Anything you don't approve isn't published." },
      alt: { tr: "İpe asılı fotoğraf baskıları, sıradaki boş turuncu kare takılıyor", en: "Photo prints on a line, the next one a blank orange square" },
      at: "bottom", focus: "86% 50%",
    },
  },
  ads: {
    cover: "over",
    coverFocus: "78% 50%",
    coverAlt: { tr: "Akşam vakti İstanbul'da bir çatıda boş turuncu reklam panosu", en: "Blank orange billboard on an Istanbul rooftop at dusk" },
    coverNote: { tr: "Yer hazır. Asıl soru, kimin göreceği.", en: "The space is ready. The question is who will see it." },
    portrait: {
      alt: { tr: "Terazinin bir kefesinde bozuk para, diğerinde portakal tartan manav", en: "Greengrocer weighing coins against oranges on a brass scale" },
      note: { tr: "Giden para ile gelen müşteri aynı teraziye konur.", en: "What you spend and what you earn go on the same scale." },
    },
    detail: {
      alt: { tr: "Su kaçıran hortumu bantlayan bahçıvan", en: "Gardener taping a leaking hose" },
      note: { tr: "Suyu açmadan önce kaçağı bulun.", en: "Find the leaks before you turn up the water." },
    },
    quote: {
      text: { tr: "Onayınız olmadan bütçe değişmez.", en: "No budget moves without your approval." },
      alt: { tr: "Boş saksıların arasında sulanan tek çiçekli saksı", en: "A single flowering pot being watered in a row of empty ones" },
      at: "top", focus: "84% 50%",
    },
  },
};
