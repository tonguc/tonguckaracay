// Finance OS sales page: single source of truth for price, checkout link and
// all page copy (TR + EN). TR lives at /urunler/finance-os, EN at
// /en/products/finance-os; both render components/finance-os/FinanceOSFunnel.tsx.
//
// Checkout is the Etsy listing (US$10.99). Etsy adds Turkish VAT (20%) for buyers
// in Turkey (US$13.19 at checkout), so the TR page shows "$10,99 + KDV".
import type { FunnelLocale } from "./auditpro";

export const FINANCE_OS_ETSY_URL = "https://www.etsy.com/listing/4553936660";

// Must be the exact file path, not a directory-style URL ("/demos/finance-os/")
// - the latter falls through past Next's static file server into the app
// router's dynamic [locale]/[slug] matching and 500s at runtime.
export const FINANCE_OS_DEMO_URL = "/demos/finance-os/index.html";

export const FINANCE_OS_PRICING: Record<FunnelLocale, { price: string; value: number; currency: string; taxNote: string | null }> = {
  tr: { price: "$10,99", value: 10.99, currency: "USD", taxNote: "+ KDV" },
  en: { price: "$10.99", value: 10.99, currency: "USD", taxNote: null },
};

export const FINANCE_OS_PATHS = { tr: "/urunler/finance-os", en: "/en/products/finance-os" } as const;
export const FINANCE_OS_IMG = "/products/finance-os";

