import { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ogImage } from "@/lib/og-image";
import ServicePage, { inlineLink, type ServicePageContent } from "@/components/services/ServicePage";

const title = "Google Ads Danışmanlığı ve Reklam Yönetimi | Tonguç Karaçay";
const description =
  "Google Ads danışmanlığı: dönüşüm ölçümü, kampanya ve bütçe yönetimi, Meta ve YouTube reklamları. Bütçe hesabını görün, ücretsiz ön analiz isteyin.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://tonguckaracay.com/hizmetler/online-reklamcilik",
    languages: {
      tr: "https://tonguckaracay.com/hizmetler/online-reklamcilik",
      en: "https://tonguckaracay.com/en/services/online-advertising",
      "x-default": "https://tonguckaracay.com/en/services/online-advertising",
    },
  },
  openGraph: {
    images: [ogImage.tr],
    title,
    description,
    type: "website",
    url: "https://tonguckaracay.com/hizmetler/online-reklamcilik",
  },
};

const content: ServicePageContent = {
  id: "ads",
  locale: "tr",
  url: "https://tonguckaracay.com/hizmetler/online-reklamcilik",
  home: { label: "Ana Sayfa", href: "/", url: "https://tonguckaracay.com" },
  breadcrumb: "Online Reklamcılık",
  h1: "Google Ads Danışmanlığı ve Reklam Yönetimi",
  lead: "Reklam bütçenizin hangi aramalara ve kitlelere gittiğini, karşılığında kaç talep ya da satış geldiğini görünür hale getiririm. Google Ads'in yanında Meta (Instagram, Facebook) ve YouTube reklamlarını da aynı hedefle yönetirim.",
  cta: "Ücretsiz ön analiz isteyin",
  processCta: "Süreci görün",
  proof: "26+ yıl dijital deneyim · Hesap sizin adınıza kalır · İstanbul merkezli, uzaktan çalışma",
  answer: {
    title: "Google Ads danışmanlığı nedir?",
    body: (
      <>
        <p>
          Google Ads danışmanlığı, reklam hesabının hedefini, ölçümünü, kampanya yapısını ve bütçe dağılımını belirleyip sonuçlara göre düzelten uzmanlık hizmetidir. Danışman hesabı sizin yerinize yönetebilir ya da hesabı yöneten ekibinize yön verebilir.
        </p>
        <p>
          İşin en çok atlanan parçası ölçümdür. Hangi tıklamanın telefona, forma ya da siparişe döndüğü bilinmiyorsa bütçeyi artırmak da kısmak da tahmindir.
        </p>
      </>
    ),
  },
  compare: {
    title: "Google Ads mi, Meta reklamları mı?",
    intro: "Ürününüz zaten aranıyorsa Google aramadan başlamak çoğu zaman mantıklıdır. Aranmayan ama görünce ilgi çeken ürünlerde Meta öne geçebilir.",
    head: ["", "Google Ads (arama)", "Meta reklamları"],
    rows: [
      ["Kişi o anda ne yapıyor", "Bir çözüm arıyor", "Akışta geziniyor"],
      ["Hedefleme", "Arama terimi, konum, cihaz", "İlgi, davranış, kendi müşteri listeniz"],
      ["Sonucu belirleyen", "Arama ile sayfanın uyumu", "Görsel, video ve teklif"],
      ["Güçlü olduğu yer", "Acil ihtiyaç, hizmet, belirli ürün", "Yeni ürün, görsel ürün, tekrar hatırlatma"],
      ["Sınırı", "Talep azsa büyümez", "İlgi satın alma niyeti demek değildir"],
    ],
  },
  scope: {
    title: "Reklam yönetimi kapsamı",
    intro: "Yalnızca hesap incelemesi de alabilirsiniz, aylık yönetim de.",
    items: [
      {
        title: "Dönüşüm ölçümü",
        desc: (
          <>
            Form, telefon, WhatsApp ve satış ölçümünü kurar ya da mevcut kurulumu denetlerim. Google bu özelliği, <a href="https://support.google.com/google-ads/answer/1722022?hl=tr" className={inlineLink}>reklamla etkileşimden sonra sitede yapılan işlemleri izlemek</a> için sunuyor.
          </>
        ),
      },
      { title: "Arama kampanyaları", desc: "Anahtar kelimeleri hizmetlerinize göre gruplar, alakasız aramaları negatif listeye alırım. Arama terimleri raporu düzenli okunur; bütçe kaçağı en çok burada görünür." },
      { title: "Alışveriş ve Performance Max", desc: "E-ticaret için ürün verisini, kâr marjını ve ürün gruplarını düzenlerim. Otomatik kampanyaya hangi sinyali verdiğiniz, ne getirdiği kadar önemlidir." },
      { title: "Meta ve YouTube reklamları", desc: "Kitle, görsel ve teklif denemelerini planlarım. Her testte tek bir şeyi değiştiririz ki sonucu neyin getirdiği anlaşılsın." },
      { title: "Yeniden pazarlama", desc: "Siteyi gezip işlem yapmayanlara sınırlı süre ve sıklıkla yeniden ulaşırız. Satın alan kişi listeden çıkarılır." },
      {
        title: "Açılış sayfası",
        desc: (
          <>
            Google, reklam sıralamasında <a href="https://support.google.com/google-ads/answer/1722122?hl=tr" className={inlineLink}>reklamın ve açılış sayfasının kalitesini</a> de hesaba katıyor. Sayfa zayıfsa düzeltmeyi <Link href="/hizmetler/ui-ux-tasarim" className={inlineLink}>UI/UX tasarımı</Link> tarafında planlarım.
          </>
        ),
      },
    ],
  },
  process: {
    title: "Reklam yönetimi nasıl ilerler?",
    intro: "Kampanya açmak ortadaki adımdır. Önce neyi sayacağımızı kararlaştırırız.",
    steps: [
      { title: "Ücretsiz ön analiz", desc: "Sitenizi, hedefinizi ve varsa mevcut reklamlarınızı anlatırsınız. İlk göze çarpan sorunları ve fırsatları yazılı iletirim." },
      { title: "Hesap ve ölçüm incelemesi", desc: "Mevcut hesaba erişimle arama terimlerine, dönüşümlere ve bütçe dağılımına bakarım. Çıktı: boşa giden harcama ve eksik ölçüm listesi." },
      { title: "Hedef ve bütçe", desc: "Bir müşterinin size bırakabildiği kârdan yola çıkarak kabul edilebilir müşteri maliyetini birlikte hesaplarız." },
      { title: "Kurulum", desc: "Kampanya, reklam metni ve ölçümü hazırlarım. Onayınız olmadan reklam yayına girmez ve bütçe değişmez." },
      { title: "Düzenli bakım ve rapor", desc: "Aramaları, reklamları ve bütçeyi gözden geçirir, ayda bir ne değiştiğini ve neden değiştiğini yazarım." },
    ],
  },
  measure: {
    title: "Reklamın kazandırdığı nasıl ölçülür?",
    intro: "Tıklama ve gösterim ara değerdir. Karar, müşteri başına maliyet ve o müşterinin bıraktığı kâra bakılarak verilir.",
    items: [
      { title: "Müşteri kazanma maliyeti", desc: "Harcama, gerçek müşteri sayısına bölünür; yalnızca form sayısına değil." },
      { title: "Reklam harcamasının getirisi (ROAS)", desc: "1 TL harcamaya karşılık kaç TL ciro geldi? Kâr marjı düşükse yüksek ROAS bile zarar ettirebilir." },
      { title: "Talep kalitesi", desc: "Gelen form ya da aramaların kaçı gerçekten müşteri adayı?" },
      { title: "Alakasız arama payı", desc: "Bütçenin ne kadarı sizinle ilgisi olmayan aramalara gidiyor?" },
    ],
    note: (
      <>
        Google&apos;ın teklif stratejisi raporundaki “öğreniyor” durumu <a href="https://support.google.com/google-ads/answer/13020501?hl=tr" className={inlineLink}>en fazla 7 gün</a> sürer. Bu, kampanyanın bir haftada oturacağı anlamına gelmez; karar için yeterli dönüşüm birikmesini bekleriz.
      </>
    ),
  },
  extra: [
    {
      title: "Google Ads bütçesi nasıl hesaplanır?",
      intro: "Herkese uyan bir en düşük bütçe yoktur. Hesabı hedeften geriye doğru yapın. Aşağıdaki rakamlar yalnızca örnektir, piyasa ortalaması değildir.",
      items: [
        { title: "1. Kaç talep gerekiyor?", desc: "Ayda 5 yeni müşteri istiyorsunuz ve 4 talepten 1'i müşteriye dönüyor: 20 talep gerekir." },
        { title: "2. Kaç tıklama gerekiyor?", desc: "Sayfanıza gelen her 50 kişiden 1'i form dolduruyor: 20 talep için 1.000 tıklama gerekir." },
        { title: "3. Bütçe ne olur?", desc: "Tıklama 20 TL ise aylık bütçe 20.000 TL, müşteri başına maliyet 4.000 TL olur." },
        { title: "4. Bu size kazandırır mı?", desc: "Müşteri size 4.000 TL'den az kâr bırakıyorsa bütçeyi değil, sayfayı, teklifi ya da hedef aramaları düzeltmek gerekir." },
        {
          title: "Günlük harcama neden değişir?",
          desc: (
            <>
              Çoğu kampanyada Google bir gün <a href="https://support.google.com/google-ads/answer/2375423?hl=tr" className={inlineLink}>günlük ortalama bütçenizin iki katına kadar</a> harcayabilir; aylık toplam ise günlük ortalamanın 30,4 katını geçmez.
            </>
          ),
        },
      ],
    },
    {
      title: "Google Ads uzmanı seçerken ne sormalısınız?",
      intro: "Ajansla da serbest uzmanla da çalışsanız aynı sorular geçerlidir.",
      items: [
        {
          title: "Hesap kimin adına açılacak?",
          desc: (
            <>
              Hesap ve ödeme sizin adınıza olmalı. Uzman, yönetici hesabıyla bağlanır; hesapta yönetici erişiminiz varsa <a href="https://support.google.com/google-ads/answer/6139186?hl=tr" className={inlineLink}>bağlantıyı istediğiniz zaman kaldırabilirsiniz</a>.
            </>
          ),
        },
        { title: "Yönetim ücreti ile reklam bütçesi ayrı mı?", desc: "İki tutar ayrı yazılmalı. Google'a ne ödendiğini kendi hesabınızdan görebilmelisiniz." },
        { title: "Neyi dönüşüm sayıyorsunuz?", desc: "Sayfa görüntülemeyi dönüşüm sayan bir rapor iyi görünür ama satışı göstermez." },
        { title: "İlk ay neyi değiştireceksiniz?", desc: "İyi yanıt hesabınıza özeldir. Hesaba bakmadan sonuç sözü verilmesi uyarı işaretidir." },
      ],
    },
  ],
  fit: {
    title: "Google Ads size uygun mu?",
    yesTitle: "Uygun olduğu durumlar",
    yes: [
      "Hizmetiniz ya da ürününüz Google'da aranıyor",
      "Talep geldiğinde aynı gün dönebiliyorsunuz",
      "Reklam veriyorsunuz ama hangisinin sattığını bilmiyorsunuz",
      "Kısa sürede talep görmeniz gerekiyor",
    ],
    noTitle: "Önce başka çözüm düşünün",
    no: [
      "Kâr marjınız müşteri kazanma maliyetini karşılamıyor",
      "Siteniz telefonda çalışmıyor ya da form yok: önce sayfa düzeltilmeli",
      "Yeterli dönüşüm biriktirecek bütçe yok: tek bir hizmet ve bölgeyle başlayın",
    ],
  },
  cost: {
    title: "Google Ads danışmanlık ücreti neye göre belirlenir?",
    intro: "Yönetim ücreti reklam bütçesinden ayrıdır ve ön analizden sonra kapsama göre yazılır. Belirleyenler:",
    factors: [
      "Kampanya, ürün ve ülke sayısı",
      "Yalnızca Google mı, Meta ve YouTube da var mı",
      "Ölçümün sıfırdan kurulup kurulmayacağı",
      "Görsel, video ve açılış sayfası hazırlığı",
      "Tek seferlik inceleme mi, aylık yönetim mi",
    ],
    note: "Reklam bedelini doğrudan Google'a ya da Meta'ya siz ödersiniz.",
  },
  about: {
    title: "Kiminle çalışırsınız?",
    body: (
      <>
        <p>
          Ben Tonguç Karaçay. 26 yılı aşkın süredir dijital ürün, kullanıcı deneyimi ve büyüme alanında çalışıyorum.
        </p>
        <p>
          Reklama ürün tarafından da baktım: ABD merkezli eva.guru&apos;da Amazon reklamlarını otomatikleştiren platformun UX/UI çalışmalarına liderlik ettim. Çalışma teklif yönetimi, kampanya analizi ve karar destek ekranlarını kapsıyordu.
        </p>
        <p>
          Ayrıntılar <Link href="/hakkimda" className={inlineLink}>hakkımda sayfasında</Link>.
        </p>
      </>
    ),
  },
  faqTitle: "Sık sorulan sorular",
  faqs: [
    { question: "Google Ads uzmanı ne iş yapar?", answer: "Google Ads uzmanı ölçümü kurar, anahtar kelime ve kampanyaları düzenler, reklam metinlerini dener, bütçeyi sonuç getiren alanlara taşır ve yapılanları raporlar." },
    { question: "Google Ads sonuçları ne zaman görülür?", answer: "Reklamlar onaylandıktan sonra tıklama kısa sürede gelebilir. Hangi kampanyanın müşteri getirdiğini anlamak ise dönüşüm sayısına bağlıdır; az tıklama alan hesaplarda daha uzun sürer." },
    { question: "Google'a reklam vermek SEO sıralamamı yükseltir mi?", answer: "Hayır. Google, ücretli arama harcamasının organik sıralamaya etkisi olmadığını belirtiyor. İkisi ayrı çalışır ama arama terimi verisi SEO planında kullanılabilir." },
    { question: "Mevcut Google Ads hesabımı inceler misiniz?", answer: "Evet. Tek seferlik inceleme alabilir, çıkan listeyi kendi ekibinizle ya da ajansınızla uygulayabilirsiniz." },
    { question: "Reklam metinlerinde yapay zeka kullanıyor musunuz?", answer: "Metin ve görsel seçeneği üretirken kullanıyorum. Hangi reklamın yayına gireceğine, vaatlerin doğruluğuna ve bütçeye insan karar verir." },
  ],
  reading: {
    title: "Önce kendiniz öğrenmek isterseniz",
    links: [
      { href: "/google-ads-kampanya-optimizasyonu-rehberi", label: "Google Ads optimizasyonu rehberi" },
      { href: "/yapay-zeka-ile-ucretsiz-reklam-yapma", label: "Yapay zeka ile ücretsiz reklam hazırlama" },
      { href: "/hizmetler/seo-danismanligi", label: "Uzun vadeli görünürlük: SEO danışmanlığı" },
    ],
  },
  final: {
    title: "Reklam bütçenize birlikte bakalım",
    body: "Sitenizi, hedefinizi ve reklam veriyorsanız yaklaşık aylık bütçenizi yazın. İlk değerlendirmeyi birkaç iş günü içinde yazılı olarak iletirim.",
    email: "E-posta gönderin",
  },
  service: {
    name: "Google Ads Danışmanlığı ve Reklam Yönetimi",
    description: "Google Ads, Meta ve YouTube reklamları için dönüşüm ölçümü, kampanya kurulumu, bütçe yönetimi ve aylık raporlama.",
    type: "Google Ads danışmanlığı",
    areaServed: "TR",
  },
  reviewed: { label: "Son güncelleme: 26 Aralık 2026", iso: "2026-12-26" },
};

type Props = { params: { locale: string } };

export default function OnlineReklamcilikPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  return <ServicePage content={content} />;
}
