import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight, Check } from "lucide-react";
import PackageVisual from "@/components/PackageVisual";
import { inlineLink } from "@/components/services/ServicePage";
import { ogImage } from "@/lib/og-image";

const URL_TR = "https://tonguckaracay.com/ai-egitimi";
const URL_EN = "https://tonguckaracay.com/en/ai-training";
const CONTACT = "/iletisim?konu=ai-egitimi";
const waLink = (message: string) => `https://wa.me/905323824838?text=${encodeURIComponent(message)}`;

const title = "Uygulamalı Kurumsal Yapay Zeka Eğitimi | Tonguç Karaçay";
const description =
  "Dört bağımsız paket: ofis, sosyal medya, otomasyon ve web. Her modülde bir iş yaptıran yapay zeka eğitimi; şirketlere ve bireylere, online ya da yüz yüze.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: URL_TR,
    languages: { tr: URL_TR, en: URL_EN, "x-default": URL_EN },
  },
  openGraph: { images: [ogImage.tr], title, description, url: URL_TR, type: "website" },
};

const KVKK_DOC = "https://www.kvkk.gov.tr/SharedFolderServer/CMSFiles/MTY5YTdkNjdjNzJlMjM.pdf";

const departments: [string, string, string][] = [
  ["Pazarlama", "Blog, sosyal medya ve reklam metni taslağı; içerik takvimi", "Marka dili, ürün bilgisi ve reklam iddiaları"],
  ["Satış", "Görüşme özeti, teklif metni ve takip e-postası taslağı", "Fiyat, koşul ve müşteriye verilen sözler"],
  ["Müşteri hizmetleri", "Sık sorulara onaylı belgelere dayanan yanıt taslağı", "Doğruluk, ton ve kişisel veri"],
  ["İnsan kaynakları", "İlan metni, oryantasyon belgesi ve duyuru taslağı", "Ayrımcı ifade; aday kararı yapay zekaya bırakılmaz"],
  ["Operasyon ve yönetim", "Toplantı notunu görev listesine çevirme, rapor özeti", "Sorumlu kişi, tarih ve rakamlar"],
  ["E-ticaret", "Ürün açıklaması ve kategori metni varyantları", "Ürün özellikleri ve yasaklı iddialar"],
];

