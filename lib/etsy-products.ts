/**
 * SnapixDesign Etsy mağazasındaki ürünler (tek kaynak): /urunler, /en/products ve ana sayfadaki şerit buradan okur.
 * Yeni ilan → buraya bir satır. Fiyat bilerek yok: Etsy fiyatı ülkeye ve vergiye göre değişir.
 * `page` varsa kutu sitedeki ürün sayfasına, yoksa Etsy ilanına gider.
 */
type Text = { tr: string; en: string };

export interface EtsyProduct {
  id: string;
  name: Text;
  text: Text;
  image: string;
  page?: Text;
  /** Ana sayfadaki şeritte de görünür. */
  home?: boolean;
}

export const ETSY_SHOP_URL = "https://www.etsy.com/shop/SnapixDesign";
export const etsyListingUrl = (id: string) => `https://www.etsy.com/listing/${id}`;

const cover = (folder: string, image: string, key: string) =>
  `https://i.etsystatic.com/54551047/r/il/${folder}/${image}/il_600x600.${image}_${key}.jpg`;

export const etsyProducts: EtsyProduct[] = [
  { id: "4510766367", home: true, image: cover("8df200", "9038265272", "ohtj"),
    page: { tr: "/urunler/auditpro", en: "/en/products/auditpro" },
    name: { tr: "AuditPro", en: "AuditPro" },
    text: { tr: "211 maddelik web sitesi denetimi", en: "211-point website audit toolkit" } },
  { id: "4631337893", home: true, image: cover("740f5f", "8974957476", "rahw"),
    name: { tr: "SEO ve AI için Claude Skills", en: "Claude Skills for SEO & AI" },
    text: { tr: "Ajanslar için 20 hazır skill", en: "20 ready-made skills for agencies" } },
  { id: "4515236980", home: true, image: cover("ac1c52", "9023003855", "ixex"),
    name: { tr: "AI Görünürlük Denetimi", en: "AI Visibility Audit" },
    text: { tr: "Yapay zeka neden rakibinizi öneriyor?", en: "Why AI may recommend your competitors" } },
  { id: "4553936660", home: true, image: cover("3bc3ae", "9022997833", "8oi4"),
    page: { tr: "/urunler/finance-os", en: "/en/products/finance-os" },
    name: { tr: "Finance OS", en: "Finance OS" },
    text: { tr: "Bütçe, borç ve net değer takibi", en: "Budget, debt and net worth tracking" } },
  { id: "4517682128", home: true, image: cover("dd69ac", "8975206198", "pqhe"),
    name: { tr: "Airbnb Ev Sahibi Paneli", en: "Airbnb Host Dashboard" },
    text: { tr: "Fiyat hesaplama, gelir ve gider takibi", en: "Pricing calculator, income and expenses" } },
  { id: "4649785667", home: true, image: cover("01196f", "9159206355", "cnaf"),
    name: { tr: "Düğün Sitesi: Posta Pulu", en: "Wedding Website: Postage Stamp" },
    text: { tr: "LCV formlu, düzenlenebilir şablon", en: "Editable template with RSVP form" } },
  { id: "4649868392", image: cover("417ad2", "9112053026", "6yps"),
    name: { tr: "Düğün Sitesi: Çiçek Bahçesi", en: "Wedding Website: Floral Garden" },
    text: { tr: "LCV formlu, düzenlenebilir şablon", en: "Editable template with RSVP form" } },
  { id: "4632786333", image: cover("a49944", "8984903158", "cesa"),
    name: { tr: "DEHB Notion Planlayıcı", en: "ADHD Notion Planner" },
    text: { tr: "Günlük plan, bütçe ve alışkanlık takibi", en: "Life planner, budget and habit tracker" } },
  { id: "4586244352", image: cover("490494", "9031014269", "hhcy"),
    name: { tr: "Borç Kapatma Uygulaması", en: "Debt Payoff Tracker App" },
    text: { tr: "Kartopu ve çığ yöntemiyle ödeme planı", en: "Snowball and avalanche payoff plans" } },
  { id: "4588598046", image: cover("8839df", "8983368850", "s7bm"),
    name: { tr: "Abonelik Takip Uygulaması", en: "Subscription Tracker App" },
    text: { tr: "Yenileme takvimi ve 12 aylık öngörü", en: "Renewal calendar and 12-month forecast" } },
  { id: "4584443956", image: cover("e7e5af", "8975218042", "gyco"),
    name: { tr: "Fatura ve Abonelik Paneli", en: "Bill & Subscription Dashboard" },
    text: { tr: "İptal edilecekleri ve tasarrufu gösterir", en: "Plan cancellations and see the savings" } },
  { id: "4556511586", image: cover("1e5b51", "9031020539", "2lxq"),
    name: { tr: "Maaş Dönemi Bütçe Uygulaması", en: "Paycheck Budget Tracker App" },
    text: { tr: "Haftalık ve iki haftalık bütçe", en: "Weekly and biweekly budgeting" } },
  { id: "4555536650", image: cover("913613", "8983439636", "fiqw"),
    name: { tr: "Basit Bütçe Uygulaması", en: "Simple Budget Planner App" },
    text: { tr: "Bugün ne kadar harcayabilirsiniz?", en: "See what is safe to spend today" } },
  { id: "4632607413", image: cover("19a2aa", "8983520894", "l2lq"),
    name: { tr: "Finans Tabloları Paketi", en: "Finance Spreadsheet Bundle" },
    text: { tr: "Bütçe, borç ve abonelik; Sheets ve Excel", en: "Budget, debt and bills in Sheets and Excel" } },
  { id: "4632599838", image: cover("32d43a", "9031239993", "c0ub"),
    name: { tr: "Aylık Bütçe Tablosu", en: "Monthly Budget Spreadsheet" },
    text: { tr: "Google Sheets ve Excel", en: "Google Sheets and Excel" } },
  { id: "4632528192", image: cover("dfb3d6", "8982902430", "3zit"),
    name: { tr: "Borç Kapatma Tablosu", en: "Debt Payoff Spreadsheet" },
    text: { tr: "Google Sheets ve Excel", en: "Google Sheets and Excel" } },
  { id: "4632583901", image: cover("f17156", "9031169165", "446q"),
    name: { tr: "Abonelik Takip Tablosu", en: "Subscription Tracker Spreadsheet" },
    text: { tr: "Google Sheets ve Excel", en: "Google Sheets and Excel" } },
  { id: "4632555622", image: cover("118341", "9030914969", "7r8k"),
    name: { tr: "Maaş Dönemi Bütçe Tablosu", en: "Paycheck Budget Spreadsheet" },
    text: { tr: "Google Sheets ve Excel", en: "Google Sheets and Excel" } },
];
