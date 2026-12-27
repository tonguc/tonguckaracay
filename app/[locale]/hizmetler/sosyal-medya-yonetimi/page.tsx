import { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ogImage } from "@/lib/og-image";
import ServicePage, { inlineLink, type ServicePageContent } from "@/components/services/ServicePage";

const title = "Sosyal Medya Yönetimi ve Danışmanlığı | Tonguç Karaçay";
const description =
  "Sosyal medya yönetimi: strateji, içerik takvimi, üretim, yayın ve aylık rapor. Fiyatı neyin değiştirdiğini görün, ücretsiz yazılı ön analiz isteyin.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://tonguckaracay.com/hizmetler/sosyal-medya-yonetimi",
    languages: {
      tr: "https://tonguckaracay.com/hizmetler/sosyal-medya-yonetimi",
      en: "https://tonguckaracay.com/en/services/social-media-management",
      "x-default": "https://tonguckaracay.com/en/services/social-media-management",
    },
  },
  openGraph: {
    images: [ogImage.tr],
    title,
    description,
    type: "website",
    url: "https://tonguckaracay.com/hizmetler/sosyal-medya-yonetimi",
  },
};

const content: ServicePageContent = {
  id: "social",
  locale: "tr",
  url: "https://tonguckaracay.com/hizmetler/sosyal-medya-yonetimi",
  home: { label: "Ana Sayfa", href: "/", url: "https://tonguckaracay.com" },
  breadcrumb: "Sosyal Medya Yönetimi",
  h1: "Sosyal Medya Yönetimi ve Danışmanlığı",
  lead: "Hangi platformda, kime, ne anlatacağınızı netleştirir; içerik takvimini hazırlar, onayladığınız paylaşımları yayınlar ve sonucu raporlarım. Ekibiniz varsa işi devralmadan yalnızca yön de verebilirim.",
  cta: "Ücretsiz ön analiz isteyin",
  processCta: "Süreci görün",
  proof: "26+ yıl dijital deneyim · Onayınız olmadan paylaşım yok · İstanbul merkezli, uzaktan çalışma",
  answer: {
    title: "Sosyal medya yönetimi nedir, neleri kapsar?",
    body: (
      <>
        <p>
          Sosyal medya yönetimi, bir işletmenin sosyal medya hesaplarının strateji, içerik üretimi, paylaşım, yorum ve mesaj takibi ile raporlama işlerinin düzenli olarak yürütülmesidir. Amaç her gün paylaşım yapmak değil, doğru kişilerin sizi hatırlamasını ve size ulaşmasını sağlamaktır.
        </p>
        <p>
          Reklam yönetimi ayrı bir iştir. Organik içerikle birlikte planlanabilir ama bütçesi ve ölçümü ayrı tutulur.
        </p>
      </>
    ),
  },
  compare: {
    title: "Yönetim mi, danışmanlık mı almalısınız?",
    intro: "İçeriği üretecek kimse yoksa yönetim, üreten bir ekip var ama yön eksikse danışmanlık daha uygundur.",
    head: ["", "Sosyal medya yönetimi", "Sosyal medya danışmanlığı"],
    rows: [
      ["İçeriği kim hazırlar", "Ben hazırlarım, siz onaylarsınız", "Ekibiniz hazırlar"],
      ["Benim işim", "Plan, üretim, yayın, takip, rapor", "Strateji, geri bildirim, eğitim"],
      ["Sizin ayıracağınız süre", "Bilgi, malzeme ve onay", "Üretimin tamamı"],
      ["Çalışma şekli", "Aylık", "Tek seferlik ya da belirli aralıklarla"],
      ["Kime uygun", "Ekibi olmayan işletme", "İçerik sorumlusu olan işletme"],
    ],
  },
  scope: {
    title: "Hizmet kapsamı",
    intro: "Kapsamı platform ve aylık içerik sayısıyla birlikte yazılı olarak belirleriz.",
    items: [
      { title: "Hesap ve rakip incelemesi", desc: "Son paylaşımların hangisinin mesaj, tıklama ya da kayıt getirdiğine bakarım. Rakiplerin ne paylaştığından çok, müşterinin hangi sorusunun yanıtsız kaldığını ararım." },
      { title: "Strateji ve konu başlıkları", desc: "Üç dört ana konu, marka dili ve her platformun görevi yazılır. Böylece “bugün ne paylaşsak?” sorusu ortadan kalkar." },
      { title: "İçerik üretimi", desc: "Metin, görsel, carousel ve kısa video kurgusu hazırlarım. Fotoğraf ya da video çekimi gerekiyorsa ayrıca planlanır." },
      { title: "Takvim ve yayın", desc: "Aylık takvimi önceden görürsünüz. Onayladığınız içerik yayınlanır, değişen gündeme göre takvim güncellenir." },
      { title: "Yorum ve mesajlar", desc: "Sık sorular için yanıt kalıpları hazırlanır. Fiyat, şikâyet ve özel durumlar size aktarılır; hangi saatlerde kimin yanıtlayacağı baştan belirlenir." },
      {
        title: "Reklam desteği",
        desc: (
          <>
            İyi sonuç veren içerik reklama dönüştürülebilir. Bu iş <Link href="/hizmetler/online-reklamcilik" className={inlineLink}>reklam yönetimi hizmetinde</Link> ayrı bütçeyle yürütülür.
          </>
        ),
      },
    ],
  },
  process: {
    title: "Sosyal medya yönetimi nasıl yapılır?",
    intro: "İlk ay kurulum, sonraki aylar düzenli bir döngüdür: planla, üret, onayla, yayınla, öğren.",
    steps: [
      { title: "Ücretsiz ön analiz", desc: "Hesaplarınızın bağlantısını ve hedefinizi yazarsınız. İlk göze çarpan eksikleri yazılı olarak iletirim." },
      { title: "Hedef ve platform seçimi", desc: "Satış, randevu, başvuru ya da bilinirlik: bir ana hedef seçeriz. Az sayıda platformu iyi yönetmek, hepsinde görünmekten iyidir." },
      { title: "İçerik planı", desc: "Konu başlıkları, marka dili, format ve aylık takvim hazırlanır. Sizden gereken fotoğraf ve bilgiler listelenir." },
      { title: "Üretim ve onay", desc: "İçerikleri toplu görür, tek seferde düzeltme istersiniz. Onaylanmayan içerik yayınlanmaz." },
      { title: "Yayın, takip ve aylık rapor", desc: "Yanıtları takip eder, ay sonunda neyin sürdürüleceğini, neyin bırakılacağını yazarım." },
    ],
  },
  measure: {
    title: "Sosyal medyada başarı nasıl ölçülür?",
    intro: (
      <>
        Takipçi sayısı tek başına satış göstermez. Instagram&apos;ın kendi açıklamasına göre <a href="https://about.instagram.com/blog/announcements/instagram-ranking-explained" className={inlineLink}>tek bir algoritma yok</a>; akış, Reels ve Keşfet içeriği farklı sinyallerle sıralar. Bu yüzden her formatı kendi içinde karşılaştırırım.
      </>
    ),
    items: [
      { title: "Gelen talep", desc: "Mesaj, telefon, form ve randevu sayısı." },
      { title: "Siteye geçiş", desc: "Profilden ve paylaşımlardan siteye gelenler ve orada yaptıkları." },
      { title: "Kaydetme ve paylaşma", desc: "İçeriğin sonradan bakmaya ya da birine göndermeye değer bulunması." },
      { title: "Yanıt süresi", desc: "Gelen mesajlara ne kadar sürede dönüldüğü." },
    ],
    note: "Takipçi, beğeni ya da yorum satın almam. Belirli bir takipçi sayısı ya da “viral olma” sözü de vermem.",
  },
  extra: [
    {
      title: "Hangi platform hangi işletmeye uygun?",
      intro: "Kesin kural değil, başlangıç noktasıdır. Müşterinizin nerede olduğunu kendi verinizle doğrulamak gerekir.",
      items: [
        { title: "Instagram", desc: "Görünümü satın alma kararını etkileyen işler: restoran, moda, dekorasyon, turizm, yerel hizmet. Mesaj kutusu çoğu zaman satış kanalı gibi çalışır." },
        { title: "LinkedIn", desc: "Kurumlara satış yapanlar ve danışmanlar. Şirket sayfasının yanında yöneticinin kendi hesabı da önemlidir." },
        { title: "TikTok ve YouTube Shorts", desc: "Kısa videoda bir şeyi gösterebilen ve düzenli çekim yapabilen işletmeler." },
        { title: "YouTube", desc: "Nasıl yapılır anlatımı ve ürün incelemesi gibi, zaman geçse de aranan konular." },
        { title: "Facebook ve X", desc: "Müşteri kitleniz ya da yerel topluluğunuz oradaysa. Yalnızca var olmak için hesap açmaya gerek yok." },
      ],
    },
    {
      title: "Sosyal medya ajansı ya da uzmanı seçerken ne sormalısınız?",
      intro: "Paketleri karşılaştırmadan önce şu yanıtları yazılı alın.",
      items: [
        { title: "Ayda kaç içerik, hangi formatta?", desc: "Bir hikâye ile kurgulanmış bir video aynı emek değildir. Sayının yanında format da yazmalı." },
        { title: "Kaç düzeltme hakkım var?", desc: "Onay ve düzeltme sayısı belirsizse iki taraf da zaman kaybeder." },
        { title: "Hesap ve içerikler kimin?", desc: "Hesaplar sizin adınıza kalmalı, erişim şifre paylaşmadan yetki verilerek sağlanmalı. Tasarım dosyalarının kime ait olduğu sözleşmede yer almalı." },
        { title: "Yorum ve mesajlara kim bakacak?", desc: "“Topluluk yönetimi” ifadesinin gün ve saat karşılığını sorun." },
      ],
    },
  ],
  fit: {
    title: "Bu hizmet size uygun mu?",
    yesTitle: "Uygun olduğu durumlar",
    yes: [
      "Müşterileriniz karar vermeden önce hesabınıza bakıyor",
      "Paylaşımlar düzensiz ve konusu dağınık",
      "Ekibiniz içerik üretiyor ama neyin işe yaradığını bilmiyor",
      "Ürün, mekân ya da iş sürecinizi gösterecek malzemeniz var",
    ],
    noTitle: "Önce başka çözüm düşünün",
    no: [
      "Bu hafta satış gerekiyor: reklam daha hızlı sonuç verebilir",
      "Fotoğraf, bilgi ya da onay verecek kimse yok",
      "Mesajlara dönecek kapasiteniz yok: önce müşteri yanıtını düzenleyin",
    ],
  },
  cost: {
    title: "Sosyal medya yönetimi fiyatları neye göre değişir?",
    intro: "Sabit paket satmıyorum; teklif ön analizden sonra yazılır. Aynı “aylık paket” adı çok farklı işleri anlatabilir, bu yüzden fiyatla birlikte şunları karşılaştırın:",
    factors: [
      "Platform sayısı ve her birine ayrı içerik hazırlanıp hazırlanmadığı",
      "Aylık içerik sayısı ve video payı",
      "Çekimin dahil olup olmadığı",
      "Yorum ve mesaj takibinin saatleri",
      "Reklam yönetiminin ve bütçesinin ayrı yazılıp yazılmadığı",
    ],
    note: "Bütçe sınırlıysa kapsamı küçültün: tek platform ve az sayıda iyi içerik, dört platformda aynı görseli paylaşmaktan daha anlamlıdır.",
  },
  about: {
    title: "Kiminle çalışırsınız?",
    body: (
      <>
        <p>
          Ben Tonguç Karaçay. 26 yılı aşkın süredir dijital alanda çalışıyorum. Sabah, Fotomaç ve ATV gibi yayınların dijital projelerinde görev aldım; bunlar içeriğin düzenli üretildiği ve okurun dikkatinin her gün yeniden kazanıldığı ortamlardı.
        </p>
        <p>
          Sosyal medyayı tek başına değil, siteniz, aramalarınız ve satış sürecinizle birlikte ele alırım. İçerik seçeneklerini hazırlarken yapay zekadan yararlanırım; bilgi kontrolü ve son metin insandadır.
        </p>
        <p>
          Ayrıntılar <Link href="/hakkimda" className={inlineLink}>hakkımda sayfasında</Link>.
        </p>
      </>
    ),
  },
  faqTitle: "Sık sorulan sorular",
  faqs: [
    { question: "Sosyal medya yönetiminde sonuç ne zaman alınır?", answer: "Hesabın bugünkü durumu, sektör ve içerik sıklığı süreyi değiştirir. İlk ayda düzen oturur; hangi konuların talep getirdiğini anlamak için genellikle birkaç aylık karşılaştırma gerekir. Belirli bir tarih garanti edilemez." },
    { question: "Tek platform için hizmet alabilir miyim?", answer: "Evet. Başlangıçta tek platforma odaklanmak çoğu işletme için daha yönetilebilirdir. İkinci platform, ilkinde düzen kurulduktan sonra eklenebilir." },
    { question: "Fotoğraf ve video çekimi dahil mi?", answer: "Çekim standart kapsamda değildir, gerekiyorsa ayrıca planlanır. Telefonla çekeceğiniz görüntüler için kısa bir çekim listesi hazırlayabilirim." },
    { question: "Hesap şifremi vermem gerekir mi?", answer: "Çoğu durumda hayır. Platform destekliyorsa hesabınıza yetkili kullanıcı eklersiniz; desteklemiyorsa erişim yöntemini baştan birlikte belirleriz. Çalışma bittiğinde yetkiyi kaldırırsınız, hesap sizde kalır." },
  ],
  reading: {
    title: "Önce kendiniz öğrenmek isterseniz",
    links: [
      { href: "/sosyal-medya-yonetimi-ve-online-pazarlama", label: "Sosyal medya ve online pazarlama rehberi" },
      { href: "/claude-mcp-instagram-icerik-takvimi-otomasyonu", label: "Instagram içerik takvimini otomatikleştirme" },
      { href: "/instagram-reels-yapay-zeka-trend-analizi-icerik-planlama", label: "Reels için yapay zeka ile trend analizi" },
    ],
  },
  final: {
    title: "Hesaplarınıza birlikte bakalım",
    body: "Hesap bağlantılarınızı ve sosyal medyadan beklediğiniz sonucu yazın. İlk değerlendirmeyi birkaç iş günü içinde yazılı olarak iletirim.",
    email: "E-posta gönderin",
  },
  service: {
    name: "Sosyal Medya Yönetimi",
    description: "Sosyal medya stratejisi, içerik takvimi ve üretimi, yayın, yorum ve mesaj takibi, aylık raporlama ve danışmanlık.",
    type: "Sosyal medya yönetimi",
    areaServed: "TR",
  },
  reviewed: { label: "Son güncelleme: 26 Aralık 2026", iso: "2026-12-26" },
};

type Props = { params: { locale: string } };

export default function SosyalMedyaYonetimiPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  return <ServicePage content={content} />;
}
