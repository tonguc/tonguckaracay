import { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ogImage } from "@/lib/og-image";
import ServicePage, { inlineLink, type ServicePageContent } from "@/components/services/ServicePage";

const title = "UI/UX Tasarım Hizmeti ve UX Danışmanlığı | Tonguç Karaçay";
const description =
  "UI/UX tasarım hizmeti: ziyaretçinin nerede takıldığını bulan UX incelemesi, arayüz tasarımı, prototip ve test. Ücretsiz yazılı ön analiz isteyin.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://tonguckaracay.com/hizmetler/ui-ux-tasarim",
    languages: {
      tr: "https://tonguckaracay.com/hizmetler/ui-ux-tasarim",
      en: "https://tonguckaracay.com/en/services/ui-ux-design",
      "x-default": "https://tonguckaracay.com/en/services/ui-ux-design",
    },
  },
  openGraph: {
    images: [ogImage.tr],
    title,
    description,
    type: "website",
    url: "https://tonguckaracay.com/hizmetler/ui-ux-tasarim",
  },
};

const content: ServicePageContent = {
  id: "ux",
  locale: "tr",
  url: "https://tonguckaracay.com/hizmetler/ui-ux-tasarim",
  home: { label: "Ana Sayfa", href: "/", url: "https://tonguckaracay.com" },
  breadcrumb: "UI/UX Tasarım",
  h1: "UI/UX Tasarım Hizmeti ve UX Danışmanlığı",
  lead: "Ziyaretçinin sitenizde ya da uygulamanızda nerede takıldığını bulur, ekranları buna göre yeniden tasarlarım. İsterseniz yalnızca inceleme alır, isterseniz araştırmadan geliştirici teslimine kadar birlikte ilerleriz.",
  cta: "Ücretsiz ön analiz isteyin",
  processCta: "Süreci görün",
  proof: "26+ yıl dijital deneyim · Doğrudan tasarımcıyla çalışma · İstanbul merkezli, uzaktan çalışma",
  answer: {
    title: "UI/UX tasarım hizmeti neyi kapsar?",
    body: (
      <>
        <p>
          UI/UX tasarım hizmeti, bir web sitesinin ya da uygulamanın nasıl çalışacağını ve nasıl görüneceğini birlikte planlar. UX (kullanıcı deneyimi) adımları, sayfa yapısını ve metinleri; UI (arayüz) renk, yazı, düğme ve ekran düzenini belirler.
        </p>
        <p>
          UX danışmanlığı ise çoğu zaman çizimle değil teşhisle başlar: insanlar nerede vazgeçiyor, neyi anlamıyor ve hangi değişiklik önce yapılmalı? İki kavramın farkını <Link href="/ui-ux-designer-nedir-nasil-calisirlar" className={inlineLink}>UI/UX nedir yazısında</Link> ayrıntılı anlattım.
        </p>
      </>
    ),
  },
  compare: {
    title: "Mevcut tasarımı iyileştirmek mi, baştan tasarlamak mı?",
    intro: "Baştan tasarım her zaman doğru cevap değildir. Yapı sağlamsa birkaç ekranı düzeltmek daha ucuz ve daha az risklidir.",
    head: ["", "İyileştirme", "Baştan tasarım"],
    rows: [
      ["Ne zaman uygun", "Sorun belirli sayfa ya da adımlarda", "Yapı, marka ya da altyapı değişiyor"],
      ["İlk adım", "Uzman incelemesi ve davranış verisi", "Araştırma ve bilgi mimarisi"],
      ["Çıktı", "Öncelik listesi ve düzeltilmiş ekranlar", "Yeni akışlar, ekranlar ve tasarım sistemi"],
      ["Risk", "Köklü sorun gizli kalabilir", "Arama trafiği ve alışkanlıklar kaybolabilir"],
      ["Ölçüm", "Tek değişikliğin etkisi izlenebilir", "Birçok şey aynı anda değişir, neden ayrışmaz"],
    ],
  },
  scope: {
    title: "Hizmet kapsamı",
    intro: "Bu işlerden yalnızca birini de alabilirsiniz.",
    items: [
      { title: "UX incelemesi", desc: "Önemli sayfaları ve adımları tek tek gezerim. Her bulguyu ekran görüntüsü, nedeni ve önerilen çözümüyle yazarım; en çok kayba yol açabilecek olanları üste koyarım." },
      { title: "Kullanıcı araştırması", desc: "Görüşme, anket ve kullanım verisiyle müşterinizin ne yapmaya çalıştığını anlarız. Araştırma yapılamıyorsa hangi kararın varsayıma dayandığını açıkça belirtirim." },
      { title: "Bilgi mimarisi ve akışlar", desc: "Menü, sayfa yapısı ve adımlar, müşterinin aradığı sıraya göre kurulur. Tel çerçeve (wireframe) aşamasında değişiklik yapmak, kod yazıldıktan sonra değiştirmekten kolaydır." },
      { title: "Arayüz tasarımı ve prototip", desc: "Masaüstü ve mobil ekranları Figma'da hazırlarım. Tıklanabilir prototip sayesinde ürünü kod yazılmadan denersiniz." },
      {
        title: "Kullanılabilirlik testi",
        desc: (
          <>
            Gerçek kullanıcılara görev verip nerede zorlandıklarını izleriz. Nielsen Norman Group <a href="https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/" className={inlineLink}>tek turda en fazla 5 kişiyle küçük testler</a> yapmayı öneriyor; birbirinden farklı kullanıcı gruplarınız varsa daha fazla kişi gerekir.
          </>
        ),
      },
      { title: "Tasarım sistemi ve teslim", desc: "Düğme, form ve kart gibi parçaları tek kütüphanede toplarım. Geliştirici ölçüleri, boş ve hata durumlarını dosyada bulur." },
    ],
  },
  process: {
    title: "UI/UX tasarım süreci nasıl ilerler?",
    intro: "Her adımdan sonra elinizde bir çıktı kalır ve bir sonrakine geçip geçmemeye siz karar verirsiniz.",
    steps: [
      { title: "Ücretsiz ön analiz", desc: "Site adresinizi ve hedefinizi yazarsınız. İlk bakışta gördüğüm en önemli sorunları yazılı olarak iletirim." },
      { title: "Hedef ve kullanıcı", desc: "Hangi işlemin artması gerektiğini, bunu kimin yaptığını ve bugün kaç kişinin tamamladığını netleştiririz." },
      { title: "Akış ve tel çerçeve", desc: "Sayfaların sırasını ve içeriğini sade çizimlerle kurarım. Görsel ayrıntıya geçmeden onaylarsınız." },
      { title: "Tasarım ve test", desc: "Onaylı yapıyı ekrana dönüştürür, prototipi kullanıcılarla dener ve bulguya göre düzeltirim." },
      { title: "Teslim ve kontrol", desc: "Dosyaları geliştiricinize anlatırım. Yayından önce uygulanan ekranları tasarımla karşılaştırırım." },
    ],
  },
  measure: {
    title: "Tasarımın işe yaradığı nasıl anlaşılır?",
    intro: "“Daha güzel oldu” ölçüt değildir. Başlamadan önce bir ana hedef seçer, bugünkü değerini kaydeder ve yayından sonra aynı uzunluktaki dönemle karşılaştırırım.",
    items: [
      { title: "Tamamlama oranı", desc: "Forma, sepete ya da randevuya başlayanların kaçı bitiriyor?" },
      { title: "Terk noktası", desc: "İnsanlar en çok hangi adımda ayrılıyor?" },
      { title: "Görev başarısı", desc: "Testte verilen işi yardım almadan kaç kişi bitirebiliyor?" },
      { title: "Destek talepleri", desc: "“Nereden yapacağım?” soruları azalıyor mu?" },
    ],
    note: (
      <>
        Belirli bir dönüşüm artışı sözü vermem; fiyat, stok ve reklam da sonucu etkiler. Ölçüm kurulu değilse önce <Link href="/google-analytics-ile-site-optimizasyonu" className={inlineLink}>Google Analytics ile temel ölçümü</Link> kurmak gerekir.
      </>
    ),
  },
  extra: [
    {
      title: "Hangi ürünlerde neye bakarım?",
      intro: "Örnekler, görev aldığım projelerden. Ekranları projeler sayfasında görebilirsiniz.",
      items: [
        { title: "Mobil uygulama", desc: "BMW Servis uygulamasında randevu, servis seçimi ve araç bilgileri tek bir mobil deneyimde toplandı. Bu tür ürünlerde ilk soru, en sık yapılan işin kaç adım sürdüğüdür." },
        { title: "E-ticaret", desc: "Network Hardwares için Shopify mağazasının yapısı, kategorileri ve satın alma deneyimi üzerinde çalıştım. Ürün bulma, kargo bilgisi ve ödeme adımı önce incelenir." },
        { title: "Teklif ve başvuru siteleri", desc: "Sigorta 7'de birçok sigorta ürünü sade kartlarla sunuldu ve ziyaretçi teklif formuna yönlendirildi. Burada en çok form uzunluğu ve ürün adlarının anlaşılırlığı belirleyicidir." },
        { title: "Yüksek trafikli içerik siteleri", desc: "Fotomaç gibi haber sitelerinde okunurluk, manşet düzeni ve mobil akış öne çıkar." },
      ],
    },
    {
      title: "UI/UX tasarımcısı seçerken ne sormalısınız?",
      intro: "Portfolyodaki güzel ekranlar tek başına yetmez. Şunları sorun:",
      items: [
        { title: "Bu projede sizin payınız neydi?", desc: "Kurumsal işler ekip işidir. İyi yanıt, kişinin araştırmayı mı, akışı mı, ekranı mı yaptığını söyler." },
        { title: "Hangi kararı veriye bakarak değiştirdiniz?", desc: "Yanıt yoksa tasarım zevke göre yapılmış olabilir." },
        { title: "Teslim dosyasında ne olacak?", desc: "Mobil ekranlar, hata ve boş durumlar, bileşenler yazılı olmalı. Dosyanın sahibi siz olmalısınız." },
        { title: "Erişilebilirliği nasıl ele alıyorsunuz?", desc: "Renk kontrastı, klavye kullanımı ve form etiketleri tasarım sırasında çözülmeli, sona bırakılmamalı." },
      ],
    },
  ],
  fit: {
    title: "Bu hizmet size uygun mu?",
    yesTitle: "Uygun olduğu durumlar",
    yes: [
      "Ziyaretçi geliyor ama form doldurmuyor ya da satın almıyor",
      "Yeni bir uygulama ya da site için geliştirmeden önce netlik istiyorsunuz",
      "Ürününüz büyüdü, ekranlar birbirine benzemiyor",
      "Yazılım ekibiniz var ama tasarımcınız yok",
    ],
    noTitle: "Önce başka çözüm düşünün",
    no: [
      "Siteye neredeyse hiç ziyaretçi gelmiyor: önce trafik gerekir",
      "Yalnızca logo ya da afiş istiyorsunuz: grafik tasarımcı daha uygundur",
      "Hazır şablonla hemen yayına çıkmanız yeterli: özel tasarım şart değil",
    ],
  },
  cost: {
    title: "UI/UX tasarım fiyatı neye göre belirlenir?",
    intro: "Teklif, ön analizden sonra kapsama göre hazırlanır. Fiyatı en çok şunlar değiştirir:",
    factors: [
      "Farklı ekran ve akış sayısı (sayfa sayısından daha belirleyicidir)",
      "Kullanıcı araştırması ve test yapılıp yapılmayacağı",
      "Yalnızca web mi, mobil uygulama da var mı",
      "Tasarım sistemi ve geliştirme sırasındaki kontrol",
    ],
    note: "Kodlama bu hizmetin parçası değildir. Mevcut yazılım ekibinizle çalışır ya da geliştirici bulmanıza yardımcı olurum.",
  },
  about: {
    title: "Kiminle çalışırsınız?",
    body: (
      <>
        <p>
          Ben Tonguç Karaçay. 26 yılı aşkın süredir dijital ürün ve kullanıcı deneyimi alanında çalışıyorum. Türk Hava Yolları, BMW ve Borusan Otomotiv&apos;in web ve mobil projelerinde görev aldım.
        </p>
        <p>
          İstanbul&apos;dayım; Ankara dahil Türkiye&apos;nin her yerindeki ve yurt dışındaki ekiplerle uzaktan çalışırım. Tasarımı <Link href="/hizmetler/seo-danismanligi" className={inlineLink}>SEO danışmanlığıyla</Link> birlikte planlayabildiğim için site yenilenirken arama trafiği de hesaba katılır.
        </p>
        <p>
          <Link href="/projeler" className={inlineLink}>Projeleri inceleyebilir</Link> ya da <Link href="/hakkimda" className={inlineLink}>hakkımda sayfasını</Link> okuyabilirsiniz.
        </p>
      </>
    ),
  },
  faqTitle: "Sık sorulan sorular",
  faqs: [
    { question: "UI/UX tasarım ne kadar sürer?", answer: "Süreyi ekran sayısı, araştırma ve geri bildirim hızı belirler. Tek sayfalık bir iş haftalar, kapsamlı bir uygulama aylar sürebilir. Takvimi kapsam netleşince adım adım yazarım." },
    { question: "Mevcut sitemi yenileyebilir misiniz?", answer: "Evet. Önce mevcut siteyi incelerim, sonra baştan tasarımın mı yoksa seçilmiş ekranları düzeltmenin mi daha mantıklı olduğunu gerekçesiyle söylerim." },
    { question: "Hangi dosyaları teslim alırım?", answer: "Kapsama göre Figma tasarım dosyası, tıklanabilir prototip, bileşen kütüphanesi ve geliştirici notlarını alırsınız. Teslim listesi işe başlamadan yazılır." },
    { question: "Yeni tasarım Google sıralamamı etkiler mi?", answer: "Etkileyebilir. Adresler, başlıklar ve metinler plansız değişirse trafik düşebilir. Bu yüzden eski ve yeni sayfaların eşleştirme listesi tasarımla birlikte hazırlanmalıdır." },
  ],
  reading: {
    title: "Önce kendiniz öğrenmek isterseniz",
    links: [
      { href: "/ui-ux-designer-nedir-nasil-calisirlar", label: "UI/UX nedir, tasarımcı ne yapar?" },
      { href: "/yapay-zeka-ui-tasarim-araclari", label: "Yapay zeka UI tasarım araçları" },
      { href: "/yapay-zeka-kullanici-arastirmasi-otomasyonu", label: "Yapay zeka ile kullanıcı araştırması" },
    ],
  },
  final: {
    title: "Ekranlarınıza birlikte bakalım",
    body: "Site ya da uygulama adresinizi ve artmasını istediğiniz işlemi yazın. Gördüğüm en önemli sorunları birkaç iş günü içinde yazılı olarak iletirim.",
    email: "E-posta gönderin",
  },
  service: {
    name: "UI/UX Tasarım Hizmeti",
    description: "UX incelemesi, kullanıcı araştırması, akış ve arayüz tasarımı, prototip, kullanılabilirlik testi ve geliştirici teslimi.",
    type: "UI/UX tasarım",
    areaServed: "TR",
  },
  reviewed: { label: "Son güncelleme: 26 Aralık 2026", iso: "2026-12-26" },
};

type Props = { params: { locale: string } };

export default function UIUXTasarimPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  return <ServicePage content={content} />;
}