const en = {
  meta: {
    title: "Finance OS — Personal Budget & Net Worth Tracker",
    description: "Track your budget, debt payoff, and net worth in one single-file, fully offline app. No account required, your data stays on your device.",
    ogAlt: "Finance OS, a budget planner that shows what is safe to spend",
  },
  nav: { buy: "Get Finance OS", lang: "Türkçe" },
  hero: {
    h1: ["Budget planner that shows", "what’s safe to spend"],
    lead: "Log what comes in and what goes out. Finance OS keeps your budget, debts, savings goals and net worth up to date, and tells you what is left after all of it.",
    cta: "Get Finance OS,",
    ghost: "Try the live demo",
    note: "Instant download. Opens in your computer’s browser and works offline.",
    sticker: ["Pay", "once"],
    alt: "Finance OS dashboard: $420 safe to spend, $692 cash flow, a 31% savings rate and net worth rising from July to December",
  },
  demo: {
    h2: "Log one dinner, see the whole month",
    lead: "From a single expense to the month-end review, in about 35 seconds.",
    sound: "Watch with sound",
    label: "Finance OS film: logging an expense, working out what is safe to spend, a category going over budget, the debt-free date and the month-end review",
    button: "Try the live demo",
    note: "The live demo runs an earlier version. The net worth chart comes with the one you buy.",
  },
  steps: {
    h2: "Enter it once, see it everywhere",
    lead: "Every screen reads from the same list of transactions, so there are no formulas to fix.",
    items: [
      { key: "transactions", title: "Log", text: "Add an expense, income, debt payment or goal contribution in one row. The right account and category update by themselves.", more: "Search and filter everything you have entered.", alt: "Transactions screen with the quick entry row and the list of past entries" },
      { key: "budget", title: "Budget", text: "Set a monthly limit for each category. Finance OS sorts them into Over budget, Watch and Safe.", more: "You see the category that needs attention first.", alt: "Budget screen: dining out is over budget, four categories are on watch and two are safe" },
      { key: "debt", title: "Pay off debt", text: "List your cards and loans, then choose Snowball (smallest balance first) or Avalanche (highest interest first).", more: "You get an estimated debt-free date based on your interest rates.", alt: "Debt screen with total debt, an estimated debt-free date and two debts in payoff order" },
      { key: "reports", title: "Review", text: "The monthly review says in plain sentences how the month went, and which single change would help most.", more: "Next month’s plan has up to three items, each with an amount.", alt: "Monthly review with a one-sentence verdict and the plan for next month" },
    ],
  },
  calc: {
    h2: "How it works out what’s safe to spend",
    lead: "Your bank balance doesn’t know that groceries for the rest of the month still have to come out of it. Finance OS does.",
    rows: [
      ["Income this month", "What has come in so far", 3200],
      ["Spending", "Everything you have logged", -2028],
      ["Debt payments", "Cards and loans", -180],
      ["Savings goals", "Money you put aside", -300],
      ["Still in the budget", "Planned but not spent yet", -272],
    ] as [string, string, number][],
    result: ["Safe to spend", "Not promised to anything else"],
    note: "Sample numbers from the screens on this page.",
  },
  private: {
    h2: "Your numbers stay on your computer",
    lead: "Finance OS is a file on your computer. It never asks for your bank login, and nothing you type is sent to a server.",
    points: ["No account and no bank connection", "Back up to a file and restore it on another computer", "12 currencies, including dollars, euros, pounds and lira", "Light and dark mode"],
    alt: "The same dashboard in dollars, euros and Turkish lira",
  },
  gallery: {
    h2: "A closer look at the rest",
    lead: "Real screens with sample data. Select one to enlarge it.",
    pages: [
      ["actions", "Action center with five short messages, such as dining out being 3% over budget", "What needs your attention"],
      ["goals", "Savings goals with progress and the monthly amount needed to finish on time", "How much each goal needs"],
      ["review", "Next month’s plan and the month in numbers", "The month in numbers"],
      ["matrix", "Table of spending by category for each month", "Each category, month by month"],
    ] as [string, string, string][],
    cta: "Try the live demo",
  },
  honest: {
    h2: "You enter the numbers, Finance OS does the math",
    lead: "It doesn’t pull transactions from your bank. You log them yourself, and the bank never gets involved.",
    yesTitle: "What it does",
    yes: ["Tells you what is safe to spend this month", "Warns you when a category runs over", "Orders your debts and estimates the payoff date", "Tracks net worth across accounts and debts"],
    noTitle: "What it doesn’t do",
    no: ["Connect to your bank or card", "Sync between devices on its own", "Charge a monthly fee", "Give investment, tax or legal advice"],
  },
  offer: {
    h2: "Pay once, use it every month",
    lead: "No subscription and no renewal.",
    head: "What you get",
    stack: [
      ["Finance OS", "One HTML file. Double-click it and it opens in your browser."],
      ["Sample data", "It opens filled in, so you can see how it works. “Start fresh” clears it."],
      ["Backup and restore", "Save everything to a file whenever you like."],
      ["Personal license", "For your own use. Resale and sharing are not allowed."],
    ],
    priceNote: "One-time payment.",
    cta: "Get Finance OS on Etsy",
    secure: "Etsy handles the payment. You can download the file right after.",
  },
  faq: {
    h2: "Questions before you buy",
    items: [
      ["Does it connect to my bank?", "No. You enter your transactions yourself. Finance OS never asks for a bank login or card number."],
      ["Where is my data stored?", "In your browser, on your own computer. Nothing is sent to a server. Clearing browser data deletes your entries, so save a backup regularly with Export backup."],
      ["Do I need an internet connection?", "Only to download the file. After that it works offline."],
      ["Which browsers does it work in?", "Current versions of Chrome, Edge, Firefox and Safari on a laptop or desktop computer."],
      ["Can I use it on my phone?", "It is made for a computer. Some phones open downloaded files in a preview that doesn’t save your entries, so I don’t recommend it."],
      ["Can I move it to a new computer?", "Yes. Export a backup on the old one, open Finance OS on the new one and choose Import backup."],
      ["How is it different from a spreadsheet?", "There are no formulas to break and nothing to set up. You add a transaction, and the budget, debts, goals and net worth update together."],
      ["What does the debt-free date assume?", "That you pay the minimum you entered for each debt, at the interest rate you entered. It is an estimate, not a promise from your lender."],
      ["Is it a subscription?", "No. You pay once and keep using it."],
      ["Can I get a refund?", "Etsy does not accept returns on digital downloads. That is why the demo is free: try it first. If the file gives you trouble, write to me."],
    ],
  },
  final: {
    h2: "Know what’s safe to spend this month",
    lead: "Budget, debts, goals and net worth in one file, for a one-⁠time {price}.",
    cta: "Get Finance OS",
  },
  mbar: "Pay once, download now",
  footer: "Finance OS is made by Tonguç Karaçay",
  lightboxClose: "Close",
  lightboxLabel: "Enlarged image",
};

