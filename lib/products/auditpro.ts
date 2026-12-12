// AuditPro sales funnel — single source of truth for prices, checkout links,
// ad tracking and all page copy (TR + EN). The TR page lives at
// /urunler/auditpro and the EN page at /en/products/auditpro; both render
// components/auditpro/AuditProFunnel.tsx with the copy below.
//
// Checkout is the Etsy listing (fixed US$39). Etsy adds Turkish VAT (20%) for
// buyers in Turkey, so the TR page shows "$39 + KDV" (taxNote).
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
  tr: { price: '$39', oldPrice: null, value: 39, currency: 'USD', checkoutUrl: 'https://www.etsy.com/listing/4510766367/white-label-website-audit-toolkit-for', refundDays: 0, taxNote: '+ KDV' },
  en: { price: '$39', oldPrice: null, value: 39, currency: 'USD', checkoutUrl: 'https://www.etsy.com/listing/4510766367/white-label-website-audit-toolkit-for', refundDays: 0, taxNote: null },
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
    title: 'AuditPro — 211-Point Website Audit Toolkit | Tonguç Karaçay',
    description: 'Run a 211-point UX, SEO, CRO and AI-visibility audit and hand clients a branded PDF report, presentation and proposal. One-time payment.',
  },
  nav: { buy: 'Get AuditPro', lang: 'Türkçe' },
  hero: {
    badge: 'For freelancers, agencies & consultants',
    h1a: 'Sell website audits that look ',
    h1hl: 'agency-made',
    h1b: '',
    lead: 'Review a site with a 211-point checklist, and AuditPro turns your findings into a branded PDF report, a client presentation and a proposal.',
    checks: [
      'UX, SEO, CRO and AI-search visibility in one audit',
      'Your logo and colours on every report',
      'Pay once. No subscription. Works offline.',
    ],
    cta: 'Get AuditPro —',
    ghost: 'See a sample report',
    noteStrong: 'Instant download',
    note: ' · Chrome or Edge on Windows & Mac',
    chip: 'Branded PDF ready',
    alt: 'AuditPro dashboard: audit score 81%, grade B, 20 issues found and scores for five categories',
    paperAlt: 'First page of a branded PDF audit report with score 86/100, grade B',
  },
  strip: [
    ['✅', '211 checkpoints'],
    ['🏷️', 'White-label PDF'],
    ['🖥️', 'Client presentation'],
    ['📝', 'Proposal generator'],
    ['🔒', 'Data stays on your device'],
  ],
  deliver: {
    eyebrow: 'One audit → four deliverables',
    h2: 'Everything you hand your client',
    lead: 'Do the review once. AuditPro builds the rest from the same answers.',
    swipe: 'Swipe to see all four →',
    slides: [
      { num: '01 · THE AUDIT', title: '211-point checklist', text: 'Mark Pass, Partial, Fail or N/A. Each item tells you how to check it.', img: 'form-crop.jpg', w: 1600, h: 966, doc: false, alt: 'Audit checklist with Pass, Partial, Fail and N/A per checkpoint' },
      { num: '02 · THE REPORT', title: 'Branded PDF report', text: 'Score, grade, priority issues, why they matter and what to fix — under your logo.', img: 'pdf-full-1.jpg', w: 910, h: 1287, doc: true, alt: 'PDF report page with executive summary and top priority issues' },
      { num: '03 · THE MEETING', title: '5-slide presentation', text: 'Fullscreen and made for Zoom. Score, categories, opportunities and next steps.', img: 'present.jpg', w: 1600, h: 1000, doc: false, alt: 'Client presentation slide with overall score and five category scores' },
      { num: '04 · THE SALE', title: 'Ready-made proposal', text: 'Summary, scope and Starter / Growth / Premium options. You add your prices.', img: 'proposal.jpg', w: 1600, h: 1000, doc: false, alt: 'Website audit proposal with executive summary and critical issues' },
    ],
  },
  ps: {
    eyebrow: 'Why AuditPro',
    h2: 'Stop rebuilding audits from scratch',
    beforeTitle: '😩 Without a system',
    before: [
      'Every audit starts from a blank document',
      'Things get missed because there’s no fixed checklist',
      'Reports list problems, but the client doesn’t know what to do first',
      'Writing the proposal takes another evening',
    ],
    afterTitle: '😎 With AuditPro',
    after: [
      'The same 211-point process for every site',
      'A score and grade the client understands at a glance',
      'Issues ranked by impact, with the fix next to each one',
      'The proposal is written from the audit for you',
    ],
  },
  demo: {
    eyebrow: 'For freelancers & agencies',
    h2: 'Show clients exactly what you did',
    lead: 'Watch the real AuditPro screen: review the site on 211 points, deliver a branded report, send the proposal. Under 45 seconds.',
    sound: 'Watch with sound',
    label: 'AuditPro demo: entering a client site, marking checks, the score dashboard, top fixes, white-label PDF and proposal',
  },
  steps: {
    eyebrow: 'How it works',
    h2: 'From first look to proposal in 3 steps',
    items: [
      ['Review the site', 'Go through the five category tabs and mark each checkpoint. Skip what doesn’t apply — the score adjusts.'],
      ['Export your report', 'Add your agency name, logo and colour once. Every PDF comes out branded.'],
      ['Present and propose', 'Walk the client through the slides, then send the proposal with your prices.'],
    ],
  },
  features: [
    { tag: 'White label', h2: 'Your brand, not ours', lead: 'Set it once and every report, slide and proposal carries your identity.', items: ['Agency logo, client logo and brand colour', 'Email and booking link built into proposals', 'Accented client names print correctly'], img: 'whitelabel.jpg', alt: 'White label settings with agency name, brand colour and a branded report preview' },
    { tag: 'Scoring', h2: 'A score your client gets in 5 seconds', lead: 'An overall score, a letter grade and a score per category, with the weakest area highlighted.', items: ['Top 5 fixes ranked by impact', 'Grades only appear once enough of the site is reviewed', 'Autosaves after every answer'], img: 'dashboard.jpg', alt: 'Audit dashboard with overall score, category scores and top 5 fixes' },
  ],
  cats: {
    eyebrow: 'What you audit',
    h2: '5 categories, 211 checkpoints',
    lead: 'Classic SEO and UX — plus conversion and the layer most audits skip: AI-search visibility.',
    items: [
      ['65', 'Technical SEO', 'Indexing, Core Web Vitals, structured data, sitemaps', '#0284c7'],
      ['50', 'On-Page & Content', 'Titles, meta, headings, content quality, internal links', '#7c3aed'],
      ['40', 'UX Heuristics', 'Navigation, mobile, accessibility, clarity', '#059669'],
      ['35', 'Conversion & CTA', 'CTAs, forms, trust signals, checkout', '#d97706'],
      ['21', 'AI & SERP Visibility', 'AI-search readiness, snippets, E-E-A-T, FAQ schema', '#0891b2'],
    ],
  },
  report: {
    eyebrow: 'See it before you buy',
    h2: 'Look inside a real report',
    lead: 'These pages are an actual AuditPro export. Tap to enlarge, or download the full PDF.',
    pages: [
      ['pdf-full-0.jpg', 'Report cover: 86/100, grade B, section scores', 'Score overview'],
      ['pdf-full-1.jpg', 'Executive summary and top priority issues', 'Priority issues'],
      ['pdf-full-3.jpg', 'Technical SEO checklist results', 'Category detail'],
      ['pdf-partial-0.jpg', 'Partial audit report with grade withheld', 'Quick (partial) audit'],
    ],
    dlFull: '⬇ Full sample report (17 pages)',
    dlPartial: '⬇ Quick audit sample (13 pages)',
  },
  offer: {
    eyebrow: 'The offer',
    h2: 'Pay once. Audit as many sites as you like.',
    lead: 'No subscription and no per-report fees.',
    head: 'Everything in AuditPro v1.4.1',
    stack: [
      ['211-point audit checklist', '5 categories'],
      ['White-label PDF reports', 'unlimited'],
      ['Client presentation mode', '5 slides'],
      ['Proposal generator', '3 packages'],
      ['Quick Start guide + 2 sample reports', 'included'],
      ['Backup & restore', 'included'],
    ],
    priceNote: 'One-time payment · single-agency licence',
    cta: 'Get instant access →',
    secure: ['⚡ Instant download', '🔒 Secure checkout', '💾 Works offline'],
    guarantee: '🛡 {days}-day money-back guarantee',
  },
  honest: {
    eyebrow: 'Know what you’re buying',
    h2: 'A toolkit for your expertise — not a robot',
    lead: 'AuditPro structures and scores your own review. It doesn’t crawl websites or guess, so every finding in the report is one you can stand behind.',
    yesTitle: 'AuditPro is',
    yes: ['A manual 211-point checklist with how-to hints', 'A scoring engine with coverage-aware grades', 'A PDF, presentation and proposal generator', 'A single file that runs offline in Chrome or Edge'],
    noTitle: 'AuditPro is not',
    no: ['An automatic crawler or SEO scanner', 'A subscription or cloud service', 'Uploading your client data anywhere', 'Licensed for resale — one person or agency'],
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Questions before you buy',
    items: [
      ['Does it scan websites automatically?', 'No. You review each checkpoint — using tools like Search Console or PageSpeed Insights where the hint suggests — and mark the result. AuditPro scores it and builds the report, presentation and proposal.'],
      ['What do I get after paying?', 'A ZIP file with auditpro.html (the tool), a Quick Start guide, two sample reports and a README. Unzip it and double-click auditpro.html.'],
      ['Can I use it on my phone?', 'You can open it on a phone, but audits and PDF export work best on a computer with Chrome or Edge.'],
      ['Do I need to install anything or make an account?', 'No installation, no account and no internet connection needed.'],
      ['Where is my data stored?', 'In your browser on your own computer — nothing is sent to a server. Use Export Backup regularly; clearing browser data erases your audits.'],
      ['Do I have to check all 211 items?', 'No. Blank items are left out of the score. Below 60% coverage you get a clearly labelled preliminary score instead of a letter grade.'],
      ['Is it a subscription?', 'No. You pay once and run as many audits as you like.'],
      ['Can my team use it?', 'The licence covers one person or one agency. Resale or redistribution isn’t allowed.'],
    ],
  },
  final: {
    h2: 'Your next audit could be a proposal by tonight',
    lead: '211 checkpoints, a branded report and a ready proposal — for a one-time {price}.',
    cta: 'Get AuditPro now →',
  },
  mbar: 'One-time · instant download',
  footer: 'A product by Tonguç Karaçay',
  lightboxClose: 'Close',
  lightboxLabel: 'Enlarged image',
  thanks: {
    metaTitle: 'Thank you — AuditPro',
    h1: 'You’re in. Welcome to AuditPro.',
    lead: 'Your download link is on the checkout confirmation and in your email. Here’s how to run your first audit in the next 10 minutes.',
    steps: [
      ['Unzip the download', 'Right-click the ZIP → Extract All (Windows) or double-click it (Mac).'],
      ['Open auditpro.html in Chrome or Edge', 'No installation — it opens straight in your browser.'],
      ['Click “Load Demo Audit”', 'Explore a finished audit, the PDF export, the presentation and the proposal.'],
      ['Add your branding', 'White Label PDF → agency name, logo, colour, email and booking link.'],
      ['Start your first real audit', 'New Audit → enter the client’s website and work through the five tabs.'],
    ],
    tip: '💾 Your audits are stored in this browser. Use White Label PDF → Data & Backup → Export Backup regularly.',
    help: 'Can’t find your download?',
    helpLink: 'Contact me',
  },
};