// Dört bağımsız paket, her modül tek bir iş. Süreler yaklaşık; ilk grupta ölçülüp güncellenecek (docs/seo/ROADMAP.md, R-44).
// `short`: kartta görünen kısa ad; tam anlatım aşağıdaki açılır bölümde.
type Module = { title: string; short: string; desc: ReactNode; result: string };
const packages: { id: string; title: string; subtitle: string; hours: number; who: string; modules: Module[] }[] = [
  {
    id: "ofis",
    title: "Hızlı Ofis",
    subtitle: "Teklif, araştırma ve Excel",
    hours: 4,
    who: "Masa başı işleri çok zaman alanlar için",
    modules: [
      { title: "Toplantı notundan teklif, sunum ve e-postaya", short: "Teklif, sunum ve e-posta", desc: "Dağınık notlarınızı özete, görev listesine ve sonra bölüm bölüm belgeye çevirirsiniz.", result: "kendi işinizden bir teklif ya da sunum taslağı" },
      { title: "Rakip ve pazar araştırması", short: "Rakip araştırması", desc: "Rakiplerin sunduklarını yapay zekaya karşılaştırtır, her bilgiyi kaynağından kontrol edersiniz.", result: "kaynakları yazılı bir karşılaştırma tablosu" },
      { title: "Excel temizleme, raporlama ve faturadan tablo", short: "Excel raporu ve faturadan tablo", desc: "Karışık tabloyu düzeltir, örnek faturalardaki bilgiyi tabloya aktarır ve yanlış okunan satırları yakalarsınız.", result: "her ay yenileyebileceğiniz bir rapor taslağı" },
    ],
  },
  {
    id: "icerik",
    title: "İçerik Stüdyosu",
    subtitle: "Sosyal medya, görsel ve video",
    hours: 6,
    who: "Hesabını kendi yönetenler için",
    modules: [
      { title: "Aylık sosyal medya planı", short: "Aylık sosyal medya planı", desc: "Marka bilgi kartınızı yazar, tek konudan farklı paylaşımlar çıkarırsınız.", result: "bir aylık içerik takvimi ve metin taslakları" },
      { title: "Ürün fotoğrafı ve reklam görseli", short: "Ürün fotoğrafı ve reklam görseli", desc: "Telefonla çektiğiniz fotoğrafı düzenler, reklam için görsel ve metin seçenekleri hazırlarsınız. Ürünün kendisi olduğundan farklı gösterilmez.", result: "karşılaştırabileceğiniz reklam taslakları" },
      { title: "Tanıtım videosu, seslendirme ve Reels", short: "Tanıtım videosu ve Reels", desc: "Metinden ya da fotoğraftan kısa video yapar, uzun bir kayıttan klip çıkarır ve altyazı eklersiniz.", result: "paylaşıma hazır ilk videonuz" },
    ],
  },
  {
    id: "otomasyon",
    title: "Dijital Asistan",
    subtitle: "Müşteri yanıtları ve otomasyon",
    hours: 6,
    who: "Aynı soruları yanıtlayan ekipler için",
    modules: [
      {
        title: "WhatsApp mesajlarına yanıt hazırlama", short: "WhatsApp yanıtları",
        desc: (
          <>
            Gelen soruları türüne göre ayırır, onaylı bilgilerinizden yanıt taslağı üretirsiniz. Ayrıntısı <Link href="/ai-agent-musteri-hizmetleri-otomasyonu" className={inlineLink}>müşteri hizmetlerinde yapay zeka rehberinde</Link>.
          </>
        ),
        result: "yanıt şablonları ve taslak akışı",
      },
      { title: "Şirket bilgilerinizle yanıt veren asistan", short: "Şirketinizi bilen asistan", desc: "Onaylı belgelerinizi yükler, asistanın bilmediği soruda bunu söylemesini sağlarsınız.", result: "kendi sorularınızla denediğiniz bir asistan" },
      { title: "Tekrarlanan işi otomatikleştirme", short: "Tekrarlanan işlerin otomasyonu", desc: "Her hafta yaptığınız bir işi, sizin onayınızda duran adımlara böler ve araçlarınıza bağlarsınız.", result: "tek komutla başlayan bir iş akışı" },
    ],
  },
  {
    id: "web",
    title: "Web Atölyesi",
    subtitle: "Web sitesi, SEO ve uygulama",
    hours: 8,
    who: "Sitesini kendisi yapmak isteyenler için",
    modules: [
      { title: "Web sitesi yapma ve Telegram'dan güncelleme", short: "Web sitesi ve Telegram'dan güncelleme", desc: "Sitenizi yapay zekaya yazdırır, telefonda kontrol edersiniz. Sonra Telegram'dan yazdığınız mesajla bir metni değiştiren akışı kurarsınız; değişiklik siz onaylamadan yayına girmez.", result: "yayına hazır bir web sitesi" },
      { title: "Google'da ve ChatGPT'de bulunma", short: "Google'da ve ChatGPT'de bulunma", desc: "Blog yazınızı kaynaklarıyla hazırlar, arama (SEO) ve yapay zeka yanıtları (GEO) için kurallarınızı tek komutla çalışan bir skill'e çevirirsiniz. Skill, yapay zekaya aynı işi aynı kurallarla yaptıran talimat dosyasıdır.", result: "kontrol edilmiş bir yazı ve kendi SEO ve GEO skill'iniz" },
      { title: "Kod bilmeden küçük uygulama yapma", short: "Kod bilmeden küçük uygulama", desc: "Vibe coding denen yöntemle, istediğinizi yazarak fiyat hesaplama ya da başvuru formu gibi küçük bir araç yaptırır ve denersiniz.", result: "çalışan basit bir araç" },
    ],
  },
];
const totalHours = packages.reduce((sum, p) => sum + p.hours, 0);

