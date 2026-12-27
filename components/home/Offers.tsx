import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceVisual from "@/components/home/ServiceVisual";

/**
 * Hizmetler (2026-12, K-25): hero'nun hemen altında altı eşit görselli kart, markaların ÜSTÜNDE (kullanıcı isteği).
 * Başlık hizmetin adı (kullanıcı isteği: hizmet olduğu belli olsun), altındaki satır müşterinin kazancı. SEO ve GEO iki ayrı, eşit hizmet. Kartın tamamı tıklanır.
 */
const services = [
  { id: "seo", href: { tr: "/hizmetler/seo-danismanligi", en: "/en/services/seo-consulting" }, name: { tr: "SEO Danışmanlığı", en: "SEO Consulting" },
    title: { tr: "Google'da sizi bulsunlar", en: "Get found on Google" },
    text: { tr: "Yakınınızda arayan müşteri rakibinizi değil sizi görsün.", en: "When people nearby search, they should see you, not your competitor." } },
  { id: "geo", href: { tr: "/hizmetler/geo-optimizasyonu", en: "/en/services/geo-optimization" }, name: { tr: "GEO Optimizasyonu", en: "GEO Optimization" },
    title: { tr: "ChatGPT'ye soranlar sizi görsün", en: "Show up when people ask ChatGPT" },
    text: { tr: "Sitenizi, yapay zekanın kaynak gösterebileceği hale getiriyorum.", en: "I make your site something AI tools can read and cite." } },
  { id: "ai", href: { tr: "/hizmetler/yapay-zeka-cozumleri", en: "/en/services/ai-solutions" }, name: { tr: "Yapay Zeka Otomasyonu", en: "AI Automation" },
    title: { tr: "Siz çalışırken mesajlar yanıtlansın", en: "Messages answered while you work" },
    text: { tr: "Tekrarlanan sorular ve işler yapay zekaya, son söz size kalır.", en: "AI takes the repeated questions and tasks. You keep the final say." } },
  { id: "ux", href: { tr: "/hizmetler/ui-ux-tasarim", en: "/en/services/ui-ux-design" }, name: { tr: "UX ve Dönüşüm", en: "UX & Conversion" },
    title: { tr: "Sitenize giren sipariş versin", en: "Turn visitors into orders" },
    text: { tr: "Aradığını kolay bulan, kararsız kalmadan satın alan ziyaretçi.", en: "Visitors find what they need and buy without second thoughts." } },
  { id: "social", href: { tr: "/hizmetler/sosyal-medya-yonetimi", en: "/en/services/social-media-management" }, name: { tr: "Sosyal Medya Yönetimi", en: "Social Media Management" },
    title: { tr: "Hesabınız hiç boş kalmasın", en: "Never run out of posts" },
    text: { tr: "Plan, görsel ve paylaşım düzenli yürür, siz işinize bakarsınız.", en: "Planning, visuals and posting run on schedule while you run your business." } },
  { id: "ads", href: { tr: "/hizmetler/online-reklamcilik", en: "/en/services/online-advertising" }, name: { tr: "Online Reklam", en: "Online Advertising" },
    title: { tr: "Reklamınız doğru kişiye çıksın", en: "Ads that reach the right people" },
    text: { tr: "Google, Meta ve YouTube'da bütçenizin neye gittiğini görürsünüz.", en: "See where every part of your Google, Meta and YouTube budget goes." } },
];

export default function Offers({ locale }: { locale: string }) {
  const loc = locale === "tr" ? "tr" : "en";
  const isTr = loc === "tr";

  return (
    <section id="services" className="scroll-mt-20 bg-band py-12 md:py-24">
      <div className="container-custom">
        <h2 className="section-title">{isTr ? "Size nasıl yardımcı olabilirim?" : "How can I help you?"}</h2>
        <p className="max-w-2xl text-lg leading-relaxed text-ink-body">
          {isTr ? "Tek bir hizmet alabilir ya da hepsini tek elden yürütebilirsiniz." : "Take one service, or run all of them with a single partner."}
        </p>
        <div className="swipe-row mt-7 md:mt-10 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-x-7 lg:gap-y-12 lg:overflow-visible lg:p-0 lg:[&>*]:w-auto lg:[&>*]:max-w-none">
          {services.map((s) => (
            <article key={s.id} className="group relative flex flex-col">
              <ServiceVisual id={s.id} isTr={isTr} />
              <h3 className="mt-5 font-display text-[22px] font-semibold leading-snug tracking-tight text-ink xl:text-2xl">
                <Link href={s.href[loc]} className="after:absolute after:inset-0">
                  <span className="link-draw">{s.name[loc]}</span>
                  <ArrowRight className="ml-2 inline h-5 w-5 align-[-0.15em] text-accent-ink" />
                </Link>
              </h3>
              <p className="mt-2 text-[17px] font-medium leading-snug text-ink">{s.title[loc]}</p>
              <p className="mt-1.5 text-base leading-relaxed text-ink-body">{s.text[loc]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
