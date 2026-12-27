// AuditPro sales funnel — single source of truth for prices, checkout links,
// ad tracking and all page copy (TR + EN). The TR page lives at
// /urunler/auditpro and the EN page at /en/products/auditpro; both render
// components/auditpro/AuditProFunnel.tsx with the copy below.
//
// Checkout is the Etsy listing (fixed US$14.90). Etsy adds Turkish VAT (20%) for
// buyers in Turkey, so the TR page shows "$14,90 + KDV" (taxNote).
// TO GO LIVE: fill in META_PIXEL_ID.

export type FunnelLocale = 'tr' | 'en';

export const AUDITPRO_PRICING: Record<FunnelLocale, {
  price: string;          // shown on the page
  oldPrice: string | null; // strike-through price, null hides it
  value: number;          // numeric price sent to the ad pixels
  currency: string;       // ISO currency code for the ad pixels
  checkoutUrl: string | null; // Shopier / Gumroad / Lemon Squeezy / Stripe link
  refundDays: number;     // > 0 shows a money-back line
  taxNote: string | null; // small text after the price, e.g. '+ KDV'
}> = {
  tr: { price: '$14,90', oldPrice: null, value: 14.9, currency: 'USD', checkoutUrl: 'https://www.etsy.com/listing/4510766367/white-label-website-audit-toolkit-for', refundDays: 0, taxNote: '+ KDV' },
  en: { price: '$14.90', oldPrice: null, value: 14.9, currency: 'USD', checkoutUrl: 'https://www.etsy.com/listing/4510766367/white-label-website-audit-toolkit-for', refundDays: 0, taxNote: null },
};

// Meta (Facebook/Instagram) Pixel ID, e.g. '123456789012345'. null = not loaded.
// Loaded only on the AuditPro funnel and thank-you pages.
export const META_PIXEL_ID: string | null = null;

export const AUDITPRO_PATHS = {
  tr: { page: '/urunler/auditpro', thanks: '/urunler/auditpro/tesekkurler' },
  en: { page: '/en/products/auditpro', thanks: '/en/products/auditpro/thank-you' },
} as const;

const IMG = '/products/auditpro';