const steps = [
  { title: "Tanışma görüşmesi", desc: "İşinizi ve hedefinizi konuşuruz. Eğitim gerekmiyorsa söylerim." },
  { title: "Program", desc: "Çalışacağınız işleri ve örnekleri birlikte seçeriz." },
  { title: "Uygulamalı oturumlar", desc: "İzlemezsiniz, kendi işinizi oturumda yaparsınız." },
  { title: "Mentorluk", desc: "Takıldığınız yerleri günlük işinizde birlikte çözeriz." },
];

const measures = [
  { title: "İşi tamamlama süresi", desc: "Kontrol ve düzeltme dahil, eğitim öncesine göre fark." },
  { title: "Düzeltme miktarı", desc: "Çalışanın değiştirmek zorunda kaldığı bölümler ve nedenleri." },
  { title: "Hata", desc: "Yanlış bilgi, eksik kaynak ya da marka diline uymayan ifade sayısı." },
  { title: "Veri kuralına uyum", desc: "Araca girilmemesi gereken bir bilginin girilip girilmediği." },
];

const guide: [string, string, string][] = [
  ["Kafe, güzellik salonu ya da mağaza", "İçerik Stüdyosu; siteniz de olacaksa Web Atölyesi", "Ürün ve hizmet iddiaları, fotoğrafın gerçeğe uygunluğu"],
  ["E-ticaret", "İçerik Stüdyosu ve Dijital Asistan", "Ürün özellikleri, müşteri yanıtları"],
  ["Emlak ofisi", "İçerik Stüdyosu ve Dijital Asistan", "İlan bilgisi, müşteri verisi"],
  ["Muhasebe ya da danışmanlık ofisi", "Hızlı Ofis", "Rakamlar; müşteri belgesi yerine örnek belgeyle çalışılır"],
  ["Klinik ve sağlık kuruluşu", "Hızlı Ofis ve Dijital Asistan", "Tıbbi içerik hekim onayından geçer, hasta verisi araca girilmez; tanıtımda sağlık mevzuatı ayrıca kontrol edilir"],
  ["Ajans ya da yazılım şirketi", "Web Atölyesi ve Dijital Asistan", "Kaynaklar, müşteri onayı"],
  ["Tek başına çalışan", "En çok zaman aldığı işin paketi", "Yayından önce kendi son okuması"],
];

const faqs = [
  { question: "Yapay zeka eğitimi için teknik bilgi ya da kod bilmek gerekir mi?", answer: "Hayır. Eğitim sıfırdan başlar ve kod bilgisi istemez. Bilgisayar kullanabilmek ve oturumlar arasında uygulama yapmaya zaman ayırmak yeterlidir." },
  { question: "Kurumsal yapay zeka eğitimi ne kadar sürer?", answer: "Hızlı Ofis yaklaşık 4, İçerik Stüdyosu 6, Dijital Asistan 6, Web Atölyesi 8 saattir; dördü birlikte yaklaşık 24 saat sürer. Kurumsal programda süre, kişi sayısına ve seçilen işlere göre değişir ve tanışma görüşmesinden sonra belirlenir." },
  { question: "Paketleri sırayla almak gerekir mi?", answer: "Hayır. Her paket kendi başına alınabilir ve hiçbiri diğerinin ön koşulu değildir. Örneğin yalnızca sosyal medya için içerik üretmek isteyen biri Hızlı Ofis paketini almadan İçerik Stüdyosu ile başlayabilir." },
  { question: "Eğitim online mı, yüz yüze mi yapılır?", answer: "İkisi de mümkündür. Bireysel programda oturumlar canlı yapılır ve kayda alınır. Kurumsal programda biçim, şirketinizin düzenine göre planlanır." },
  { question: "Eğitime şirketten kimler katılmalı?", answer: "Seçilen işi her gün yapan çalışanlar ve bu işin çıktısını onaylayan yönetici birlikte katılmalıdır. Yalnızca yöneticilerin katıldığı bir eğitim, günlük işin nasıl değişeceğini göstermez." },
  { question: "Ücretli yapay zeka aracı üyeliği gerekir mi?", answer: "Bazı modüllerde evet. Metin, sunum ve içerik planı gibi işlerin çoğu ücretsiz üyelikle denenebilir. Web sitesi, video ve otomasyon modüllerindeki bazı araçlar ücretli üyelik ister; üyelikler eğitime dahil değildir. Şirket verisiyle çalışılacaksa kurumsal hesap gerekebilir. Hangi üyeliğe gerçekten ihtiyaç olduğunu eğitimin başında netleştiririz." },
  { question: "Sektörümüz tabloda yok, yine de katılabilir miyiz?", answer: "Evet. Programın temel yapısı sektörden bağımsızdır; örnekler sizin işlerinizden seçilir. Uygun olup olmadığını tanışma görüşmesinde birlikte değerlendiririz." },
  { question: "Eğitim bitince elimizde ne kalır?", answer: "Modüllerde yaptığınız işlerin kendisi, işlerinize göre hazırlanmış istek kütüphanesi, denenmiş iş akışı taslakları ve ekibin uyacağı yazılı veri ve kontrol kuralları kalır." },
];

