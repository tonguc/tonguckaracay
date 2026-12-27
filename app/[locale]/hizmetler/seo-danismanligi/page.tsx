import { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ogImage } from "@/lib/og-image";
import ServicePage, { inlineLink, type ServicePageContent } from "@/components/services/ServicePage";

const title = "SEO Danışmanlığı | Freelance SEO Uzmanı | Tonguç Karaçay";
const description =
  "Freelance SEO danışmanlığı: sitenizin Google'da neden geride kaldığını bulur, öncelik planı çıkarır ve uygulamayı takip ederim. Ücretsiz ön analiz isteyin.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://tonguckaracay.com/hizmetler/seo-danismanligi",
    languages: {
      tr: "https://tonguckaracay.com/hizmetler/seo-danismanligi",
      en: "https://tonguckaracay.com/en/services/seo-consulting",
      "x-default": "https://tonguckaracay.com/en/services/seo-consulting",
    },
  },
  openGraph: {
    images: [ogImage.tr],
    title,
    description,
    type: "website",
    url: "https://tonguckaracay.com/hizmetler/seo-danismanligi",
  },
};

const content: ServicePageContent = {
  id: "seo",
  locale: "tr",
  url: "https://tonguckaracay.com/hizmetler/seo-danismanligi",
  home: { label: "Ana Sayfa", href: "/", url: "https://tonguckaracay.com" },
  breadcrumb: "SEO Danışmanlığı",
  h1: "SEO Danışmanlığı Hizmeti",
  lead: "Sitenizin Google'da neden geride kaldığını bulur, hangi işin önce yapılması gerektiğini yazılı bir plana dökerim. Uygulamayı isterseniz birlikte, isterseniz ekibiniz ya da ajansınızla yürütürüz.",
  cta: "Ücretsiz ön analiz isteyin",
  processCta: "Süreci görün",
  proof: "26+ yıl dijital deneyim · Doğrudan danışmanla çalışma · İstanbul merkezli, uzaktan çalışma",
  answer: {
    title: "SEO danışmanlığı nedir?",
    body: (
      <>
        <p>
          SEO danışmanlığı, bir web sitesinin Google&apos;da müşterisinin aradığı sorgularda bulunması için neyin, hangi sırayla yapılacağını belirleyen ve sonucunu takip eden uzmanlık hizmetidir. Teknik inceleme, anahtar kelime araştırması, içerik planı ve ölçüm bu hizmetin parçalarıdır.
        </p>
        <p>
          SEO danışmanı her işi kendi yapmak zorunda değildir. Asıl görevi doğru teşhisi koymak, işleri etkisine göre sıralamak ve yapılan değişikliğin işe yarayıp yaramadığını göstermektir.
        </p>
      </>
    ),
  },
  compare: {
    title: "Freelance SEO danışmanı mı, SEO ajansı mı?",
    intro: "Yazılım ve içerik için ekibiniz varsa danışman çoğu zaman yeterlidir. Uygulamanın tamamını dışarıya vermek istiyorsanız ajans daha uygun olabilir. Genel farklar şöyledir:",
    head: ["", "Freelance danışman", "Ajans"],
    rows: [
      ["Kiminle konuşursunuz", "İşi yapan kişiyle", "Çoğunlukla müşteri temsilcisiyle"],
      ["Güçlü yanı", "Teşhis, önceliklendirme, ekibinize yön verme", "Aynı anda çok sayıda işi uygulama kapasitesi"],
      ["Uygulama", "Ekibinizle ya da seçilen işlerde danışmanla", "Yazar, yazılımcı ve bağlantı ekibiyle"],
      ["Sınırı", "Tek kişinin kapasitesi", "Koordinasyon ve ekip değişikliği"],
      ["Uygun olduğu durum", "Ekibi olan ama yön arayan işletme", "Ekibi olmayan ve yoğun üretim isteyen işletme"],
    ],
  },
  scope: {
    title: "Hizmet kapsamı",
    intro: "Tek bir konuda da çalışabiliriz, hepsini kapsayan bir plan da kurabiliriz.",
    items: [
      { title: "Teknik SEO", desc: "Google'ın sayfalarınızı bulup dizine ekleyebildiğini kontrol ederim: tarama engelleri, yönlendirmeler, kopya sayfalar, site haritası, mobil görünüm ve hız. Yazılımcınıza neyin nasıl değişeceğini anlatan bir iş listesi veririm." },
      { title: "Anahtar kelime ve sayfa planı", desc: "Müşterinizin kullandığı aramaları çıkarır, her birini tek bir sayfaya bağlarım. Böylece iki sayfanız aynı arama için birbiriyle yarışmaz." },
      { title: "İçerik", desc: "Mevcut sayfalardan hangisinin güçlendirileceğini, hangisinin birleştirileceğini ve neyin yeni yazılacağını belirlerim. Metin yazımı isteğe göre kapsama girer." },
      {
        title: "Site dışı otorite",
        desc: (
          <>
            Sektör yayınları, iş ortakları ve dizinler üzerinden gerçek bağlantı fırsatları planlarım. Bağlantı satın almam; Google{" "}
            <a href="https://developers.google.com/search/docs/essentials/spam-policies" className={inlineLink}>sıralama için link alıp satmayı spam sayıyor</a>.
          </>
        ),
      },
      {
        title: "Kullanıcı deneyimi ve dönüşüm",
        desc: (
          <>
            Gelen ziyaretçinin formu doldurup doldurmadığına, sepeti nerede bıraktığına da bakarım. Gerekirse iş <Link href="/hizmetler/ui-ux-tasarim" className={inlineLink}>UI/UX tasarımıyla</Link> birlikte planlanır.
          </>
        ),
      },
      {
        title: "Yapay zeka aramaları",
        desc: (
          <>
            Müşterileriniz ChatGPT ve Gemini&apos;ye de soruyorsa <Link href="/hizmetler/geo-optimizasyonu" className={inlineLink}>yapay zeka SEO (GEO) danışmanlığını</Link> aynı plana ekleyebiliriz.
          </>
        ),
      },
    ],
  },
  process: {
    title: "SEO danışmanlığı nasıl ilerler?",
    intro: "Her adımın sonunda elinizde kullanabileceğiniz bir çıktı olur. Devam edip etmemeye o çıktıya bakarak karar verirsiniz.",
    steps: [
      { title: "Ücretsiz ön analiz", desc: "Site adresinizi ve hedefinizi formdan iletirsiniz. En büyük fırsatları yazılı olarak gönderirim." },
      { title: "Ayrıntılı inceleme", desc: "Search Console ve Analytics verinizi, sitenin teknik durumunu ve rakiplerinizi incelerim. Bunun için salt okunur erişim yeterlidir. Çıktı: bulgular ve kanıtları." },
      { title: "Öncelik planı", desc: "İşleri etkisine ve emeğine göre sıralarım. Çıktı: her sayfada neyin, neden ve kim tarafından değiştirileceğini gösteren liste." },
      { title: "Uygulama ve kontrol", desc: "Değişiklikleri kapsama göre ben, ekibiniz ya da ajansınız yapar. Kapsamdaki değişiklikleri yayından sonra canlı sitede kontrol ederim." },
      { title: "Aylık rapor", desc: "Yapılanları, değişen sıralama ve trafiği, sıradaki işleri tek raporda toplarım. İşe yaramayan değişikliği de yazarım." },
    ],
  },
  measure: {
    title: "Sonuç ne zaman görülür, nasıl ölçülür?",
    intro: (
      <>
        Google&apos;a göre bir değişikliğin arama sonuçlarına yansıması{" "}
        <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" className={inlineLink}>birkaç saatten birkaç aya</a>{" "}
        kadar sürebilir. Süreyi sitenizin durumu, rekabet ve yapılan işin türü belirler. Bu yüzden başlangıç değerlerini kaydeder, aynı uzunluktaki dönemleri karşılaştırırım.
      </>
    ),
    items: [
      { title: "Gösterim ve sıralama", desc: "Hedef aramalarda ne sıklıkla ve kaçıncı sırada göründüğünüz." },
      { title: "Tıklama", desc: "Marka adınızla gelenler ile sizi tanımadan gelenler ayrı izlenir." },
      { title: "Talep ve satış", desc: "Organik ziyaretten gelen form, telefon ve sipariş sayısı." },
      { title: "Dizin sağlığı", desc: "Önemli sayfaların Google'da olup olmadığı ve yeni hataların çıkıp çıkmadığı." },
    ],
    note: (
      <>
        Birinci sıra garantisi vermem. Google da{" "}
        <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=tr" className={inlineLink}>kimsenin böyle bir garanti veremeyeceğini</a>{" "}
        açıkça yazıyor.
      </>
    ),
  },
  extra: [
    {
      title: "Hangi siteler için nasıl çalışırım?",
      intro: "Sorunlar site türüne göre değişir, bu yüzden inceleme de farklı yerden başlar.",
      items: [
        { title: "Kurumsal SEO danışmanlığı", desc: "Büyük sitelerde sorun çoğunlukla tek sayfada değil, şablonda ve onay sürecindedir. İşleri şablon bazında toplar, yazılım, içerik ve pazarlama ekiplerinin aynı listeye bakmasını sağlarım." },
        { title: "E-ticaret SEO danışmanlığı", desc: "Önce kategori sayfalarına, filtrelerin ürettiği kopya adreslere ve stoktan kalkan ürünlere bakarım. Ürün sayfasında özgün bilgi ve doğru fiyat ile stok verisi sonra gelir." },
        { title: "Hizmet işletmeleri ve KOBİ'ler", desc: "Her hizmet için net bir sayfa ve doğru Google İşletme Profili çoğu zaman ilk adımdır. Küçük bir siteniz varsa işin bir kısmını kendiniz de yapabilirsiniz; hangilerini yapabileceğinizi söylerim." },
        { title: "Yurt dışına satış yapanlar", desc: "Her dil için ayrı arama araştırması yapılır; Türkçe metni çevirmek yetmez. Dil sürümlerinin birbirine doğru bağlanmasını (hreflang) da kontrol ederim." },
      ],
    },
    {
      title: "SEO danışmanı seçerken ne sormalısınız?",
      intro: "Bu soruları bana da başka adaylara da sorun. Yanıt kaçamaksa dikkatli olun.",
      items: [
        { title: "Önce neye bakacaksınız?", desc: "İyi yanıt sitenize ve işinize özeldir. Teşhis koymadan paket öneren biri işinizi henüz anlamamıştır." },
        { title: "Yaptığınız her değişikliği görecek miyim?", desc: "Neyin, neden değiştiği yazılı olmalı. Google da bir SEO uzmanıyla anlaşmadan önce bunu sormanızı önerir." },
        { title: "Bağlantıları nereden bulacaksınız?", desc: "“Aylık 100 backlink” gibi adet sözü riskli bir işarettir." },
        { title: "Başarıyı neyle ölçeceksiniz?", desc: "Tek kelimenin sırası yetmez. Trafik ve talep de raporda olmalı." },
        { title: "Hesaplar kimin adına açılacak?", desc: "Search Console, Analytics ve alan adı sizde kalmalı. İnceleme aşamasında yalnızca okuma izni verin." },
      ],
    },
  ],
  fit: {
    title: "SEO danışmanlığı size uygun mu?",
    yesTitle: "Uygun olduğu durumlar",
    yes: [
      "Sitenizi yenileyecek ya da taşıyacaksınız: plan, tasarım başlamadan yapılmalı",
      "Trafik düştü ve nedenini bilmiyorsunuz",
      "İçerik üretiyorsunuz ama Google'dan ziyaretçi gelmiyor",
      "Ekibiniz ya da ajansınız var, işlerin sırası ve kontrolü eksik",
    ],
    noTitle: "Önce başka çözüm düşünün",
    no: [
      "Bu ay satışa ihtiyacınız var: arama reklamı daha hızlı sonuç verir",
      "Ürününüzü ya da hizmetinizi kimse aramıyor: önce talep oluşturmak gerekir",
      "Sitede değişiklik yapacak kimse ve bütçe yok: plan kâğıt üzerinde kalır",
    ],
  },
  cost: {
    title: "SEO danışmanlığı ücreti neye göre belirlenir?",
    intro: "Teklif, ön analizden sonra kapsama göre hazırlanır. Ücreti en çok şunlar değiştirir:",
    factors: [
      "Sitenin büyüklüğü, şablon ve dil sayısı",
      "Hedeflenen aramalardaki rekabet",
      "İçerik yazımının ve uygulamanın kapsama girip girmediği",
      "Tek seferlik inceleme mi, aylık danışmanlık mı istediğiniz",
    ],
    note: "Reklam bütçesi bu ücretin içinde değildir. Google'a reklam vermek organik sıralamanızı da etkilemez.",
  },
  about: {
    title: "Kiminle çalışırsınız?",
    body: (
      <>
        <p>
          Ben Tonguç Karaçay. 26 yılı aşkın süredir dijital ürün, kullanıcı deneyimi ve büyüme alanında çalışıyorum. Yüksek trafikli medya sitelerinde, kurumsal platformlarda ve e-ticaret projelerinde görev aldım.
        </p>
        <p>
          Bu geçmiş SEO&apos;ya bakışımı da belirliyor: bir öneri yazılım ekibinin uygulayabileceği kadar açık değilse eksiktir. İstanbul&apos;dayım, Türkiye&apos;deki ve yurt dışındaki işletmelerle uzaktan çalışırım.
        </p>
        <p>
          Ayrıntılar için <Link href="/hakkimda" className={inlineLink}>hakkımda sayfasına</Link>, işler için <Link href="/projeler" className={inlineLink}>projelere</Link> bakabilirsiniz.
        </p>
      </>
    ),
  },
  faqTitle: "Sık sorulan sorular",
  faqs: [
    { question: "SEO danışmanı ne iş yapar?", answer: "SEO danışmanı sitenin arama performansını inceler, sorunları bulur, işleri önem sırasına koyar ve sonuçları ölçer. Uygulamayı kendisi yapabilir ya da ekibinize ve ajansınıza yol gösterebilir." },
    { question: "SEO uzmanı ile SEO danışmanı arasında fark var mı?", answer: "Bu unvanların resmi bir ayrımı yoktur ve çoğu zaman aynı anlamda kullanılır. Genelde uzman işi uygulayan, danışman ise yönü ve öncelikleri belirleyen kişi için söylenir." },
    { question: "Google Ads mi, SEO mu?", answer: "Hızlı sonuç gerekiyorsa Google Ads, uzun vadeli görünürlük için SEO öne çıkar. Reklam bütçe bitince durur; organik görünürlük ise emek ister ve zamanla gelişir. Bütçe uygunsa ikisi birlikte kullanılabilir." },
    { question: "Tek seferlik SEO analizi yaptırabilir miyim?", answer: "Evet. İnceleme ve öncelik planını tek seferlik iş olarak alabilir, uygulamayı kendi ekibinizle yapabilirsiniz." },
    { question: "Hangi erişimleri vermem gerekir?", answer: "Ön analiz için site adresiniz yeterlidir. Ayrıntılı incelemede Search Console ve Analytics için salt okunur erişim gerekir. Siteye düzenleme erişimi yalnızca uygulamayı ben yapacaksam istenir." },
  ],
  reading: {
    title: "Önce kendiniz öğrenmek isterseniz",
    links: [
      { href: "/seo-nedir-nasil-yapilir", label: "SEO nedir, nasıl yapılır?" },
      { href: "/site-ici-seo-nasil-yapilir", label: "Site içi SEO nasıl yapılır?" },
      { href: "/profesyonel-seo-uzmani-nedir-nasil-olunur", label: "SEO uzmanı nedir, nasıl olunur?" },
    ],
  },
  final: {
    title: "Sitenizi birlikte inceleyelim",
    body: "Site adresinizi ve hedefinizi yazın. En büyük fırsatları birkaç iş günü içinde yazılı olarak iletirim; devam edip etmemek size kalır.",
    email: "E-posta gönderin",
  },
  reviewed: { label: "Son güncelleme: 26 Aralık 2026", iso: "2026-12-26" },
  service: {
    name: "SEO Danışmanlığı Hizmeti",
    description: "Teknik SEO, anahtar kelime ve içerik planı, uygulama takibi ve ölçümü kapsayan freelance SEO danışmanlığı.",
    areaServed: "TR",
    type: "SEO danışmanlığı",
  },
};

type Props = { params: { locale: string } };

export default function SEODanismanligiPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  return <ServicePage content={content} />;
}