const en = {
  meta: {
    title: 'AuditPro: 211-Point Website Audit Toolkit | Tonguç Karaçay',
    description: 'Run a 211-point UX, SEO, CRO and AI-visibility audit and hand clients a branded PDF report, presentation and proposal. One-time payment.',
    ogAlt: 'AuditPro, the website audit toolkit for freelancers and agencies',
  },
  nav: { buy: 'Get AuditPro', lang: 'Türkçe' },
  hero: {
    h1: ['Website audit toolkit', 'for freelancers and agencies'],
    lead: 'Go through 211 checks on your client’s site. AuditPro scores your answers and turns them into a PDF report, a presentation and a proposal with your branding.',
    cta: 'Get AuditPro,',
    ghost: 'See a sample report',
    note: 'Instant download. Works offline in Chrome or Edge on your computer.',
    sticker: ['Pay', 'once'],
    alt: 'AuditPro review screen: the site scores 77 out of 100, four critical failures, and every check shown as one green, yellow or red bar',
  },
  demo: {
    h2: 'Show clients exactly what you did',
    lead: 'One audit from the first check to the proposal, in about 30 seconds.',
    sound: 'Watch with sound',
    label: 'AuditPro demo: answering checks, the score building up, what to fix first, branded reports, the presentation and the proposal',
  },
  steps: {
    h2: 'Answer once, hand over three documents',
    lead: 'The four steps in the app’s menu are the whole job.',
    items: [
      { key: 'audit', title: 'Audit', text: 'Mark each check Pass, Partial, Fail or N/A. Every check tells you how to test it. One key answers it and opens the next.', more: 'Press N to write down what you found. Your note goes into the report.', alt: 'Audit form with Pass, Partial, Fail and N/A answers and the running score' },
      { key: 'review', title: 'Review', text: 'The result is stated in one sentence. Below it are the checks to fix first, why each one matters and what to do.', more: 'Download the branded PDF report from here.', alt: 'Review screen with the score, all checks in one chart and the list of what to fix first' },
      { key: 'present', title: 'Present', text: 'Five full-screen slides for the client call: overview, areas, fixes, findings and next steps.', more: 'Your logo and color are on every slide.', alt: 'First slide of the client presentation with the overall score' },
      { key: 'proposal', title: 'Propose', text: 'The proposal is drafted from the audit. Edit the text, add your prices to three packages, then print it or save it as a PDF.', more: 'Starter, Growth and Premium are already laid out.', alt: 'Proposal with Starter, Growth and Premium packages and prices' },
    ],
  },
  brand: {
    h2: 'Your brand on everything the client sees',
    lead: 'Add your agency name, logo, color, email and booking link once. The report, the slides and the proposal all use them.',
    points: ['You can add the client’s logo too', 'The last page of the report opens your booking link or email', 'Accented names such as Çağrı or Zoë print correctly'],
    alt: 'Three report covers in green, red and blue, each with a different agency’s logo',
  },
  cats: {
    h2: '211 checks in five areas',
    lead: 'SEO and UX, plus conversion and the part most audits leave out: whether AI search can find and cite the site.',
    items: [
      [65, 'Technical SEO', 'Indexing, Core Web Vitals, structured data, sitemaps'],
      [50, 'On-page and content', 'Titles, meta, headings, content quality, internal links'],
      [40, 'UX heuristics', 'Navigation, mobile, accessibility, clarity'],
      [35, 'Conversion and CTA', 'Calls to action, forms, trust signals, checkout'],
      [21, 'AI and SERP visibility', 'ChatGPT, Perplexity, Google AI Overviews, E-E-A-T, snippets'],
    ] as [number, string, string][],
    scoreTitle: 'A score you can explain',
    score: 'Critical checks count more than minor ones. The letter grade appears only after you answer 60% of the checks that apply, so a half-finished audit never looks final.',
  },
  report: {
    h2: 'Open a report before you buy',
    lead: 'These pages come straight out of AuditPro. Select one to enlarge it, or open the whole PDF.',
    pages: [
      ['report-cover.jpg', 'Report cover: 77 out of 100, grade B, one bar per check and five area scores', 'The result on the cover'],
      ['report-fixes.jpg', 'Report page listing the five most important fixes', 'What to fix first'],
      ['report-area.jpg', 'Technical SEO chapter with findings and advice', 'One chapter per area'],
      ['report-partial.jpg', 'Cover of a partial audit without a letter grade', 'A partial audit, no grade yet'],
    ],
    dlFull: 'Full sample report (PDF, 17 pages)',
    dlPartial: 'Partial audit sample (PDF, 8 pages)',
  },
  offer: {
    h2: 'Pay once, audit as many sites as you like',
    lead: 'No subscription and no fee per report.',
    head: 'What you download',
    stack: [
      ['auditpro.html', 'The audit tool, version 1.5. It opens in your browser.'],
      ['QuickStart.html', 'A step-by-step guide you can print.'],
      ['Two sample reports', 'One full audit and one partial audit, as PDFs.'],
      ['README.txt', 'How scoring, branding and backup work.'],
    ],
    priceNote: 'One-time payment. License for one person or one agency.',
    cta: 'Get AuditPro on Etsy',
    secure: 'Etsy handles the payment. You can download the file right after.',
    guarantee: '{days}-day money-back guarantee',
  },
  honest: {
    h2: 'You do the review, AuditPro does the paperwork',
    lead: 'AuditPro is not an automatic scanner. It doesn’t crawl the site or guess, so you can stand behind every finding in the report.',
    yesTitle: 'What it does',
    yes: ['Gives you the same 211 checks for every site, with a hint for each', 'Scores your answers and ranks what to fix first', 'Writes the report, the slides and the proposal', 'Runs offline from a single file'],
    noTitle: 'What it doesn’t do',
    no: ['Scan websites on its own', 'Upload your client’s data anywhere', 'Charge a monthly fee', 'Allow resale or sharing outside your agency'],
  },
  faq: {
    h2: 'Questions before you buy',
    items: [
      ['Does it scan websites automatically?', 'No. You go through the checks yourself, with tools such as Search Console or PageSpeed Insights where the hint suggests one, and mark the result. AuditPro scores it and prepares the report, presentation and proposal.'],
      ['What do I get after paying?', 'A ZIP file with auditpro.html (the tool), a Quick Start guide, two sample reports and a README. Unzip it and double-click auditpro.html.'],
      ['Which language are the app and the reports in?', 'English. The report prints Latin letters, including accented ones. It cannot print other alphabets, such as Cyrillic, Greek, Arabic or Chinese.'],
      ['Can I use it on my phone?', 'You can open it on a phone, but audits and PDF export work best on a computer with Chrome or Edge.'],
      ['Do I need to install anything or make an account?', 'No. There is nothing to install, no account, and it works without an internet connection.'],
      ['Where is my data stored?', 'In your browser, on your own computer. Nothing is sent to a server. Clearing browser data deletes your audits, so export a backup regularly: All audits, then Backup, then Export backup.'],
      ['Do I have to answer all 211 checks?', 'No. Checks you leave empty or mark N/A are not part of the score. Until you answer 60% of the checks that apply, you see the score so far without a letter grade.'],
      ['Is it a subscription?', 'No. You pay once and run as many audits as you like.'],
      ['Can my team use it?', 'The license covers one person or one agency. Resale and redistribution are not allowed.'],
    ],
  },
  final: {
    h2: 'Audit your next client’s site with AuditPro',
    lead: '211 checks, a branded report, a presentation and a proposal for a one-⁠time {price}.',
    cta: 'Get AuditPro',
  },
  mbar: 'Pay once, download now',
  footer: 'AuditPro is made by Tonguç Karaçay',
  lightboxClose: 'Close',
  lightboxLabel: 'Enlarged image',
  thanks: {
    metaTitle: 'Thank you for buying AuditPro',
    h1: 'Thank you. AuditPro is yours.',
    lead: 'Your download is in your Etsy account under Purchases, and in the email from Etsy. This is how to start your first audit.',
    steps: [
      ['Unzip the download', 'On Windows, right-click the ZIP and choose Extract All. On a Mac, double-click it.'],
      ['Open auditpro.html in Chrome or Edge', 'There is nothing to install. It opens in your browser.'],
      ['Select “Load demo audit”', 'Look around a finished audit: the review, the PDF report, the presentation and the proposal.'],
      ['Add your branding', 'Go to All audits, then Your branding. Add your agency name, logo, color, email and booking link.'],
      ['Start your first audit', 'Select New audit, enter the client’s website and start answering.'],
    ],
    tip: 'Your audits are stored in this browser. Export a backup regularly: All audits, then Backup, then Export backup.',
    help: 'Can’t find your download?',
    helpLink: 'Contact me',
  },
};