const reading = [
  { href: "/kobi-yapay-zeka-egitim-programi", label: "KOBİ'ler için eğitim programı nasıl planlanır?" },
  { href: "/yapay-zeka-araclari-ve-kullanim-alanlari", label: "Yapay zeka araçları ve kullanım alanları" },
  { href: "/ai-agent-nedir-dijital-pazarlamada-nasil-kullanilir", label: "AI agent nedir?" },
];

const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

const provider = { "@type": "Person", name: "Tonguç Karaçay", url: "https://tonguckaracay.com" };

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    url: URL_TR,
    name: "Kurumsal Yapay Zeka Eğitimi",
    description: "5 kişi ve üzeri ekipler için, departmanların kendi işleri üzerinden ilerleyen uygulamalı yapay zeka eğitimi ve mentorluk.",
    serviceType: "Kurumsal yapay zeka eğitimi",
    areaServed: "TR",
    provider,
  },
  {
    "@context": "https://schema.org",
    "@type": "Course",
    url: `${URL_TR}#bireysel`,
    name: "Bireysel Yapay Zeka Eğitimi",
    description: "Tek başına çalışanlar ve kendi işini büyütenler için dört bağımsız paketten oluşan, tamamı yaklaşık 24 saatlik uygulamalı yapay zeka eğitimi.",
    inLanguage: "tr",
    provider,
    hasCourseInstance: { "@type": "CourseInstance", courseMode: ["Online", "Onsite"], courseWorkload: "PT24H", instructor: provider },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "tr",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: "https://tonguckaracay.com" },
      { "@type": "ListItem", position: 2, name: "Yapay Zeka Eğitimi", item: URL_TR },
    ],
  },
];

const body = "text-base leading-relaxed text-primary-300";

function Fold({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group border-t border-surface-border py-5">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <span aria-hidden="true" className="text-2xl leading-none text-primary-400 transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="pb-3 pt-4">{children}</div>
    </details>
  );
}

function Rows({ items }: { items: { title: string; desc: ReactNode }[] }) {
  return (
    <div className="mt-6 border-b border-surface-border">
      {items.map((it) => (
        <div key={it.title} className="grid gap-2 border-t border-surface-border py-4 md:grid-cols-[0.85fr_1.15fr] md:gap-8">
          <h4 className="text-base font-semibold text-white">{it.title}</h4>
          <p className="text-base leading-relaxed text-primary-300">{it.desc}</p>
        </div>
      ))}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 border-b border-surface-border text-base leading-relaxed text-primary-300">
      {items.map((x) => <li key={x} className="border-t border-surface-border py-3.5">{x}</li>)}
    </ul>
  );
}

