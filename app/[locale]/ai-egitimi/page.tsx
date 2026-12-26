import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight, Check } from "lucide-react";
import BlogImage from "@/components/BlogImage";
import PackageFinder, { type FinderRow } from "@/components/PackageFinder";
import TrainingCards, { type TrainingModule } from "@/components/TrainingCards";
import { inlineLink } from "@/components/services/ServicePage";
import { trainingPackages } from "@/lib/training";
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
const modules: Record<string, TrainingModule[]> = {
  ofis: [
      { title: "Toplantı notundan teklif, sunum ve e-postaya", desc: "Dağınık notlarınızı özete, görev listesine ve sonra bölüm bölüm belgeye çevirirsiniz.", result: "kendi işinizden bir teklif ya da sunum taslağı" },
      { title: "Rakip ve pazar araştırması", desc: "Rakiplerin sunduklarını yapay zekaya karşılaştırtır, her bilgiyi kaynağından kontrol edersiniz.", result: "kaynakları yazılı bir karşılaştırma tablosu" },
      { title: "Excel temizleme, raporlama ve faturadan tablo", desc: "Karışık tabloyu düzeltir, örnek faturalardaki bilgiyi tabloya aktarır ve yanlış okunan satırları yakalarsınız.", result: "her ay yenileyebileceğiniz bir rapor taslağı" },
  ],
  icerik: [
      { title: "Aylık sosyal medya planı", desc: "Marka bilgi kartınızı yazar, tek konudan farklı paylaşımlar çıkarırsınız.", result: "bir aylık içerik takvimi ve metin taslakları" },
      { title: "Ürün fotoğrafı ve reklam görseli", desc: "Telefonla çektiğiniz fotoğrafı düzenler, reklam için görsel ve metin seçenekleri hazırlarsınız. Ürünün kendisi olduğundan farklı gösterilmez.", result: "karşılaştırabileceğiniz reklam taslakları" },
      { title: "Tanıtım videosu, seslendirme ve Reels", desc: "Metinden ya da fotoğraftan kısa video yapar, uzun bir kayıttan klip çıkarır ve altyazı eklersiniz.", result: "paylaşıma hazır ilk videonuz" },
  ],
  otomasyon: [
      {
        title: "WhatsApp mesajlarına yanıt hazırlama",
        desc: (
          <>
            Gelen soruları türüne göre ayırır, onaylı bilgilerinizden yanıt taslağı üretirsiniz. Ayrıntısı <Link href="/ai-agent-musteri-hizmetleri-otomasyonu" className={inlineLink}>müşteri hizmetlerinde yapay zeka rehberinde</Link>.
          </>
        ),
        result: "yanıt şablonları ve taslak akışı",
      },
      { title: "Şirket bilgilerinizle yanıt veren asistan", desc: "Onaylı belgelerinizi yükler, asistanın bilmediği soruda bunu söylemesini sağlarsınız.", result: "kendi sorularınızla denediğiniz bir asistan" },
      { title: "Tekrarlanan işi otomatikleştirme", desc: "Her hafta yaptığınız bir işi, sizin onayınızda duran adımlara böler ve araçlarınıza bağlarsınız.", result: "tek komutla başlayan bir iş akışı" },
  ],
  web: [
      { title: "Web sitesi yapma ve Telegram'dan güncelleme", desc: "Sitenizi yapay zekaya yazdırır, telefonda kontrol edersiniz. Sonra Telegram'dan yazdığınız mesajla bir metni değiştiren akışı kurarsınız; değişiklik siz onaylamadan yayına girmez.", result: "yayına hazır bir web sitesi" },
      { title: "Google'da ve ChatGPT'de bulunma", desc: "Blog yazınızı kaynaklarıyla hazırlar, arama (SEO) ve yapay zeka yanıtları (GEO) için kurallarınızı tek komutla çalışan bir skill'e çevirirsiniz. Skill, yapay zekaya aynı işi aynı kurallarla yaptıran talimat dosyasıdır.", result: "kontrol edilmiş bir yazı ve kendi SEO ve GEO skill'iniz" },
      { title: "Kod bilmeden küçük uygulama yapma", desc: "Vibe coding denen yöntemle, istediğinizi yazarak fiyat hesaplama ya da başvuru formu gibi küçük bir araç yaptırır ve denersiniz.", result: "çalışan basit bir araç" },
  ],
};
// Kart bilgileri (ad, süre, kısa maddeler) ana sayfayla ortak: lib/training.ts
const totalHours = trainingPackages.reduce((sum, p) => sum + p.hours, 0);

