import { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ogImage } from "@/lib/og-image";
import ServicePage, { inlineLink, type ServicePageContent } from "@/components/services/ServicePage";

const title = "Yapay Zeka Danışmanlığı ve Otomasyon | Tonguç Karaçay";
const description =
  "KOBİ'ler için yapay zeka danışmanlığı: uygun süreci seçme, ölçümlü pilot, entegrasyon ve ekip eğitimi. Tek süreçle başlayın, ücretsiz ön analiz isteyin.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://tonguckaracay.com/hizmetler/yapay-zeka-cozumleri",
    languages: {
      tr: "https://tonguckaracay.com/hizmetler/yapay-zeka-cozumleri",
      en: "https://tonguckaracay.com/en/services/ai-solutions",
      "x-default": "https://tonguckaracay.com/en/services/ai-solutions",
    },
  },
  openGraph: {
    images: [ogImage.tr],
    title,
    description,
    type: "website",
    url: "https://tonguckaracay.com/hizmetler/yapay-zeka-cozumleri",
  },
};

const content: ServicePageContent = {
  id: "ai",
  locale: "tr",
  url: "https://tonguckaracay.com/hizmetler/yapay-zeka-cozumleri",
  home: { label: "Ana Sayfa", href: "/", url: "https://tonguckaracay.com" },
  breadcrumb: "Yapay Zeka Danışmanlığı",
  h1: "KOBİ'ler İçin Yapay Zeka Danışmanlığı ve Otomasyon",
  lead: "Tekrarlayan müşteri hizmetleri, satış, içerik ve operasyon işlerinizi inceler, hangisinin otomasyona değer olduğunu söylerim. Küçük bir pilotla başlar, işe yaradığı ölçülünce mevcut sistemlerinize bağlarız.",
  cta: "Ücretsiz ön analiz isteyin",
  processCta: "Süreci görün",
  proof: "Ölçümlü pilot · İnsan onaylı akışlar · İstanbul merkezli, uzaktan çalışma",
  answer: {
    title: "Yapay zeka danışmanlığı nedir?",
    body: (
      <>
        <p>
          Yapay zeka danışmanlığı, bir işletmenin hangi işinde yapay zeka kullanmasının mantıklı olduğunu belirleyen, çözümü küçük ölçekte deneyen ve sonuç iyiyse günlük işe yerleştiren hizmettir. Araç seçimi bu işin yalnızca bir parçasıdır.
        </p>
        <p>
          Yapay zeka otomasyonu ise bu çalışmanın çıktısıdır: örneğin gelen e-postayı sınıflandırıp yanıt taslağı hazırlayan ve göndermeden önce çalışanın onayını bekleyen bir akış.
        </p>
        <p>
          <strong className="font-semibold text-ink">Danışmanlık mı, AI eğitimi mi?</strong> Sürecin incelenip sizin için kurulmasını istiyorsanız danışmanlık uygundur. Ekibiniz araçları kendi kullanacaksa <Link href="/ai-egitimi" className={inlineLink}>yapay zeka eğitimi</Link> daha doğru başlangıçtır.
        </p>
      </>
    ),
  },
  compare: {
    title: "Danışmanlık kapsamında ne teslim edilir?",
    intro: "Her aşama, sizin kontrol edebileceğiniz bir çıktı ve kabul koşuluyla biter. Koşul sağlanmadan sonraki aşamaya geçilmez.",
    head: ["Aşama", "Teslim edilen çıktı", "Kabul koşulu"],
    rows: [
      ["Keşif", "Süreç haritası, kullanılacak veriler ve risk listesi", "Pilot, başlangıç değeri, insan onayı ve kapsam dışı işler yazılı"],
      ["Pilot", "Sınırları belli, çalışan bir deneme", "Kalite, süre, hata ve maliyet eski yöntemle karşılaştırıldı"],
      ["Entegrasyon", "Sistem bağlantıları, yetkiler, hata akışı", "Normal akış, insana devir ve geri alma denendi"],
      ["Devir ve bakım", "Kullanım kılavuzu, ekip eğitimi, izleme planı", "Sorumlu kişi, maliyet sınırı ve veri silme kuralı belli"],
    ],
  },
  scope: {
    title: "Hangi işler otomatikleştirilebilir?",
    intro: "En iyi ilk adım genellikle en gösterişli iş değil, sık tekrarlanan ve sonucu kolay kontrol edilen iştir.",
    items: [
      {
        title: "Müşteri hizmetleri",
        desc: (
          <>
            Sık soruları kendi belgelerinize dayanarak yanıtlayan, emin olmadığında çalışana devreden asistanlar. Örnek akışı <Link href="/ai-agent-musteri-hizmetleri-otomasyonu" className={inlineLink}>müşteri hizmetleri otomasyonu yazısında</Link> bulabilirsiniz.
          </>
        ),
      },
      { title: "Satış takibi", desc: "Formdan ya da WhatsApp'tan gelen talebi CRM'e kaydetme, özetleme ve yanıt taslağı hazırlama. Teklifi gönderme kararı satış ekibinde kalır." },
      { title: "Belge ve e-posta işleri", desc: "Fatura, başvuru ya da sipariş belgesinden bilgi çıkarma, eksik alanları işaretleme ve ilgili kişiye yönlendirme." },
      { title: "İçerik üretimi", desc: "Ürün açıklaması, blog taslağı ve sosyal medya metni. Kaynak ve ürün bilgisi kontrol edilmeden yayına giden akış kurmam." },
      { title: "Raporlama", desc: "Farklı araçlardaki verileri toplayıp haftalık özet hazırlama. Hesap koddan, yorum yapay zekadan gelir; rakamı dil modeline hesaplatmayız." },
      { title: "Özel asistan ve API bağlantıları", desc: "ChatGPT ve Claude API'leriyle, n8n, Make ve Zapier gibi otomasyon araçlarıyla ya da gerektiğinde özel kodla kurulum." },
    ],
  },
  process: {
    title: "Yapay zeka projesi nasıl ilerler?",
    intro: "Büyük bir dönüşüm planı yerine tek süreçle başlarız. Pilot işe yaramazsa projeyi orada bitirmek de geçerli bir sonuçtur.",
    steps: [
      { title: "Ücretsiz ön analiz", desc: "En çok zaman alan tekrarlı işinizi anlatırsınız. Yapay zekaya uygun olup olmadığını yazılı olarak iletirim." },
      { title: "Süreç keşfi", desc: "İşi yapan kişiyle adımları, istisnaları ve bugünkü süreyi çıkarırız. Kuralla çözülebilen adım için yapay zeka önermem." },
      { title: "Pilot", desc: "Çözümü sınırlı sayıda gerçek örnekle dener, hatalı sonuçları tek tek inceleriz." },
      { title: "Bağlantı ve yetki", desc: "Başarılı pilot CRM, e-posta, WhatsApp ya da takvime bağlanır. Her bağlantıya yalnızca gereken yetki verilir." },
      { title: "Eğitim ve izleme", desc: "Ekibiniz akışı kullanmayı ve durdurmayı öğrenir. Hata, maliyet ve kalite düzenli izlenir." },
    ],
  },
  measure: {
    title: "Otomasyonun işe yaradığı nasıl ölçülür?",
    intro: "Pilot başlamadan işin bugünkü süresini ve hata oranını kaydederiz. Bu iki sayı yoksa “kaç saat kazandık?” sorusunun dürüst bir yanıtı da olmaz.",
    items: [
      { title: "İş başına süre", desc: "Kontrol ve düzeltme süresi dahil, eskisine göre fark." },
      { title: "Düzeltme oranı", desc: "Çalışanın değiştirmek zorunda kaldığı sonuçların payı." },
      { title: "İnsana devir", desc: "Asistanın çözemeyip çalışana aktardığı işler ve nedenleri." },
      { title: "İş başına maliyet", desc: "Model, otomasyon aracı ve bakım gideri birlikte hesaplanır." },
    ],
    note: (
      <>
        Kullanım arttıkça model maliyeti de artar. Nasıl hesaplandığını <Link href="/claude-gpt-4-token-maliyet-karsilastirmasi" className={inlineLink}>token maliyeti yazısında</Link> anlattım.
      </>
    ),
  },
  extra: [
    {
      title: "Bir süreç otomasyona uygun mu?",
      intro: "Bu dört soruya evet diyebiliyorsanız pilot için iyi bir adaydır. Diyemiyorsanız önce süreci düzeltmek gerekir.",
      items: [
        { title: "Sık tekrarlanıyor mu?", desc: "Ayda iki kez yapılan bir işi otomatikleştirmek, kurulum ve bakım emeğini çoğu zaman karşılamaz." },
        { title: "Doğru sonuç tarif edilebiliyor mu?", desc: "Beş eski örneği alın ve doğru yanıtı yazın. İki çalışan farklı yanıt veriyorsa kural henüz net değildir." },
        { title: "Hata yakalanabiliyor mu?", desc: "Para, sağlık, hukuk ya da itibar riski taşıyan kararlarda son söz yetkili bir insanda kalmalıdır." },
        { title: "Veri kullanılabilir mi?", desc: "Bilgi dağınık, eski ya da izinsizse en iyi model bile güvenilir sonuç vermez." },
      ],
    },
    {
      title: "Verileriniz nasıl korunur?",
      intro: "Hangi verinin nereye gideceğini kurulumdan önce yazılı hale getiririz.",
      items: [
        { title: "Az veri", desc: "İş için gerekmeyen kişisel bilgi akışa alınmaz. Mümkünse isim ve numaralar gizlenir." },
        {
          title: "Model eğitimi",
          desc: (
            <>
              <a href="https://openai.com/enterprise-privacy/" className={inlineLink}>OpenAI</a> ve <a href="https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" className={inlineLink}>Anthropic</a>, kurumsal ürün ve API verilerini varsayılan olarak model eğitiminde kullanmadıklarını belirtiyor. Bireysel hesapların koşulları farklı olabilir; seçilen hesap ve ayar projede ayrıca kontrol edilir.
            </>
          ),
        },
        { title: "KVKK", desc: "KVKK uyumu tek bir araç özelliğiyle garanti edilemez. Aydınlatma, saklama süresi ve yurt dışına aktarım gibi konular hukuk danışmanınızla netleştirilmelidir." },
        { title: "Yetki ve geri alma", desc: "Akış yalnızca gerekli sistemlere erişir. Kim ne zaman durdurabilir, eski yönteme nasıl dönülür, baştan bellidir." },
      ],
    },
  ],
  fit: {
    title: "Yapay zeka danışmanlığı size uygun mu?",
    yesTitle: "Uygun olduğu durumlar",
    yes: [
      "Ekibiniz her gün aynı soruları yanıtlıyor ya da veri kopyalıyor",
      "Yapay zeka araçlarını deniyorsunuz ama günlük işe oturmadı",
      "Kurumsal ölçekte proje değil, sınırlı bir başlangıç istiyorsunuz",
      "Süreci anlatacak ve pilotu kontrol edecek bir çalışan ayırabiliyorsunuz",
    ],
    noTitle: "Önce başka çözüm düşünün",
    no: [
      "Mevcut yazılımınızdaki bir ayar aynı işi çözüyor",
      "Ekibiniz kendisi kurmak istiyor: önce eğitim daha uygundur",
      "Amaç yalnızca “yapay zeka kullanıyoruz” diyebilmek",
    ],
  },
  cost: {
    title: "Yapay zeka danışmanlığı ücreti neye göre belirlenir?",
    intro: "Önce sınırları belli bir pilot fiyatlanır; devamı pilotun sonucuna göre ayrıca konuşulur. Belirleyenler:",
    factors: [
      "Süreç ve istisna sayısı",
      "Bağlanacak sistemler ve veri hazırlığı",
      "Aylık işlem sayısı ve kullanılacak model",
      "Verinin hassasiyeti ve onay adımları",
      "Bakım ve ekip eğitimi",
    ],
    note: "Model ve otomasyon araçlarının kullanım ücreti danışmanlıktan ayrıdır; hesaplar sizin adınıza açılır.",
  },
  about: {
    title: "Kiminle çalışırsınız?",
    body: (
      <>
        <p>
          Ben Tonguç Karaçay. 26 yılı aşkın süredir dijital ürünler üzerinde çalışıyorum. Network Hardwares&apos;ta yapay zeka destekli ürün bulma ve görsel üretim akışları, eva.guru&apos;da reklam otomasyonu ekranları üzerinde çalıştım.
        </p>
        <p>
          Kendi ürünüm AuditPro&apos;yu da yapay zekadan yararlanarak geliştirdim. Bir otomasyona teknik gösteri olarak değil, birinin her gün kullanacağı ürün olarak bakarım.
        </p>
        <p>
          Örnekler için <Link href="/projeler" className={inlineLink}>projelere</Link>, geçmişim için <Link href="/hakkimda" className={inlineLink}>hakkımda sayfasına</Link> bakabilirsiniz.
        </p>
      </>
    ),
  },
  faqTitle: "Sık sorulan sorular",
  faqs: [
    { question: "Yapay zeka projesi ne kadar sürer?", answer: "Dar kapsamlı bir pilot çoğu zaman birkaç hafta içinde denenebilir. Canlı kullanım süresi veri hazırlığına, bağlantılara ve onay adımlarına bağlıdır; takvim keşiften sonra yazılır." },
    { question: "Teknik ekibimiz yok, yine de olur mu?", answer: "Evet. n8n, Make ve Zapier gibi araçlarla birçok akış az kodla kurulabilir. Yine de şirketinizde akıştan sorumlu bir kişi belirlemek gerekir." },
    { question: "Yapay zeka çalışanların yerini alır mı?", answer: "Bu hizmette hedef, tekrarlı adımları azaltmaktır. İstisnalar, müşteriyle ilişki ve riskli kararlar çalışanda kalır." },
    { question: "Chatbot yanlış bilgi verirse ne olur?", answer: "Asistanın yanıt vereceği konular sınırlanır, yanıtlar onaylı belgelere dayandırılır ve emin olunmayan sorular çalışana aktarılır. Hata yine de olabilir; bu yüzden konuşmalar düzenli incelenir." },
  ],
  reading: {
    title: "Önce kendiniz öğrenmek isterseniz",
    links: [
      { href: "/ai-egitimi", label: "Bireysel ve kurumsal yapay zeka eğitimi" },
      { href: "/ai-agent-nedir-dijital-pazarlamada-nasil-kullanilir", label: "AI agent nedir?" },
      { href: "/yapay-zeka-araclari-ve-kullanim-alanlari", label: "Yapay zeka araçları ve kullanım alanları" },
    ],
  },
  final: {
    title: "Tek bir süreçle başlayalım",
    body: "En çok zaman alan tekrarlı işinizi ve kullandığınız sistemleri yazın. Otomasyona uygun olup olmadığını birkaç iş günü içinde yazılı olarak iletirim.",
    email: "E-posta gönderin",
  },
  service: {
    name: "KOBİ'ler İçin AI Otomasyon Danışmanlığı",
    description: "KOBİ'ler için süreç keşfi, ölçümlü pilot, sistem entegrasyonu, ekip eğitimi ve bakımı kapsayan yapay zeka danışmanlığı.",
    type: "Yapay zeka danışmanlığı",
    areaServed: "TR",
  },
  reviewed: { label: "Son güncelleme: 26 Aralık 2026", iso: "2026-12-26" },
};

type Props = { params: { locale: string } };

export default function YapayZekaCozumleriPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  return <ServicePage content={content} />;
}
