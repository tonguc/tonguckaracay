import { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ogImage } from "@/lib/og-image";
import ServicePage, { inlineLink, type ServicePageContent } from "@/components/services/ServicePage";

const url = "https://tonguckaracay.com/hizmetler/geo-optimizasyonu";
const title = "Yapay Zeka SEO (GEO) Danışmanlığı | Tonguç Karaçay";
const description =
  "Yapay zeka SEO hizmeti: markanızın ChatGPT, Gemini ve Google yapay zeka yanıtlarındaki durumunu ölçer, eksikleri önceliklendirir ve birlikte düzeltiriz.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
    languages: {
      tr: url,
      en: "https://tonguckaracay.com/en/services/geo-optimization",
      "x-default": "https://tonguckaracay.com/en/services/geo-optimization",
    },
  },
  openGraph: { images: [ogImage.tr], title, description, type: "website", url },
};

const content: ServicePageContent = {
  id: "geo",
  locale: "tr",
  url,
  home: { label: "Ana Sayfa", href: "/", url: "https://tonguckaracay.com" },
  breadcrumb: "GEO Optimizasyonu",
  h1: "Yapay Zeka SEO (GEO) Danışmanlığı",
  lead: "Müşteriniz ChatGPT'ye, Gemini'ye ya da Google'a sektörünüzü sorduğunda yanıtta kimler çıkıyor? Önce bunu ölçüyor, sonra sitenizde ve marka bilgilerinizde sizi geride bırakan eksikleri öncelik sırasıyla düzeltiyoruz.",
  cta: "Ücretsiz ön analiz isteyin",
  processCta: "Süreci görün",
  proof: "26+ yıl dijital deneyim · Türkçe ve İngilizce çalışma · SEO ile tek plan",
  answer: {
    title: "Yapay zeka SEO hizmeti nedir?",
    body: (
      <>
        <p>
          Yapay zeka SEO, bir markanın yapay zeka yanıtlarında bulunmasını, doğru anlatılmasını ve kaynak gösterilmesini
          hedefleyen çalışmadır. Aynı iş GEO (Generative Engine Optimization, üretken yapay zeka optimizasyonu) adıyla da
          anılır.
        </p>
        <p>
          Temeli klasik SEO&apos;dur. Google&apos;ın yapay zeka özelliklerinde bağlantı olarak gösterilmek için sayfanın{" "}
          <a href="https://developers.google.com/search/docs/appearance/ai-features" className={inlineLink}>dizine eklenmiş ve snippet ile gösterilebilir</a>{" "}
          olması, sitenin de Search Console&apos;daki üretken yapay zeka ayarında hariç tutulmamış olması gerekir. Özel bir şema ya da yapay zeka dosyası istenmez.
        </p>
        <p>
          Yapay zekayı SEO işlerinde araç olarak kullanmak ise ayrı bir konudur. Aradığınız buysa{" "}
          <Link href="/yapay-zeka-seo-uygulama-rehberi" className={inlineLink}>yapay zeka ile SEO uygulama rehberine</Link>{" "}
          bakın.
        </p>
      </>
    ),
  },
  compare: {
    title: "SEO ile yapay zeka SEO arasındaki fark",
    intro: "İkisi aynı siteye ve aynı içeriğe dayanır. Değişen, neyin hedeflendiği ve neyin ölçüldüğüdür.",
    head: ["", "Klasik SEO", "Yapay zeka SEO (GEO)"],
    rows: [
      ["Hedef", "Arama sonuçlarında üst sıralar ve tıklama", "Yanıtın içinde anılmak ve kaynak gösterilmek"],
      ["Çalışılan birim", "Anahtar kelime ve sayfa", "Müşterinin sorduğu soru ve o soruyu yanıtlayan bölüm"],
      ["Site dışı etki", "Sayfaya gelen bağlantılar", "Bağlantılarla birlikte, güvenilir sitelerde markanın doğru anlatılması"],
      ["Ölçüm", "Sıralama, gösterim, tıklama", "Tekrarlanan sorularda anılma ve kaynak gösterilme oranı, yönlendirme trafiği"],
      ["Sonucun kararlılığı", "Sıralama günden güne değişebilir", "Aynı soru iki denemede farklı yanıt verebilir"],
    ],
  },
  scope: {
    title: "Yapay zeka SEO hizmetinde neler var?",
    intro: "Her projede hepsi gerekmez. Hangisinin önce geleceğini ölçüm belirler.",
    items: [
      { title: "Görünürlük ölçümü", desc: "Müşterilerinizin sorabileceği markasız sorulardan bir liste çıkarırım. ChatGPT, Gemini, Perplexity ve Google yanıtlarında kimin önerildiğini, hangi sayfaların kaynak gösterildiğini kaydederim." },
      {
        title: "Tarama ve erişim kontrolü",
        desc: (
          <>
            Önemli sayfaların dizinde olup olmadığına ve arama botlarının siteye girip giremediğine bakarım. OpenAI, ChatGPT aramasında çıkmak için kullanılan{" "}
            <a href="https://developers.openai.com/api/docs/bots" className={inlineLink}>OAI-SearchBot ile model eğitiminde kullanılan GPTBot&apos;u ayrı yönetmenize</a>{" "}
            izin verir. Yani eğitimi kapatıp arama botuna izin verebilirsiniz.
          </>
        ),
      },
      { title: "İçerik düzenleme", desc: "Hizmet, ürün ve rehber sayfalarını müşterinin sorusuna göre yeniden kurarım: yanıt başta, koşullar açık, her rakamın kaynağı belli. Yanıtı olmayan önemli sorular için yeni bölüm ya da sayfa planlarım." },
      { title: "Marka bilgilerinin tutarlılığı", desc: "Marka adı, faaliyet alanı, konum ve uzman bilgileri sitenizde, profillerinizde ve sektör dizinlerinde aynı olmalı. Çelişenleri listeler, düzeltme sırasını çıkarırım." },
      { title: "Üçüncü taraf kaynaklar", desc: "Yanıtlarda hangi haber siteleri, dizinler ve karşılaştırma sayfaları kaynak gösteriliyorsa markanızın oralarda gerçek ve doğru bilgilerle yer almasını planlarım. Satın alınmış yorum ya da sahte marka bahsi kullanmam." },
      {
        title: "Yapılandırılmış veri",
        desc: (
          <>
            Şema, sayfada görünen bilgiyle eşleşecek şekilde düzenlenir. Tek başına çözüm olarak satmam:{" "}
            <a href="https://arxiv.org/abs/2609.35077" className={inlineLink}>B2B yazılım alanında yaklaşık 2 milyon alıntıyı inceleyen 2026 çalışmasında</a>{" "}
            siteler arası farklar hesaba katılınca güvenilir bir etkisi görülmedi.
          </>
        ),
      },
    ],
  },
  process: {
    title: "Çalışma nasıl ilerler?",
    intro: "Her adımın sonunda elinizde kullanabileceğiniz bir çıktı olur. Devam edip etmemeye o çıktıya bakarak karar verirsiniz.",
    steps: [
      { title: "Ön analiz", desc: "Site adresinizi ve hedefinizi formdan iletirsiniz. SEO, yapay zeka görünürlüğü ve dönüşüm tarafındaki en büyük fırsatları yazılı olarak gönderirim." },
      { title: "Soru listesi ve başlangıç ölçümü", desc: "Hedef soruları birlikte onaylarız. Her soruyu her araçta birden fazla kez çalıştırır, sonuçları tarihli bir tabloya işlerim. Çıktı: başlangıç tablosu." },
      { title: "Öncelik planı", desc: "Eksikleri işletmenize etkisine ve gereken emeğe göre sıralarım. Çıktı: hangi sayfada neyin değişeceğini gösteren iş listesi." },
      { title: "Uygulama", desc: "Erişim ve dizin sorunları önce, içerik sonra, site dışı işler en son gelir. Metinleri yayına almadan önce siz onaylarsınız." },
      { title: "Yeniden ölçüm", desc: "Aynı soruları aynı yöntemle tekrar çalıştırırım. Başlangıç tablosuyla karşılaştırıp neyin değiştiğini, neyin değişmediğini raporlarım." },
    ],
  },
  measure: {
    title: "Sonuç nasıl ölçülür?",
    intro: "Tek bir ChatGPT ekran görüntüsü ölçüm değildir. Yanıtlar denemeden denemeye değiştiği için aynı soru tekrar tekrar sorulur ve sonuç oran olarak yazılır: “10 denemenin 3'ünde anıldı” gibi.",
    items: [
      { title: "Anılma oranı", desc: "Yanıtta markanızın adının geçtiği denemelerin payı." },
      { title: "Kaynak gösterilme oranı", desc: "Yanıtta sitenize bağlantı verilen denemelerin payı. Anılmaktan ayrı izlenir; biri varken diğeri olmayabilir." },
      { title: "Doğruluk", desc: "Markanız hakkında söylenenlerin hizmetiniz, konumunuz ve gerçek bilgilerinizle uyuşup uyuşmadığı." },
      { title: "Trafik ve talep", desc: "Yapay zeka araçlarından gelen ziyaretler, Search Console verisi ve form ya da telefon talepleri." },
    ],
    note: (
      <>
        Hiçbir uzman ChatGPT&apos;de ya da Google&apos;ın yapay zeka yanıtlarında yer garantisi veremez. OpenAI da ChatGPT aramasında{" "}
        <a href="https://help.openai.com/en/articles/9237897-chatgpt-search" className={inlineLink}>yer almanın garanti olmadığını</a>{" "}
        belirtiyor. Benim taahhüdüm ölçümün ve yapılan işin açık olmasıdır.
      </>
    ),
  },
  fit: {
    title: "Kimler için uygun?",
    yesTitle: "Öncelik verebilecek işletmeler",
    yes: [
      "Müşterisi satın almadan önce araştıran ve karşılaştıranlar: B2B, yazılım, danışmanlık, e-ticaret",
      "Uzmanlığı ve güveni öne çıkan işler: sağlık, hukuk, eğitim, finans",
      "Türkiye dışına satış yapan ve İngilizce sorularda da görünmek isteyenler",
      "Google'da belirli bir görünürlüğü olan, ama yapay zeka yanıtlarında rakiplerini görenler",
    ],
    noTitle: "Önce başka işe bakması gerekenler",
    no: [
      "Sitesi dizinde olmayan ya da teknik sorunları süren işletmeler: önce temel SEO",
      "Ne sattığı ve kime sattığı sitesinde net olmayanlar: önce teklif ve hizmet sayfaları",
      "Birkaç hafta içinde kesin satış artışı bekleyenler: reklam daha uygun olabilir",
    ],
  },
  cost: {
    title: "Yapay zeka SEO fiyatı neye göre belirlenir?",
    intro: "Teklif, ön analizden sonra kapsama göre hazırlanır. Ücreti en çok şunlar değiştirir:",
    factors: [
      "Ölçülecek soru, araç ve dil sayısı",
      "Düzenlenecek ve yeni yazılacak sayfa sayısı",
      "Sitenin teknik durumu ve değişiklikleri kimin uygulayacağı",
      "Tek seferlik analiz mi, düzenli takip mi istediğiniz",
    ],
    note: "Mevcut bir SEO çalışmanız varsa iki işi tek planda birleştirmek, aynı sayfa için iki kez emek harcanmasını önler.",
  },
  about: {
    title: "Kiminle çalışırsınız?",
    body: (
      <>
        <p>
          Ben Tonguç Karaçay. 26 yılı aşkın süredir dijital ürün, UX ve büyüme alanında çalışıyorum. Projede doğrudan benimle görüşürsünüz.
        </p>
        <p>
          Yapay zeka SEO&apos;yu <Link href="/hizmetler/seo-danismanligi" className={inlineLink}>SEO danışmanlığı</Link> ve kullanıcı deneyimiyle birlikte ele alırım. Yanıtta görünmek, siteye gelen kişi aradığını bulamıyorsa işe yaramaz.
        </p>
        <p>
          Geçmişim ve çalıştığım markalar için <Link href="/hakkimda" className={inlineLink}>hakkımda sayfasına</Link>, işler için <Link href="/projeler" className={inlineLink}>projelere</Link> bakabilirsiniz.
        </p>
      </>
    ),
  },
  faqTitle: "Sık sorulan sorular",
  faqs: [
    { question: "Yapay zeka SEO, klasik SEO'nun yerini alır mı?", answer: "Hayır. Yapay zeka araçları da web'deki sayfalardan yararlanır; bulunamayan ya da dizinde olmayan bir sayfanın kaynak gösterilme şansı düşüktür. Yapay zeka SEO, klasik SEO'nun üzerine eklenen bir çalışmadır." },
    { question: "GEO ile yapay zeka SEO aynı şey mi?", answer: "Uygulamada evet. GEO, Generative Engine Optimization ifadesinin kısaltmasıdır. Türkiye'de aynı hizmet için yapay zeka SEO, AI SEO ve yapay zeka arama optimizasyonu adları da kullanılıyor." },
    { question: "Sonuç ne kadar sürede görülür?", answer: "Kesin bir süre verilemez. Erişim sorunları görece hızlı çözülür; içerik değişikliklerinin etkisi sayfanın yeniden taranmasına, site dışı işlerin etkisi ise başka sitelerin yayınlarına bağlıdır. Bu yüzden süre sözü yerine başlangıç ölçümü ve aynı yöntemle tekrar ölçüm yapılır." },
    { question: "llms.txt dosyası eklemek yeterli mi?", answer: "Hayır. Google, yapay zeka özelliklerinde görünmek için özel bir yapay zeka dosyasına gerek olmadığını belirtiyor. llms.txt eklemek Google'daki görünürlüğünüze zarar vermez, ama erişim, içerik ve marka bilgisi sorunlarını çözmez." },
    { question: "Mevcut SEO ajansımla birlikte çalışabilir misiniz?", answer: "Evet. Ölçümü ve öncelik planını ben hazırlarım, uygulamayı ajansınız ya da ekibiniz yapabilir. Kimin neyi değiştireceği başta yazılı olarak belirlenir." },
  ],
  reading: {
    title: "Önce kendiniz denemek isterseniz",
    links: [
      { href: "/geo-nedir-nasil-yapilir", label: "GEO nedir, nasıl yapılır?" },
      { href: "/chatgpt-geo-nasil-yapilir", label: "ChatGPT'de kaynak gösterilme rehberi" },
      { href: "/geo-checklist-turkce-icerik-optimizasyonu", label: "Türkçe içerik için GEO kontrol listesi" },
    ],
  },
  final: {
    title: "Yapay zeka yanıtlarında neredesiniz?",
    body: "Site adresinizi ve hedefinizi yazın. En büyük fırsatları birkaç iş günü içinde yazılı olarak iletirim; devam edip etmemek size kalır.",
    email: "E-posta gönderin",
  },
  reviewed: { label: "Son güncelleme: 26 Aralık 2026", iso: "2026-12-26" },
  service: {
    name: "Yapay Zeka SEO (GEO) Danışmanlığı",
    description: "Markaların ChatGPT, Gemini, Perplexity ve Google yapay zeka yanıtlarındaki görünürlüğünü ölçen ve geliştiren danışmanlık hizmeti.",
    areaServed: "TR",
    type: "Generative Engine Optimization",
  },
};

type Props = { params: { locale: string } };

export default function GeoOptimizasyonuPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  return <ServicePage content={content} />;
}