const steps = [
  { title: "Tanışma görüşmesi", photo: "1566346289644-4e9c3dce657d", desc: "İşinizi ve hedefinizi konuşuruz. Eğitim gerekmiyorsa söylerim." },
  { title: "Program", photo: "1585435465945-bef5a93f8849", desc: "Çalışacağınız işleri ve örnekleri birlikte seçeriz." },
  { title: "Uygulamalı oturumlar", photo: "1516387938699-a93567ec168e", desc: "İzlemezsiniz, kendi işinizi oturumda yaparsınız." },
  { title: "Mentorluk", photo: "", desc: "Takıldığınız yerleri günlük işinizde birlikte çözeriz." },
];

const measures = [
  { title: "İşi tamamlama süresi", desc: "Kontrol ve düzeltme dahil, eğitim öncesine göre fark." },
  { title: "Düzeltme miktarı", desc: "Çalışanın değiştirmek zorunda kaldığı bölümler ve nedenleri." },
  { title: "Hata", desc: "Yanlış bilgi, eksik kaynak ya da marka diline uymayan ifade sayısı." },
  { title: "Veri kuralına uyum", desc: "Araca girilmemesi gereken bir bilginin girilip girilmediği." },
];

const pick = (...ids: string[]) => ids.map((id) => {
  const { title, result, hours } = trainingPackages.find((p) => p.id === id)!;
  return { id, title, result, hours };
});

const guide: FinderRow[] = [
  { who: "Kafe, güzellik salonu ya da mağaza", packs: pick("icerik"), note: "Bir de siteniz olsun istiyorsanız Web Atölyesi'ni ekleyin.", check: "ürün ve hizmet iddiaları, fotoğrafın gerçeğe uygunluğu" },
  { who: "E-ticaret", packs: pick("icerik", "otomasyon"), check: "ürün özellikleri ve müşteri yanıtları" },
  { who: "Emlak ofisi", packs: pick("icerik", "otomasyon"), check: "ilan bilgisi ve müşteri verisi" },
  { who: "Muhasebe ya da danışmanlık ofisi", packs: pick("ofis"), check: "rakamlar; müşteri belgesi yerine örnek belgeyle çalışılır" },
  { who: "Klinik ve sağlık kuruluşu", packs: pick("ofis", "otomasyon"), check: "tıbbi içerik hekim onayından geçer, hasta verisi araca girilmez; tanıtımda sağlık mevzuatı ayrıca kontrol edilir" },
  { who: "Ajans ya da yazılım şirketi", packs: pick("web", "otomasyon"), check: "kaynaklar ve müşteri onayı" },
  { who: "Tek başına çalışan", packs: [], note: "Bu hafta en çok zamanınızı alan işi düşünün ve onu öğreten paketle başlayın.", check: "yayından önce kendi son okumanız" },
];

const audiences = [
  {
    id: "kurumsal", title: "Ekibim için", lead: "Bir ekibin çalışma biçimi değişecekse.",
    items: ["5 kişi ve üzeri ekipler", "Departmanların kendi işlerine göre içerik", "Uygulamalı oturumlar ve mentorluk", "Şirkete özel veri ve kontrol kuralları", "Süre ve biçim birlikte belirlenir"],
    cta: "Kurumsal eğitim için yazın", href: CONTACT,
  },
  {
    id: "bireysel", title: "Kendim için", lead: "Tek kişi kendi işini hızlandıracaksa.",
    items: ["Serbest çalışanlar ve kendi işini yürütenler", "İstediğiniz paket: 4 ile 8 saat arası", "Canlı oturumlar ve kayıtlara erişim", "Kendi işinizden örnekler ve istek kütüphanesi", "Belirli bir dönem yok; başlangıcı birlikte seçeriz"],
    cta: "Bireysel eğitim için yazın", href: waLink("Merhaba, bireysel yapay zeka eğitimi hakkında bilgi almak istiyorum."),
  },
];