export type AuditProCopy = typeof en;

const tr: AuditProCopy = {
  meta: {
    title: 'AuditPro: 211 Maddelik Web Sitesi Analiz Aracı',
    description: 'UX, SEO, dönüşüm ve yapay zeka görünürlüğünü 211 maddede analiz edin; müşterinize markalı PDF rapor, sunum ve teklif verin. Tek seferlik ödeme.',
    ogAlt: 'AuditPro, freelancer ve ajanslar için web sitesi analiz aracı',
  },
  nav: { buy: 'AuditPro’yu Al', lang: 'English' },
  hero: {
    h1: ['Web sitesi analiz aracı', 'freelancer ve ajanslar için'],
    lead: 'Müşterinizin sitesini 211 maddede inceleyin. AuditPro cevaplarınızı puanlar; sizin markanızı taşıyan bir PDF rapora, sunuma ve teklife dönüştürür.',
    cta: 'AuditPro’yu Al,',
    ghost: 'Örnek raporu gör',
    note: 'Hemen indirilir. Bilgisayarınızda, Chrome veya Edge’de internetsiz çalışır.',
    sticker: ['Tek', 'ödeme'],
    alt: 'AuditPro inceleme ekranı: site 100 üzerinden 77 almış, dört kritik sorun var ve her madde yeşil, sarı ya da kırmızı bir çubukla gösteriliyor',
  },
  demo: {
    h2: 'Yaptığınız işi müşteriye gösterin',
    lead: 'İlk maddeden teklife kadar bir analiz, yaklaşık 30 saniyede.',
    sound: 'Sesli izle',
    label: 'AuditPro demosu: maddeleri cevaplama, oluşan puan, önce düzeltilecekler, markalı raporlar, sunum ve teklif',
  },
  steps: {
    h2: 'Bir kez cevaplayın, üç belge teslim edin',
    lead: 'Uygulamanın menüsündeki dört adım, işin tamamı.',
    items: [
      { key: 'audit', title: 'Analiz', text: 'Her maddeyi Pass (geçti), Partial (kısmen), Fail (kaldı) ya da N/A (uygulanamaz) olarak işaretleyin. Her maddede nasıl kontrol edeceğiniz yazar. Tek tuşla cevaplarsınız, sıradaki madde açılır.', more: 'N tuşuna basıp ne bulduğunuzu yazın. Notunuz rapora girer.', alt: 'Pass, Partial, Fail ve N/A cevapları ile o ana kadarki puanı gösteren analiz formu' },
      { key: 'review', title: 'Sonuç', text: 'Sonuç tek cümleyle yazılır. Altında önce düzeltilecek maddeler, neden önemli oldukları ve ne yapılacağı yer alır.', more: 'Markalı PDF raporu buradan indirirsiniz.', alt: 'Puanı, tüm maddeleri tek grafikte ve önce düzeltilecekler listesini gösteren sonuç ekranı' },
      { key: 'present', title: 'Sunum', text: 'Müşteri görüşmesi için tam ekran beş slayt: genel bakış, alanlar, düzeltmeler, bulgular ve sonraki adımlar.', more: 'Her slaytta sizin logonuz ve renginiz var.', alt: 'Genel puanı gösteren ilk sunum slaytı' },
      { key: 'proposal', title: 'Teklif', text: 'Teklif, analizden hazırlanır. Metni düzenleyin, üç pakete fiyatınızı yazın, yazdırın ya da PDF olarak kaydedin.', more: 'Starter, Growth ve Premium paketleri hazır gelir.', alt: 'Starter, Growth ve Premium paketleri ile fiyatları gösteren teklif' },
    ],
  },
  brand: {
    h2: 'Müşterinin gördüğü her şeyde sizin markanız',
    lead: 'Ajans adınızı, logonuzu, renginizi, e-⁠postanızı ve randevu linkinizi bir kez girin. Rapor, slaytlar ve teklif bunları kullanır.',
    points: ['Müşterinin logosunu da ekleyebilirsiniz', 'Raporun son sayfası randevu linkinizi ya da e-postanızı açar', 'Türkçe karakterli isimler doğru basılır'],
    alt: 'Yeşil, kırmızı ve mavi üç rapor kapağı, her birinde başka bir ajansın logosu',
  },
  cats: {
    h2: 'Beş alanda 211 madde',
    lead: 'SEO ve UX’in yanında dönüşüm ve çoğu analizin atladığı bölüm: yapay zeka aramaları siteyi bulup kaynak gösterebiliyor mu?',
    items: [
      [65, 'Teknik SEO', 'İndeksleme, Core Web Vitals, yapısal veri, site haritası'],
      [50, 'Sayfa içi ve içerik', 'Başlıklar, meta, H etiketleri, içerik kalitesi, iç linkler'],
      [40, 'Kullanılabilirlik (UX)', 'Navigasyon, mobil, erişilebilirlik, netlik'],
      [35, 'Dönüşüm ve CTA', 'Butonlar, formlar, güven unsurları, ödeme adımı'],
      [21, 'Yapay zeka ve SERP', 'ChatGPT, Perplexity, Google AI Overviews, E-E-A-T, snippet'],
    ],
    scoreTitle: 'Müşteriye açıklayabildiğiniz bir puan',
    score: 'Kritik maddeler küçüklerden daha çok sayılır. Harf notu ancak siteye uyan maddelerin %60’ını cevapladığınızda görünür; yarım kalan bir analiz bitmiş gibi durmaz.',
  },
  report: {
    h2: 'Almadan önce bir raporu açın',
    lead: 'Bu sayfalar doğrudan AuditPro’dan çıktı. Büyütmek için birini seçin ya da PDF’in tamamını açın.',
    pages: [
      ['report-cover.jpg', 'Rapor kapağı: 100 üzerinden 77, B notu, her madde için bir çubuk ve beş alan puanı', 'Sonuç kapakta'],
      ['report-fixes.jpg', 'En önemli beş düzeltmeyi sıralayan rapor sayfası', 'Önce düzeltilecekler'],
      ['report-area.jpg', 'Bulgular ve önerilerle Teknik SEO bölümü', 'Her alana bir bölüm'],
      ['report-partial.jpg', 'Harf notu olmayan kısmi analiz kapağı', 'Kısmi analiz, henüz not yok'],
    ],
    dlFull: 'Tam örnek rapor (PDF, 17 sayfa)',
    dlPartial: 'Kısmi analiz örneği (PDF, 8 sayfa)',
  },
  offer: {
    h2: 'Bir kez ödeyin, istediğiniz kadar site analiz edin',
    lead: 'Abonelik yok, rapor başına ücret yok.',
    head: 'İndirdiğiniz dosyada',
    stack: [
      ['auditpro.html', 'Analiz aracı, sürüm 1.5. Tarayıcınızda açılır.'],
      ['QuickStart.html', 'Yazdırabileceğiniz adım adım rehber (İngilizce).'],
      ['İki örnek rapor', 'Biri tam, biri kısmi analiz, PDF olarak.'],
      ['README.txt', 'Puanlama, marka ayarları ve yedekleme (İngilizce).'],
    ],
    priceNote: 'Tek seferlik ödeme. Tek kişi ya da tek ajans lisansı.',
    cta: 'AuditPro’yu Etsy’den Al',
    secure: 'Ödemeyi Etsy alır. Dosyayı hemen ardından indirirsiniz.',
    guarantee: '{days} gün koşulsuz iade garantisi',
  },
  honest: {
    h2: 'İncelemeyi siz yaparsınız, belgeleri AuditPro hazırlar',
    lead: 'AuditPro otomatik bir tarayıcı değildir. Siteyi taramaz, tahmin yürütmez; bu yüzden rapordaki her bulgunun arkasında durabilirsiniz.',
    yesTitle: 'Ne yapar',
    yes: ['Her site için aynı 211 maddeyi, ipuçlarıyla birlikte verir', 'Cevaplarınızı puanlar ve önce düzeltilecekleri sıralar', 'Raporu, slaytları ve teklifi hazırlar', 'Tek bir dosyadan, internetsiz çalışır'],
    noTitle: 'Ne yapmaz',
    no: ['Siteleri kendi kendine taramaz', 'Müşterinizin verisini hiçbir yere yüklemez', 'Aylık ücret almaz', 'Yeniden satışa ve ajans dışında paylaşıma izin vermez'],
  },
  faq: {
    h2: 'Satın almadan önce aklınıza gelenler',
    items: [
      ['Uygulama ve raporlar Türkçe mi?', 'Hayır, uygulama ve PDF raporlar İngilizce. Türkçe karakterli müşteri ve ajans adları doğru basılır. Teklif metnini düzenleyebildiğiniz için teklifi Türkçe yazabilirsiniz.'],
      ['Siteleri otomatik tarıyor mu?', 'Hayır. Maddeleri siz kontrol eder (ipucunda önerildiğinde Search Console veya PageSpeed Insights gibi araçlarla) ve sonucu işaretlersiniz. AuditPro bunu puanlar; raporu, sunumu ve teklifi hazırlar.'],
      ['Ödemeden sonra ne alıyorum?', 'auditpro.html (uygulamanın kendisi), Hızlı Başlangıç rehberi, iki örnek rapor ve README içeren bir ZIP dosyası. ZIP’i açıp auditpro.html’e çift tıklamanız yeterli.'],
      ['Ödemeyi nasıl yapıyorum, fiyat neden dolar?', 'Satış Etsy üzerinden yapılıyor ve fiyat 14,90 ABD doları. Etsy, Türkiye’deki alıcılara dijital ürünlerde %20 KDV ekler; ödeme ekranında KDV dahil 17,88 ABD doları görürsünüz. Türk banka kartınızla ödeyebilirsiniz; bankanız tutarı günün kuruyla TL’ye çevirir (bazı bankalar küçük bir döviz komisyonu ekleyebilir). Ödemeden sonra dosya Etsy’de Satın Alımlar bölümünden indirilir.'],
      ['Telefonda kullanabilir miyim?', 'Telefonda açılır, ancak analiz yapmak ve PDF almak için Chrome veya Edge yüklü bir bilgisayar en iyisidir.'],
      ['Kurulum ya da hesap gerekiyor mu?', 'Hayır. Kurulum ve hesap yok, internet bağlantısı olmadan da çalışır.'],
      ['Verilerim nerede saklanıyor?', 'Kendi bilgisayarınızdaki tarayıcıda. Hiçbir şey sunucuya gönderilmez. Tarayıcı verilerini silmek analizlerinizi de siler; bu yüzden düzenli yedek alın: All audits, ardından Backup, ardından Export backup.'],
      ['211 maddenin hepsini cevaplamak zorunda mıyım?', 'Hayır. Boş bıraktığınız ya da N/A işaretlediğiniz maddeler puana girmez. Siteye uyan maddelerin %60’ını cevaplayana kadar puanı harf notu olmadan görürsünüz.'],
      ['Abonelik mi?', 'Hayır. Bir kez ödersiniz ve istediğiniz kadar analiz yaparsınız.'],
      ['Ekibim kullanabilir mi?', 'Lisans tek kişiyi veya tek ajansı kapsar. Yeniden satış ve paylaşım yapılamaz.'],
    ],
  },
  final: {
    h2: 'Sıradaki müşterinizin sitesini AuditPro ile analiz edin',
    lead: '211 madde, markalı rapor, sunum ve teklif. Tek seferlik {price}.',
    cta: 'AuditPro’yu Al',
  },
  mbar: 'Tek ödeme, hemen indirin',
  footer: 'AuditPro, Tonguç Karaçay’ın bir ürünüdür',
  lightboxClose: 'Kapat',
  lightboxLabel: 'Büyütülmüş görsel',
  thanks: {
    metaTitle: 'AuditPro’yu aldığınız için teşekkürler',
    h1: 'Teşekkürler, AuditPro artık sizin.',
    lead: 'Dosyanız Etsy hesabınızda Satın Alımlar bölümünde ve Etsy’den gelen e-postada. İlk analizinize şöyle başlayabilirsiniz.',
    steps: [
      ['ZIP dosyasını açın', 'Windows’ta ZIP’e sağ tıklayıp Tümünü Ayıkla’yı seçin, Mac’te çift tıklayın.'],
      ['auditpro.html’i Chrome veya Edge’de açın', 'Kurulum yok, doğrudan tarayıcınızda açılır.'],
      ['“Load demo audit” düğmesine basın', 'Bitmiş bir analizde sonucu, PDF raporu, sunumu ve teklifi inceleyin.'],
      ['Markanızı ekleyin', 'All audits ekranında Your branding bölümüne ajans adı, logo, renk, e-posta ve randevu linkinizi girin.'],
      ['İlk analizinizi başlatın', 'New audit’e basın, müşterinin sitesini yazın ve cevaplamaya başlayın.'],
    ],
    tip: 'Analizleriniz bu tarayıcıda saklanır. Düzenli yedek alın: All audits, ardından Backup, ardından Export backup.',
    help: 'İndirme linkini bulamadınız mı?',
    helpLink: 'Bana ulaşın',
  },
};

export const AUDITPRO_COPY: Record<FunnelLocale, AuditProCopy> = { tr, en };
export const AUDITPRO_IMG = IMG;