export type FinanceOSCopy = typeof en;

const tr: FinanceOSCopy = {
  meta: {
    title: "Finance OS — Kişisel Bütçe & Net Değer Takibi",
    description: "Bütçe, borç ödeme ve net değerinizi tek dosyalık, tamamen çevrimdışı bir uygulamada takip edin. Hesap gerektirmez, verileriniz cihazınızda kalır.",
    ogAlt: "Finance OS, harcanabilir paranızı gösteren bütçe takip uygulaması",
  },
  nav: { buy: "Finance OS’u Al", lang: "English" },
  hero: {
    h1: ["Bütçe takip uygulaması:", "harcanabilir paranızı görün"],
    lead: "Gelen ve giden parayı yazın. Finance OS bütçenizi, borçlarınızı, birikim hedeflerinizi ve net değerinizi güncel tutar; hepsinden sonra elinizde ne kaldığını söyler.",
    cta: "Finance OS’u Al,",
    ghost: "Canlı demoyu dene",
    note: "Hemen indirilir. Bilgisayarınızın tarayıcısında açılır, internetsiz çalışır.",
    sticker: ["Tek", "ödeme"],
    alt: "Finance OS ana ekranı: harcanabilir 8.400 ₺, nakit akışı 13.840 ₺, tasarruf oranı %31 ve temmuzdan aralığa yükselen net değer",
  },
  demo: {
    h2: "Bir harcama yazın, bütün ayı görün",
    lead: "Bir akşam yemeği harcamasından ay sonu özetine, yaklaşık 35 saniyede.",
    sound: "Sesli izle",
    label: "Finance OS videosu: harcama ekleme, harcanabilir paranın hesaplanması, bütçeyi aşan kategori, borcun tahmini bitiş tarihi ve ay sonu özeti",
    button: "Canlı demoyu dene",
    note: "Canlı demo önceki sürümdür. Net değer grafiği satın aldığınız sürümde var.",
  },
  steps: {
    h2: "Bir kez yazın, her yerde görün",
    lead: "Bütün ekranlar aynı işlem listesinden beslenir; düzeltilecek formül yoktur.",
    items: [
      { key: "transactions", title: "Yazın", text: "Harcama, gelir, borç ödemesi ya da birikimi tek satırda ekleyin. İlgili hesap ve kategori kendiliğinden güncellenir.", more: "Yazdığınız her şeyi arayıp süzebilirsiniz.", alt: "Hızlı giriş satırı ve geçmiş kayıtlarla işlemler ekranı" },
      { key: "budget", title: "Bütçeleyin", text: "Her kategoriye aylık sınır koyun. Finance OS bunları Over budget (aştı), Watch (dikkat) ve Safe (rahat) diye ayırır.", more: "Önce ilgilenmeniz gereken kategoriyi görürsünüz.", alt: "Bütçe ekranı: dışarıda yemek sınırı aşmış, dört kategori sınırda, ikisi rahat" },
      { key: "debt", title: "Borcu kapatın", text: "Kart ve kredilerinizi girin; Snowball (önce en küçük borç) ya da Avalanche (önce en yüksek faiz) sırasını seçin.", more: "Faiz oranlarınıza göre tahmini bitiş tarihini görürsünüz.", alt: "Toplam borcu, tahmini bitiş tarihini ve ödeme sırasını gösteren borç ekranı" },
      { key: "reports", title: "Değerlendirin", text: "Aylık değerlendirme, ayın nasıl geçtiğini ve en çok hangi değişikliğin işe yarayacağını düz cümlelerle söyler.", more: "Gelecek ayın planı en fazla üç maddedir, her birinin tutarı yazar.", alt: "Tek cümlelik sonuç ve gelecek ayın planıyla aylık değerlendirme" },
    ],
  },
  calc: {
    h2: "Harcanabilir para nasıl hesaplanır?",
    lead: "Banka bakiyeniz, ayın kalan market alışverişinin de o paradan çıkacağını bilmez. Finance OS bilir.",
    rows: [
      ["Bu ayın geliri", "Şimdiye kadar gelen para", 64000],
      ["Harcamalar", "Yazdığınız her şey", -40560],
      ["Borç ödemeleri", "Kartlar ve krediler", -3600],
      ["Birikim hedefleri", "Kenara ayırdığınız para", -6000],
      ["Bütçede bekleyen", "Planlanan ama henüz harcanmayan", -5440],
    ],
    result: ["Harcanabilir", "Başka hiçbir şeye ayrılmamış"],
    note: "Bu sayfadaki ekranlarda kullanılan örnek rakamlar.",
  },
  private: {
    h2: "Rakamlarınız bilgisayarınızda kalır",
    lead: "Finance OS bilgisayarınızdaki bir dosyadır. Banka şifrenizi istemez, yazdıklarınızı hiçbir sunucuya göndermez.",
    points: ["Üyelik yok, banka bağlantısı yok", "Dosyaya yedekleyip başka bilgisayarda geri yükleyebilirsiniz", "Türk lirası dahil 12 para birimi", "Açık ve koyu görünüm"],
    alt: "Aynı ekran dolar, euro ve Türk lirasıyla",
  },
  gallery: {
    h2: "Diğer ekranlara yakından bakın",
    lead: "Uygulamadan, örnek verilerle alınmış gerçek ekranlar. Büyütmek için birini seçin.",
    pages: [
      ["actions", "Dışarıda yemeğin bütçeyi %3 aşması gibi dört kısa uyarı", "İlgilenmeniz gerekenler"],
      ["goals", "Birikim hedefleri, ilerleme ve zamanında bitirmek için gereken aylık tutar", "Her hedefe ayda ne kadar gerekiyor"],
      ["review", "Gelecek ayın planı ve rakamlarla bu ay", "Rakamlarla bu ay"],
      ["matrix", "Kategorilere göre aylık harcama tablosu", "Ay ay her kategori"],
    ],
    cta: "Canlı demoyu dene",
  },
  honest: {
    h2: "Rakamları siz yazarsınız, hesabı Finance OS yapar",
    lead: "İşlemleri bankanızdan çekmez. Siz yazarsınız, banka işin içine hiç girmez.",
    yesTitle: "Ne yapar",
    yes: ["Bu ay ne kadar harcayabileceğinizi söyler", "Bir kategori sınırı aşınca uyarır", "Borçlarınızı sıralar, bitiş tarihini tahmin eder", "Hesap ve borçlardan net değerinizi çıkarır"],
    noTitle: "Ne yapmaz",
    no: ["Bankanıza ya da kartınıza bağlanmaz", "Cihazlar arasında kendiliğinden eşitlemez", "Aylık ücret almaz", "Yatırım, vergi ya da hukuk tavsiyesi vermez"],
  },
  offer: {
    h2: "Bir kez ödeyin, her ay kullanın",
    lead: "Abonelik yok, yenileme yok.",
    head: "Ne alıyorsunuz",
    stack: [
      ["Finance OS", "Tek bir HTML dosyası. Çift tıklayın, tarayıcınızda açılır (arayüz İngilizce)."],
      ["Örnek veriler", "Nasıl çalıştığını görün diye dolu açılır. “Start fresh” hepsini temizler."],
      ["Yedekleme", "İstediğiniz an her şeyi bir dosyaya kaydedin."],
      ["Kişisel lisans", "Kendi kullanımınız için. Yeniden satış ve paylaşım yapılamaz."],
    ],
    priceNote: "Tek seferlik ödeme.",
    cta: "Finance OS’u Etsy’den Al",
    secure: "Ödemeyi Etsy alır. Dosyayı hemen ardından indirirsiniz.",
  },
  faq: {
    h2: "Satın almadan önce aklınıza gelenler",
    items: [
      ["Uygulama Türkçe mi?", "Hayır, menüler ve mesajlar İngilizce. Para birimini Türk lirası yapabilir; kategori, hesap ve not adlarını Türkçe yazabilirsiniz. Almadan önce demoda deneyin."],
      ["Bankama bağlanıyor mu?", "Hayır. İşlemleri kendiniz yazarsınız. Finance OS banka şifresi ya da kart numarası istemez."],
      ["Ödemeyi nasıl yapıyorum, fiyat neden dolar?", "Satış Etsy üzerinden yapılıyor ve fiyat 10,99 ABD doları. Etsy, Türkiye’deki alıcılara %20 KDV ekler; ödeme ekranında KDV dahil 13,19 ABD doları görürsünüz. Bankanız tutarı günün kuruyla TL’ye çevirir."],
      ["Verilerim nerede saklanıyor?", "Kendi bilgisayarınızdaki tarayıcıda. Hiçbir şey sunucuya gönderilmez. Tarayıcı verilerini silmek kayıtlarınızı da siler; bu yüzden Export backup ile düzenli yedek alın."],
      ["İnternet bağlantısı gerekiyor mu?", "Yalnızca dosyayı indirirken. Sonrasında internetsiz çalışır."],
      ["Hangi tarayıcılarda çalışır?", "Dizüstü ya da masaüstü bilgisayarda Chrome, Edge, Firefox ve Safari’nin güncel sürümlerinde."],
      ["Telefonda kullanabilir miyim?", "Bilgisayar için hazırlandı. Bazı telefonlar indirilen dosyayı kayıtları saklamayan bir önizlemede açar, bu yüzden önermiyorum."],
      ["Yeni bilgisayara taşıyabilir miyim?", "Evet. Eskisinde Export backup ile yedek alın, yenisinde Finance OS’u açıp Import backup’ı seçin."],
      ["Excel tablosundan farkı ne?", "Bozulacak formül ve kurulacak bir şey yok. Bir işlem eklersiniz; bütçe, borçlar, hedefler ve net değer birlikte güncellenir."],
      ["Borç bitiş tarihi neye göre hesaplanıyor?", "Her borç için yazdığınız asgari ödemeye ve faiz oranına göre. Bir tahmindir, bankanızın verdiği bir tarih değildir."],
      ["Abonelik mi?", "Hayır. Bir kez ödersiniz ve kullanmaya devam edersiniz."],
      ["İade var mı?", "Etsy dijital indirmelerde iade kabul etmiyor. Demo bu yüzden ücretsiz: önce deneyin. Dosyayla ilgili bir sorun yaşarsanız bana yazın."],
    ],
  },
  final: {
    h2: "Bu ay ne kadar harcayabileceğinizi bilin",
    lead: "Bütçe, borçlar, hedefler ve net değer tek dosyada. Tek seferlik {price}.",
    cta: "Finance OS’u Al",
  },
  mbar: "Tek ödeme, hemen indirin",
  footer: "Finance OS, Tonguç Karaçay’ın bir ürünüdür",
  lightboxClose: "Kapat",
  lightboxLabel: "Büyütülmüş görsel",
};

export const FINANCE_OS_COPY: Record<FunnelLocale, FinanceOSCopy> = { tr, en };