const faqs = [
  { question: "Yapay zeka eğitimi için teknik bilgi ya da kod bilmek gerekir mi?", answer: "Hayır. Eğitim sıfırdan başlar ve kod bilgisi istemez. Bilgisayar kullanabilmek ve oturumlar arasında uygulama yapmaya zaman ayırmak yeterlidir." },
  { question: "Kurumsal yapay zeka eğitimi ne kadar sürer?", answer: "Hızlı Ofis yaklaşık 4, İçerik Stüdyosu 6, Dijital Asistan 6, Web Atölyesi 8 saattir; dördü birlikte yaklaşık 24 saat sürer. Kurumsal programda süre, kişi sayısına ve seçilen işlere göre değişir ve tanışma görüşmesinden sonra belirlenir." },
  { question: "Eğitim online mı, yüz yüze mi yapılır?", answer: "İkisi de mümkündür. Bireysel programda oturumlar canlı yapılır ve kayda alınır. Kurumsal programda biçim, şirketinizin düzenine göre planlanır." },
  { question: "Eğitime şirketten kimler katılmalı?", answer: "Seçilen işi her gün yapan çalışanlar ve bu işin çıktısını onaylayan yönetici birlikte katılmalıdır. Yalnızca yöneticilerin katıldığı bir eğitim, günlük işin nasıl değişeceğini göstermez." },
  { question: "Ücretli yapay zeka aracı üyeliği gerekir mi?", answer: "Bazı modüllerde evet. Metin, sunum ve içerik planı gibi işlerin çoğu ücretsiz üyelikle denenebilir. Web sitesi, video ve otomasyon modüllerindeki bazı araçlar ücretli üyelik ister; üyelikler eğitime dahil değildir. Şirket verisiyle çalışılacaksa kurumsal hesap gerekebilir. Hangi üyeliğe gerçekten ihtiyaç olduğunu eğitimin başında netleştiririz." },
  { question: "Sektörümüz listede yok, yine de katılabilir miyiz?", answer: "Evet. Programın temel yapısı sektörden bağımsızdır; örnekler sizin işlerinizden seçilir. Uygun olup olmadığını tanışma görüşmesinde birlikte değerlendiririz." },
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

const body = "text-base leading-relaxed text-ink-body";

function Fold({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group border-t border-line py-5">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
        <h3 className="text-lg font-semibold text-ink">{title}</h3>
        <span aria-hidden="true" className="text-2xl leading-none text-ink-muted transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="pb-3 pt-4">{children}</div>
    </details>
  );
}

function Rows({ items }: { items: { title: string; desc: ReactNode }[] }) {
  return (
    <div className="mt-6 border-b border-line">
      {items.map((it) => (
        <div key={it.title} className="grid gap-2 border-t border-line py-4 md:grid-cols-[0.85fr_1.15fr] md:gap-8">
          <h4 className="text-base font-semibold text-ink">{it.title}</h4>
          <p className="text-base leading-relaxed text-ink-body">{it.desc}</p>
        </div>
      ))}
    </div>
  );
}

export default function AiEgitimiPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);

  return (
    <div className="pt-20">
      <section className="py-12 md:py-16">
        <div className="container-custom">
          <nav aria-label="Sayfa yolu" className="mb-6 flex items-center gap-2 text-sm text-ink-muted">
            <Link href="/" className="link-draw">Ana Sayfa</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-ink">Yapay Zeka Eğitimi</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-ink md:text-5xl xl:text-6xl">
                Şirketinize özel kurumsal yapay zeka eğitimi
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-body">
                Her modülde bir işi yapay zekayla baştan sona yaparsınız. Şirketlere ve bireylere, online ya da yüz yüze.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={CONTACT} className="btn-primary whitespace-nowrap">
                  Görüşme planlayın
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <a href={waLink("Merhaba, yapay zeka eğitimi hakkında bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer" className="btn-secondary whitespace-nowrap">
                  WhatsApp&apos;tan yazın
                </a>
              </div>
              <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-2.5 border-t border-line pt-5 text-[15px] font-medium text-ink">
                {["4 bağımsız paket", "Kod bilgisi gerekmez", "Kendi işiniz üzerinde"].map((x) => (
                  <li key={x} className="flex items-center gap-2"><Check aria-hidden="true" className="h-4 w-4 text-accent-ink" />{x}</li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-panel">
              <Image src="/tonguc-karacay-egitim.webp" alt="Tonguç Karaçay mikrofon başında anlatırken" fill priority sizes="(max-width: 1024px) 92vw, 520px" className="object-cover object-[50%_30%]" />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="container-custom">
          <h2 className="section-title">Eğitim kimin için?</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {audiences.map((a) => {
              const team = a.id === "kurumsal";
              return (
                <div key={a.id} id={a.id} className={`flex scroll-mt-28 flex-col items-start rounded-lg p-7 text-primary-950 md:p-10 ${team ? "bg-[#ffdfc2]" : "bg-surface-paper"}`}>
                  <h3 className="text-3xl font-semibold tracking-tight">{a.title}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-primary-800">{a.lead}</p>
                  <ul className="mb-8 mt-6 space-y-3 text-base leading-snug">
                    {a.items.map((x) => (
                      <li key={x} className="flex gap-3"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />{x}</li>
                    ))}
                  </ul>
                  <a href={a.href} {...(team ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="mt-auto inline-flex min-h-[48px] items-center rounded bg-primary-950 px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-primary-800">{a.cta}</a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

            <section id="paketler" className="scroll-mt-20 bg-surface-paper py-14 text-primary-950 md:py-20">
        <div className="container-custom">
          <h2 className="section-title !text-primary-950">Yapay zeka eğitim paketleri</h2>
          <p className="max-w-2xl text-[17px] leading-relaxed text-primary-700">
            İhtiyacınız olanı seçin; sıra ya da ön koşul yok, kod bilgisi gerekmez. Dördü birlikte yaklaşık {totalHours} saat.
          </p>
          <TrainingCards modules={modules} whatsapp={(title) => waLink(`Merhaba, ${title} eğitim paketi hakkında bilgi almak istiyorum.`)} />
          <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-primary-700">
            Her paket kısa bir girişle başlar: iyi istek (prompt) yazma, uydurma bilgiyi yakalama ve veri kuralları. Birden fazla paket alırsanız bu girişi tekrar etmeyiz. Bazı araçlar ücretli üyelik ister ve üyelikler eğitime dahil değildir; hangilerine ihtiyacınız olacağını başlamadan önce yazılı olarak iletirim.
          </p>
        </div>
      </section>

      <section id="secim" className="scroll-mt-20 py-16 md:py-24">
        <div className="container-custom">
          <h2 className="section-title">Size hangi paket uygun?</h2>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-body">İşinizi seçin, nereden başlayacağınızı görün.</p>
          <PackageFinder rows={guide} />
        </div>
      </section>

      <section id="surec" className="scroll-mt-20 bg-band py-16 md:py-24">
        <div className="container-custom">
          <h2 className="section-title">Eğitim nasıl ilerler?</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex items-center gap-5 sm:block">
                {i < steps.length - 1 && <span aria-hidden="true" className="absolute left-40 right-0 top-20 hidden border-t-2 border-dashed border-primary-300 lg:block" />}
                <div aria-hidden="true" className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-accent-500 sm:h-40 sm:w-40">
                  {s.photo
                    ? <BlogImage src={`https://images.unsplash.com/photo-${s.photo}?w=800&auto=format&fit=crop&q=80`} alt="" sizes="160px" className="h-full w-full object-cover" />
                    : <Image src="/tonguc-karacay-portre-2.webp" alt="" fill sizes="260px" className="origin-[55%_8%] scale-[1.35] object-cover object-top" />}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-ink sm:mt-5">{s.title}</h3>
                  <p className={`mt-1.5 ${body}`}>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-custom grid items-center gap-10 md:grid-cols-[0.6fr_1.4fr] lg:gap-16">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-panel">
            <Image src="/tonguc-karacay.jpg" alt="Tonguç Karaçay tabletinde çizim yaparken" fill sizes="(max-width: 768px) 92vw, 380px" className="object-cover" />
          </div>
          <div>
            <h2 className="section-title">Eğitimi kim veriyor?</h2>
            <div className="max-w-2xl space-y-4 text-[17px] leading-relaxed text-ink-body">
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

      <section id="ayrintilar" className="scroll-mt-20 bg-band py-16 md:py-24">
        <div className="container-custom grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <h2 className="section-title">Sık sorulan sorular</h2>
            <h3 className="mt-8 text-lg font-semibold text-ink">Önce okumak isterseniz</h3>
            <ul className="mt-3 space-y-3 text-base">
              {reading.map((l) => <li key={l.href}><Link href={l.href} className={inlineLink}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div className="min-w-0 border-b border-line">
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
            {faqs.map((f) => (
              <Fold key={f.question} title={f.question}>
                <p className={body}>{f.answer}</p>
              </Fold>
            ))}
            <Fold title="Hangi departman ne çalışır?">
          {/* Mobilde departman üstte, iki sütun yan yana; display değiştiği için tablo rolleri açıkça yazılı. */}
          <table role="table" className="mt-6 block w-full text-left text-[15px] md:table">
            <thead role="rowgroup" className="block md:table-header-group">
              <tr role="row" className="grid grid-cols-2 gap-x-6 border-b border-line text-ink md:table-row">
                <th role="columnheader" scope="col" className="hidden md:table-cell md:py-3 md:pr-6">Departman</th>
                <th role="columnheader" scope="col" className="py-3 font-semibold md:pr-6">Eğitimde çalışılan iş</th>
                <th role="columnheader" scope="col" className="py-3 font-semibold md:pr-6">İnsanın kontrol ettiği</th>
              </tr>
            </thead>
            <tbody role="rowgroup" className="block md:table-row-group">
              {departments.map((r) => (
                <tr key={r[0]} role="row" className="grid grid-cols-2 gap-x-6 gap-y-1.5 border-b border-line py-4 align-top text-ink-body md:table-row">
                  <th role="rowheader" scope="row" className="col-span-2 font-medium text-ink md:py-4 md:pr-6">{r[0]}</th>
                  <td role="cell" className="md:py-4 md:pr-6">{r[1]}</td>
                  <td role="cell" className="md:py-4 md:pr-6">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
              <div key={m.title} className="border-t border-line pt-5">
                <dt className="text-lg font-semibold text-ink">{m.title}</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-ink-body">{m.desc}</dd>
              </div>
            ))}
          </dl>
          <p className={`mt-6 ${body}`}>
            Ölçüm tablosunu ve formülünü <Link href="/kobi-yapay-zeka-egitim-programi" className={inlineLink}>KOBİ&apos;ler için yapay zeka eğitimi rehberinde</Link> bulabilirsiniz.
          </p>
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

      <section className="overflow-hidden bg-accent-500 pt-16 text-primary-950 md:pt-24">
        <div className="container-custom grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="lg:pb-24">
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-6xl">Ekibinizin işlerinden başlayalım</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-900">
              Kaç kişi olduğunuzu, hangi departmanların katılacağını ve en çok zaman alan işinizi yazın. Eğitimin size uygun olup olmadığını birlikte değerlendirelim.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={CONTACT} className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded bg-primary-950 px-7 font-semibold text-primary-100 transition-colors hover:bg-primary-800">
                Ekibiniz için görüşelim
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={waLink("Merhaba, ekibimiz için yapay zeka eğitimi hakkında görüşmek istiyorum.")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center justify-center rounded border-[1.5px] border-primary-950 px-6 font-semibold transition-colors hover:bg-primary-950/10">
                WhatsApp&apos;tan yazın
              </a>
            </div>
            <p className="mt-10 text-sm text-primary-900"><time dateTime="2026-12-26">Son güncelleme: 26 Aralık 2026</time></p>
          </div>
          <div className="relative mx-auto aspect-[10/9] w-full max-w-[420px] self-end lg:max-w-none">
            <Image src="/tonguc-karacay-portre-2.webp" alt="" fill sizes="(max-width: 1024px) 90vw, 520px" className="object-cover object-top" />
          </div>
        </div>
      </section>

      {schemas.map((s) => (
        <script key={s["@type"]} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(s)} />
      ))}
    </div>
  );
}