export type AuditProCopy = typeof en;

const tr: AuditProCopy = {
  meta: {
    title: 'AuditPro — 211 Maddelik Web Sitesi Analiz Aracı | Tonguç Karaçay',
    description: 'UX, SEO, dönüşüm ve yapay zeka görünürlüğünü 211 maddede analiz edin; müşterinize markalı PDF rapor, sunum ve teklif verin. Tek seferlik ödeme.',
  },
  nav: { buy: 'AuditPro’yu Al', lang: 'English' },
  hero: {
    badge: 'Freelancer, ajans ve danışmanlar için',
    h1a: 'Web sitesi analizlerinizi ',
    h1hl: 'ajans kalitesinde',
    h1b: ' teslim edin',
    lead: 'Siteyi 211 maddelik kontrol listesiyle inceleyin; AuditPro bulgularınızı markalı bir PDF rapora, müşteri sunumuna ve teklife dönüştürsün.',
    checks: [
      'UX, SEO, dönüşüm ve yapay zeka araması tek analizde',
      'Her raporda sizin logonuz ve renkleriniz',
      'Tek seferlik ödeme. Abonelik yok. İnternetsiz çalışır.',
    ],
    cta: 'AuditPro’yu Al —',
    ghost: 'Örnek raporu gör',
    noteStrong: 'Anında indirme',
    note: ' · Windows ve Mac’te Chrome veya Edge',
    chip: 'Markalı PDF hazır',
    alt: 'AuditPro paneli: %81 analiz skoru, B notu, 20 bulgu ve beş kategori skoru',
    paperAlt: 'Markalı PDF raporun ilk sayfası: 86/100 skor, B notu',
  },
  strip: [
    ['✅', '211 kontrol maddesi'],
    ['🏷️', 'Markalı PDF rapor'],
    ['🖥️', 'Müşteri sunumu'],
    ['📝', 'Teklif oluşturucu'],
    ['🔒', 'Veriler cihazınızda kalır'],
  ],
  deliver: {
    eyebrow: 'Bir analiz → dört çıktı',
    h2: 'Müşterinize teslim ettiğiniz her şey',
    lead: 'İncelemeyi bir kez yapın, AuditPro gerisini aynı cevaplardan üretsin.',
    swipe: 'Dördünü de görmek için kaydırın →',
    slides: [
      { num: '01 · ANALİZ', title: '211 maddelik kontrol listesi', text: 'Her maddeyi Geçti, Kısmen, Kaldı veya Uygulanamaz olarak işaretleyin. Her madde nasıl kontrol edileceğini söyler.', img: 'form-crop.jpg', w: 1600, h: 966, doc: false, alt: 'Her maddede Pass, Partial, Fail ve N/A seçenekleri olan kontrol listesi' },
      { num: '02 · RAPOR', title: 'Markalı PDF rapor', text: 'Skor, harf notu, öncelikli sorunlar, neden önemli oldukları ve ne yapılmalı — sizin logonuzla.', img: 'pdf-full-1.jpg', w: 910, h: 1287, doc: true, alt: 'Yönetici özeti ve öncelikli sorunların yer aldığı PDF rapor sayfası' },
      { num: '03 · TOPLANTI', title: '5 slaytlık sunum', text: 'Tam ekran, Zoom için hazır. Skor, kategoriler, fırsatlar ve sonraki adımlar.', img: 'present.jpg', w: 1600, h: 1000, doc: false, alt: 'Genel skor ve beş kategori skorunu gösteren müşteri sunumu' },
      { num: '04 · SATIŞ', title: 'Hazır teklif', text: 'Özet, kapsam ve Başlangıç / Büyüme / Premium paketleri. Fiyatları siz yazarsınız.', img: 'proposal.jpg', w: 1600, h: 1000, doc: false, alt: 'Yönetici özeti ve kritik sorunlarla web sitesi analiz teklifi' },
    ],
  },
  ps: {
    eyebrow: 'Neden AuditPro',
    h2: 'Her analizi sıfırdan kurmayı bırakın',
    beforeTitle: '😩 Sistem olmadan',
    before: [
      'Her analiz boş bir belgeyle başlıyor',
      'Sabit bir liste olmadığı için bazı maddeler atlanıyor',
      'Rapor sorunları sıralıyor ama müşteri nereden başlayacağını bilmiyor',
      'Teklifi yazmak ayrıca bir akşamınızı alıyor',
    ],
    afterTitle: '😎 AuditPro ile',
    after: [
      'Her site için aynı 211 maddelik süreç',
      'Müşterinin bir bakışta anladığı skor ve harf notu',
      'Etkisine göre sıralanmış sorunlar ve her birinin yanında çözümü',
      'Teklif, analizden otomatik olarak yazılır',
    ],
  },
  demo: {
    eyebrow: 'Freelancer ve ajanslar için',
    h2: 'Yaptığınız işi müşteriye gösterin',
    lead: 'AuditPro’nun gerçek ekranını izleyin: siteyi 211 noktada inceleyin, markalı raporla teslim edin, teklifi gönderin. 45 saniyeden kısa.',
    sound: 'Sesli izle',
    label: 'AuditPro demosu: müşteri sitesini girme, kontrolleri işaretleme, skor paneli, öncelikli düzeltmeler, markalı PDF ve teklif',
  },
  steps: {
    eyebrow: 'Nasıl çalışır',
    h2: 'İlk bakıştan teklife 3 adım',
    items: [
      ['Siteyi inceleyin', 'Beş kategori sekmesinde ilerleyip her maddeyi işaretleyin. Siteye uymayanları atlayın, skor kendini ayarlar.'],
      ['Raporu dışa aktarın', 'Ajans adınızı, logonuzu ve renginizi bir kez girin. Her PDF markalı çıkar.'],
      ['Sunun ve teklif verin', 'Müşteriye slaytları gösterin, ardından fiyatlarınızla teklifi gönderin.'],
    ],
  },
  features: [
    { tag: 'Beyaz etiket', h2: 'Bizim değil, sizin markanız', lead: 'Bir kez ayarlayın; her rapor, slayt ve teklif sizin kimliğinizi taşısın.', items: ['Ajans logosu, müşteri logosu ve marka rengi', 'Tekliflerde e-posta ve randevu linki', 'Türkçe karakterli müşteri adları düzgün basılır'], img: 'whitelabel.jpg', alt: 'Ajans adı, marka rengi ve markalı rapor önizlemesi olan beyaz etiket ayarları' },
    { tag: 'Skorlama', h2: 'Müşterinin 5 saniyede anladığı skor', lead: 'Genel skor, harf notu ve kategori skorları; en zayıf alan öne çıkarılır.', items: ['Etkisine göre sıralanmış ilk 5 düzeltme', 'Harf notu ancak sitenin yeterli kısmı incelenince görünür', 'Her cevaptan sonra otomatik kayıt'], img: 'dashboard.jpg', alt: 'Genel skor, kategori skorları ve ilk 5 düzeltmenin yer aldığı analiz paneli' },
  ],
  cats: {
    eyebrow: 'Neleri analiz edersiniz',
    h2: '5 kategori, 211 kontrol maddesi',
    lead: 'Klasik SEO ve UX’in yanında dönüşüm ve çoğu analizin atladığı katman: yapay zeka aramalarında görünürlük.',
    items: [
      ['65', 'Teknik SEO', 'İndeksleme, Core Web Vitals, yapısal veri, site haritası', '#0284c7'],
      ['50', 'Sayfa İçi & İçerik', 'Başlıklar, meta, H etiketleri, içerik kalitesi, iç linkler', '#7c3aed'],
      ['40', 'Kullanılabilirlik (UX)', 'Navigasyon, mobil, erişilebilirlik, netlik', '#059669'],
      ['35', 'Dönüşüm & CTA', 'Butonlar, formlar, güven unsurları, ödeme adımı', '#d97706'],
      ['21', 'Yapay Zeka & SERP', 'Yapay zeka aramasına hazırlık, snippet, E-E-A-T, SSS şeması', '#0891b2'],
    ],
  },
  report: {
    eyebrow: 'Satın almadan önce görün',
    h2: 'Gerçek bir raporun içine bakın',
    lead: 'Bu sayfalar gerçek bir AuditPro çıktısı. Büyütmek için dokunun ya da PDF’in tamamını indirin.',
    pages: [
      ['pdf-full-0.jpg', 'Rapor kapağı: 86/100, B notu, bölüm skorları', 'Skor özeti'],
      ['pdf-full-1.jpg', 'Yönetici özeti ve öncelikli sorunlar', 'Öncelikli sorunlar'],
      ['pdf-full-3.jpg', 'Teknik SEO kontrol sonuçları', 'Kategori detayı'],
      ['pdf-partial-0.jpg', 'Notu henüz verilmemiş kısmi analiz raporu', 'Hızlı (kısmi) analiz'],
    ],
    dlFull: '⬇ Tam örnek rapor (17 sayfa)',
    dlPartial: '⬇ Hızlı analiz örneği (13 sayfa)',
  },
  offer: {
    eyebrow: 'Teklif',
    h2: 'Bir kez ödeyin, istediğiniz kadar site analiz edin.',
    lead: 'Abonelik yok, rapor başına ücret yok.',
    head: 'AuditPro v1.4.1’in tamamı',
    stack: [
      ['211 maddelik kontrol listesi', '5 kategori'],
      ['Markalı PDF raporlar', 'sınırsız'],
      ['Müşteri sunum modu', '5 slayt'],
      ['Teklif oluşturucu', '3 paket'],
      ['Hızlı Başlangıç rehberi + 2 örnek rapor', 'dahil'],
      ['Yedekleme ve geri yükleme', 'dahil'],
    ],
    priceNote: 'Tek seferlik ödeme · tek ajans lisansı',
    cta: 'Hemen erişim al →',
    secure: ['⚡ Anında indirme', '🔒 Güvenli ödeme', '💾 İnternetsiz çalışır'],
    guarantee: '🛡 {days} gün koşulsuz iade garantisi',
  },
  honest: {
    eyebrow: 'Ne aldığınızı bilin',
    h2: 'Uzmanlığınız için bir araç — robot değil',
    lead: 'AuditPro sizin incelemenizi düzenler ve puanlar. Siteyi otomatik taramaz, tahmin yürütmez; bu yüzden rapordaki her bulgunun arkasında durabilirsiniz.',
    yesTitle: 'AuditPro nedir',
    yes: ['Nasıl kontrol edileceği yazılı 211 maddelik manuel liste', 'Kapsama göre not veren bir skorlama motoru', 'PDF, sunum ve teklif üreticisi', 'Chrome veya Edge’de internetsiz çalışan tek bir dosya'],
    noTitle: 'AuditPro ne değildir',
    no: ['Otomatik site tarayıcısı ya da SEO botu', 'Abonelik ya da bulut hizmeti', 'Müşteri verilerinizi bir yere yükleyen bir sistem', 'Yeniden satış lisansı — tek kişi veya tek ajans içindir'],
  },
  faq: {
    eyebrow: 'SSS',
    h2: 'Satın almadan önce aklınıza gelenler',
    items: [
      ['Uygulama ve raporlar Türkçe mi?', 'Hayır, uygulamanın arayüzü ve PDF raporlar İngilizce. Türkçe karakterli müşteri ve ajans adları doğru basılır. Teklif metni düzenlenebilir olduğu için teklifi Türkçe yazabilirsiniz.'],
      ['Siteleri otomatik tarıyor mu?', 'Hayır. Her maddeyi siz kontrol edersiniz (ipucunda önerildiği gibi Search Console veya PageSpeed Insights gibi araçlarla) ve sonucu işaretlersiniz. AuditPro bunu puanlar; raporu, sunumu ve teklifi hazırlar.'],
      ['Ödemeden sonra ne alıyorum?', 'auditpro.html (uygulamanın kendisi), Hızlı Başlangıç rehberi, iki örnek rapor ve README içeren bir ZIP dosyası. ZIP’i açıp auditpro.html’e çift tıklamanız yeterli.'],
      ['Ödemeyi nasıl yapıyorum, fiyat neden dolar?', 'Satış Etsy üzerinden yapılıyor ve fiyat 39 ABD doları. Etsy, Türkiye’deki alıcılara dijital ürünlerde %20 KDV ekler; ödeme ekranında KDV dahil 46,80 ABD doları görürsünüz. Türk banka kartınızla ödeyebilirsiniz; bankanız tutarı günün kuruyla TL’ye çevirir (bazı bankalar küçük bir döviz komisyonu ekleyebilir). Ödemeden sonra dosya Etsy’de Satın Alımlar bölümünden indirilir.'],
      ['Telefonda kullanabilir miyim?', 'Telefonda açılır, ancak analiz yapmak ve PDF almak için Chrome veya Edge yüklü bir bilgisayar en iyisidir.'],
      ['Kurulum ya da hesap gerekiyor mu?', 'Kurulum, hesap ya da internet bağlantısı gerekmez.'],
      ['Verilerim nerede saklanıyor?', 'Kendi bilgisayarınızdaki tarayıcıda; hiçbir şey sunucuya gönderilmez. Düzenli olarak Export Backup ile yedek alın; tarayıcı verilerini silmek analizlerinizi de siler.'],
      ['211 maddenin hepsini doldurmak zorunda mıyım?', 'Hayır. Boş bırakılan maddeler skora dahil edilmez. Kapsam %60’ın altındaysa harf notu yerine açıkça belirtilmiş bir ön skor görürsünüz.'],
      ['Abonelik mi?', 'Hayır. Bir kez ödersiniz ve istediğiniz kadar analiz yaparsınız.'],
      ['Ekibim kullanabilir mi?', 'Lisans tek kişiyi veya tek ajansı kapsar. Yeniden satış ve paylaşım yapılamaz.'],
    ],
  },
  final: {
    h2: 'Bir sonraki analiziniz bu akşam teklife dönüşebilir',
    lead: '211 kontrol maddesi, markalı rapor ve hazır teklif — tek seferlik {price}.',
    cta: 'AuditPro’yu Şimdi Al →',
  },
  mbar: 'Tek seferlik · anında indirme',
  footer: 'Tonguç Karaçay’ın bir ürünüdür',
  lightboxClose: 'Kapat',
  lightboxLabel: 'Büyütülmüş görsel',
  thanks: {
    metaTitle: 'Teşekkürler — AuditPro',
    h1: 'Hoş geldiniz, AuditPro artık sizin.',
    lead: 'İndirme linkiniz ödeme onay ekranında ve e-postanızda. İlk analizinizi 10 dakika içinde şöyle başlatabilirsiniz:',
    steps: [
      ['ZIP dosyasını açın', 'Windows’ta ZIP’e sağ tıklayıp Tümünü Ayıkla’yı seçin, Mac’te çift tıklayın.'],
      ['auditpro.html’i Chrome veya Edge’de açın', 'Kurulum gerekmez, doğrudan tarayıcıda açılır.'],
      ['“Load Demo Audit”a tıklayın', 'Tamamlanmış bir analizi, PDF çıktısını, sunumu ve teklifi inceleyin.'],
      ['Markanızı ekleyin', 'White Label PDF → ajans adı, logo, renk, e-posta ve randevu linki.'],
      ['İlk gerçek analizinizi başlatın', 'New Audit → müşterinin sitesini girin ve beş sekmede ilerleyin.'],
    ],
    tip: '💾 Analizleriniz bu tarayıcıda saklanır. Düzenli olarak White Label PDF → Data & Backup → Export Backup ile yedek alın.',
    help: 'İndirme linkini bulamadınız mı?',
    helpLink: 'Bana ulaşın',
  },
};

export const AUDITPRO_COPY: Record<FunnelLocale, AuditProCopy> = { tr, en };
export const AUDITPRO_IMG = IMG;