export default function AiEgitimiPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);

  return (
    <div className="pt-20">
      <section className="py-12 md:py-16">
        <div className="container-custom">
          <nav aria-label="Sayfa yolu" className="mb-6 flex items-center gap-2 text-sm text-primary-400">
            <Link href="/" className="link-draw">Ana Sayfa</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">Yapay Zeka Eğitimi</span>
          </nav>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-14">
            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl xl:text-6xl">
              Şirketinize özel kurumsal yapay zeka eğitimi
            </h1>
            <div>
              <p className="text-lg leading-relaxed text-primary-300">
                Her modülde bir işi yapay zekayla baştan sona yaparsınız. Şirketlere ve bireylere, online ya da yüz yüze.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href={CONTACT} className="btn-primary whitespace-nowrap">
                  Görüşme planlayın
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <a href={waLink("Merhaba, yapay zeka eğitimi hakkında bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer" className="btn-secondary whitespace-nowrap">
                  WhatsApp&apos;tan yazın
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="paketler" className="scroll-mt-20 bg-surface-paper py-14 text-primary-950 md:py-20">
        <div className="container-custom">
          <h2 className="section-title !text-primary-950">Yapay zeka eğitim paketleri</h2>
          <p className="max-w-2xl text-[17px] leading-relaxed text-primary-700">
            İhtiyacınız olanı seçin; sıra ya da ön koşul yok, kod bilgisi gerekmez. Dördü birlikte yaklaşık {totalHours} saat.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {packages.map((p) => (
              <article key={p.id} className="flex flex-col overflow-hidden rounded-md border border-primary-200 bg-white">
                <PackageVisual id={p.id} />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-1 text-[15px] leading-snug text-primary-700 xl:min-h-[42px]">{p.who}</p>
                  <p className="mt-5 flex items-baseline gap-2">
                    <span className="text-4xl font-semibold tracking-tight">{p.hours}</span>
                    <span className="text-base text-primary-700">saat, yaklaşık</span>
                  </p>
                  <ul className="mb-7 mt-5 space-y-3 border-t border-primary-200 pt-5 text-[15px] leading-snug">
                    {p.modules.map((m) => (
                      <li key={m.short} className="flex gap-2.5">
                        <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
                        {m.short}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={waLink(`Merhaba, ${p.title} eğitim paketi hakkında bilgi almak istiyorum.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex min-h-[48px] items-center justify-center rounded bg-primary-950 px-5 py-3 font-semibold text-white transition-colors duration-200 ease-out hover:bg-primary-800"
                  >
                    Bilgi alın<span className="sr-only">: {p.title}, WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-primary-700">
            <strong className="font-semibold text-primary-950">Araç üyelikleri:</strong> İçerik Stüdyosu, Dijital Asistan ve Web Atölyesi paketlerindeki bazı araçlar ücretli üyelik ister ve üyelikler eğitime dahil değildir. Hangilerine ihtiyacınız olacağını başlamadan önce yazılı olarak iletirim.
          </p>
        </div>
      </section>

      <section id="surec" className="scroll-mt-20 py-16 md:py-24">
        <div className="container-custom">
          <h2 className="section-title">Eğitim nasıl ilerler?</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-primary-500 pt-5">
                <span aria-hidden="true" className="text-3xl font-semibold text-primary-400">{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-white">{s.title}</h3>
                <p className={`mt-1.5 ${body}`}>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-surface-dark py-16 md:py-24">
        <div className="container-custom grid items-center gap-10 md:grid-cols-[0.6fr_1.4fr] lg:gap-16">
          <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded bg-surface-card">
            <Image src="/tonguc-karacay-portre.jpg" alt="Tonguç Karaçay" fill sizes="(max-width: 768px) 90vw, 320px" className="object-cover object-[50%_35%] saturate-[0.85]" />
          </div>
          <div>
            <h2 className="section-title">Eğitimi kim veriyor?</h2>
            <div className="max-w-2xl space-y-4 text-[17px] leading-relaxed text-primary-300">
              <p>
                Ben veriyorum: Tonguç Karaçay. 26 yılı aşkın süredir dijital ürün, kullanıcı deneyimi ve dijital pazarlama alanlarında çalışıyorum. eva.guru&apos;da yapay zeka destekli reklam otomasyonu platformunun kullanıcı deneyimi çalışmalarına liderlik ettim.
              </p>
              <p>
                Öğrettiğim yöntemleri kendi işlerimde de kullanıyorum: <Link href="/ai-projects/auditpro" className={inlineLink}>AuditPro</Link> ve <Link href="/ai-projects/hastaonay" className={inlineLink}>hastaOnay</Link> bu şekilde geliştirildi. Geçmişim <Link href="/hakkimda" className={inlineLink}>hakkımda sayfasında</Link>, işlerim <Link href="/projeler" className={inlineLink}>projelerde</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="ayrintilar" className="scroll-mt-20 py-16 md:py-24">
        <div className="container-custom grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <h2 className="section-title">Eğitimin ayrıntıları</h2>
            <p className={`max-w-sm ${body}`}>Merak ettiğiniz başlığı açın.</p>
          </div>
          <div className="min-w-0 border-b border-surface-border">
            <Fold title="Kurumsal yapay zeka eğitimi nedir, neleri kapsar?" open>
          <div className={`space-y-4 ${body}`}>
            <p>
              Kurumsal yapay zeka eğitimi, bir şirketin çalışanlarına yapay zeka araçlarını kendi görevlerinde güvenli ve kontrollü kullanmayı öğreten uygulamalı programdır. Genel bir kurstan farkı, örneklerin ve kuralların o şirketin işlerinden seçilmesidir.
            </p>
            <p>
              İyi bir program üç soruyu yanıtlar: Hangi iş için hangi araç kullanılacak? Araca hangi bilgi girilmeyecek? Çıktıyı kim kontrol edecek?
            </p>
          </div>

            </Fold>
            <Fold title="Hangi departman ne çalışır?">
          {/* Mobilde departman üstte, iki sütun yan yana; display değiştiği için tablo rolleri açıkça yazılı. */}
          <table role="table" className="mt-6 block w-full text-left text-[15px] md:table">
            <thead role="rowgroup" className="block md:table-header-group">
              <tr role="row" className="grid grid-cols-2 gap-x-6 border-b border-surface-border text-white md:table-row">
                <th role="columnheader" scope="col" className="hidden md:table-cell md:py-3 md:pr-6">Departman</th>
                <th role="columnheader" scope="col" className="py-3 font-semibold md:pr-6">Eğitimde çalışılan iş</th>
                <th role="columnheader" scope="col" className="py-3 font-semibold md:pr-6">İnsanın kontrol ettiği</th>
              </tr>
            </thead>
            <tbody role="rowgroup" className="block md:table-row-group">
              {departments.map((r) => (
                <tr key={r[0]} role="row" className="grid grid-cols-2 gap-x-6 gap-y-1.5 border-b border-surface-border py-4 align-top text-primary-300 md:table-row">
                  <th role="rowheader" scope="row" className="col-span-2 font-medium text-white md:py-4 md:pr-6">{r[0]}</th>
                  <td role="cell" className="md:py-4 md:pr-6">{r[1]}</td>
                  <td role="cell" className="md:py-4 md:pr-6">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
            </Fold>
            <Fold title="Paketlerde hangi modüller var?">
          <div className="space-y-9">
            {packages.map((p) => (
              <div key={p.id}>
                <h4 className="text-lg font-semibold text-white">{p.title}, yaklaşık {p.hours} saat</h4>
                <ul className="mt-3 space-y-4">
                  {p.modules.map((m) => (
                    <li key={m.title} className={body}>
                      <strong className="font-semibold text-white">{m.title}.</strong> {m.desc} Modül sonunda: {m.result}.
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className={body}>
              Her paket kısa bir girişle başlar: iyi istek (prompt) yazma, uydurma bilgiyi yakalama ve veri kuralları. Birden fazla paket alırsanız bu girişi tekrar etmeyiz.
            </p>
          </div>
            </Fold>
            <Fold title="Hangi paket size uygun?">
          <p className={`${body}`}>
            Bu hafta en çok zamanınızı alan işi düşünün ve onu öğreten paketle başlayın. Aşağıdaki tablo başlangıç önerisidir.
          </p>
          <div className="mt-6 border-b border-surface-border">
            {guide.map(([who, pack, check]) => (
              <div key={who} className="grid gap-1.5 border-t border-surface-border py-5 md:grid-cols-[1fr_1fr_1.4fr] md:gap-8">
                <h4 className="text-base font-semibold text-white">{who}</h4>
                <p className="text-base text-white">{pack}</p>
                <p className="text-base leading-relaxed text-primary-300">Dikkat: {check}.</p>
              </div>
            ))}
          </div>
            </Fold>
            <Fold title="Çalışanlar şirket verisini yapay zekaya girebilir mi?">
          <div className={`space-y-4 ${body}`}>
            <p>
              Kural konmadan girmemelidir. Müşteri dosyası, çalışan bilgisi ve ticari sır, şirketin izin verdiği araç ve hesap belli olmadan yapay zeka aracına yazılmamalıdır. Bu sınırları eğitimde ekiple birlikte yazarız.
            </p>
            <p>
              Kişisel Verileri Koruma Kurumunun Şubat 2026 tarihli <a href={KVKK_DOC} className={inlineLink}>İş Yerlerinde Üretken Yapay Zekâ Araçlarının Kullanımı</a> belgesi, şirket kurallarında yer alabilecek konular arasında çalışanlara yönelik eğitim ve farkındalık çalışmalarını da sayıyor.
            </p>
          </div>
          <Rows
            items={[
              { title: "Yasak yerine kural", desc: "KVKK belgesinde, araçları tümüyle yasaklamanın gerçekçi sonuç vermeyeceği düşünülüyor; yasak, çalışanları kurumun kontrolü dışındaki kullanıma yöneltebilir. Belge, sınırları açık bir şirket politikası öneriyor." },
              { title: "Kişisel veri", desc: "Aynı belge, isim, tarih ve konum gibi ayırt edici ayrıntılar yerine anonim ve genel ifadeler kullanılmasını tavsiye ediyor. Eğitimdeki örnekler de böyle hazırlanır." },
              { title: "İnsan kontrolü", desc: "KVKK, yapay zeka çıktısının nihai kararın dayanağı sayılmamasını, insan denetiminde destekleyici unsur olarak ele alınmasını önemli buluyor." },
              {
                title: "Hesap seçimi",
                desc: (
                  <>
                    <a href="https://openai.com/enterprise-privacy/" className={inlineLink}>OpenAI</a>, <a href="https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" className={inlineLink}>Anthropic</a> ve <a href="https://knowledge.workspace.google.com/admin/gemini/generative-ai-in-google-workspace-privacy-hub" className={inlineLink}>Google Workspace</a>, kurumsal müşterilerinin verisini izinleri olmadan model eğitiminde kullanmadıklarını belirtiyor. Bireysel hesapların koşulları farklıdır.
                  </>
                ),
              },
            ]}
          />
          <p className={`mt-6 ${body}`}>
            Eğitim hukuki danışmanlık değildir. Aydınlatma metni ve yurt dışına veri aktarımı gibi konuları hukuk danışmanınızla netleştirin.
          </p>
            </Fold>
            <Fold title="Eğitimin işe yaradığı nasıl anlaşılır?">
          <p className={`${body}`}>
            Bunu görmek için aynı işi eğitimden önce ve sonra benzer örneklerle yapıp sonuçları karşılaştırın. Katılımcı memnuniyeti tek başına yeterli bir ölçü değildir.
          </p>
          <dl className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {measures.map((m) => (
              <div key={m.title} className="border-t border-surface-border pt-5">
                <dt className="text-lg font-semibold text-white">{m.title}</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-primary-300">{m.desc}</dd>
              </div>
            ))}
          </dl>
          <p className={`mt-6 ${body}`}>
            Ölçüm tablosunu ve formülünü <Link href="/kobi-yapay-zeka-egitim-programi" className={inlineLink}>KOBİ&apos;ler için yapay zeka eğitimi rehberinde</Link> bulabilirsiniz.
          </p>
            </Fold>
            <Fold title="Kurumsal eğitim mi, bireysel eğitim mi?">
          <p className={`${body}`}>
            Bir ekibin çalışma biçimi değişecekse kurumsal, tek kişi kendi işini hızlandıracaksa bireysel program uygundur.
          </p>
          <div className="mt-6 grid gap-10 md:grid-cols-2 md:gap-12">
            <div id="kurumsal" className="scroll-mt-28">
              <h4 className="text-lg font-semibold text-white">Kurumsal program</h4>
              <Bullets
                items={[
                  "5 kişi ve üzeri ekipler",
                  "Departmanların kendi işlerine göre içerik",
                  "Uygulamalı oturumlar ve mentorluk",
                  "Şirkete özel veri ve kontrol kuralları",
                  "Süre ve biçim birlikte belirlenir",
                ]}
              />
              <Link href={CONTACT} className="btn-secondary mt-7">Kurumsal program için yazın</Link>
            </div>
            <div id="bireysel" className="scroll-mt-28">
              <h4 className="text-lg font-semibold text-white">Bireysel program</h4>
              <Bullets
                items={[
                  "Serbest çalışanlar ve kendi işini yürütenler",
                  "İstediğiniz paket: 4 ile 8 saat arası; dördü yaklaşık 24 saat",
                  "Canlı oturumlar ve kayıtlara erişim",
                  "Kendi işinizden örnekler ve istek kütüphanesi",
                  "Belirli bir dönem yok; başlangıcı birlikte seçeriz",
                ]}
              />
              <a href={waLink("Merhaba, bireysel yapay zeka eğitimi hakkında bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-7">Bireysel program için yazın</a>
            </div>
          </div>
            </Fold>
            <Fold title="Eğitim mi, danışmanlık mı?">
          <div className={`mt-4 space-y-4 ${body}`}>
            <p>
              Sürecin sizin yerinize kurulmasını, sistemlerinize bağlanmasını ve bakımının yapılmasını istiyorsanız <Link href="/hizmetler/yapay-zeka-cozumleri" className={inlineLink}>yapay zeka danışmanlığı</Link> daha uygundur.
            </p>
            <p>
              Yalnızca temel kavramları öğrenmek istiyorsanız önce ücretsiz bir online kurs deneyin. Bu eğitim, öğrendiğini kendi işinde uygulamaya zaman ayıracak kişiler içindir; hazır gelir ya da garantili sonuç vaat etmez.
            </p>
          </div>
            </Fold>
          </div>
        </div>
      </section>

      <section className="bg-surface-dark py-16 md:py-24">
        <div className="container-custom grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <h2 className="section-title">Sık sorulan sorular</h2>
            <h3 className="mt-8 text-lg font-semibold text-white">Önce okumak isterseniz</h3>
            <ul className="mt-3 space-y-3 text-base">
              {reading.map((l) => <li key={l.href}><Link href={l.href} className={inlineLink}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div className="border-b border-surface-border">
            {faqs.map((f) => (
              <Fold key={f.question} title={f.question}>
                <p className={body}>{f.answer}</p>
              </Fold>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-custom">
          <h2 className="section-title">Ekibinizin işlerinden başlayalım</h2>
          <p className={`max-w-2xl ${body}`}>
            Kaç kişi olduğunuzu, hangi departmanların katılacağını ve en çok zaman alan işinizi yazın. Eğitimin size uygun olup olmadığını birlikte değerlendirelim.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href={CONTACT} className="btn-primary text-lg">
              Ekibiniz için görüşelim
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a href={waLink("Merhaba, ekibimiz için yapay zeka eğitimi hakkında görüşmek istiyorum.")} target="_blank" rel="noopener noreferrer" className="btn-secondary text-lg">
              WhatsApp&apos;tan yazın
            </a>
          </div>
          <p className="mt-10 text-sm text-primary-400"><time dateTime="2026-12-26">Son güncelleme: 26 Aralık 2026</time></p>
        </div>
      </section>

      {schemas.map((s) => (
        <script key={s["@type"]} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(s)} />
      ))}
    </div>
  );
}
