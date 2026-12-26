import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceVisual from "@/components/home/ServiceVisual";

/**
 * Hizmetler (2026-12, K-25): hero'nun hemen altında altı eşit görselli kart, markaların ÜSTÜNDE (kullanıcı isteği).
 * SEO ve GEO iki ayrı, eşit hizmet. Kartın tamamı tıklanır.
 */
const services = [
  { id: "seo", href: { tr: "/hizmetler/seo-danismanligi", en: "/en/services/seo-consulting" }, name: { tr: "SEO Danışmanlığı", en: "SEO Consulting" },
    text: { tr: "Müşterileriniz Google'da aradığında sizi bulsun.", en: "Get found when your customers search on Google." } },
  { id: "geo", href: { tr: "/hizmetler/geo-optimizasyonu", en: "/en/services/geo-optimization" }, name: { tr: "GEO Optimizasyonu", en: "GEO Optimization" },
    text: { tr: "ChatGPT ve Gemini gibi araçlarda daha görünür olun.", en: "Become more visible in tools like ChatGPT and Gemini." } },
  { id: "ai", href: { tr: "/hizmetler/yapay-zeka-cozumleri", en: "/en/services/ai-solutions" }, name: { tr: "Yapay Zeka Otomasyonu", en: "AI Automation" },
    text: { tr: "Tekrarlanan işleri yapay zekaya bırakın, son onay sizde kalsın.", en: "Hand repetitive work to AI and keep the final say." } },
  { id: "ux", href: { tr: "/hizmetler/ui-ux-tasarim", en: "/en/services/ui-ux-design" }, name: { tr: "UX ve Dönüşüm", en: "UX & Conversion" },
    text: { tr: "Sitenize gelen ziyaretçiyi müşteriye çeviren tasarım.", en: "Design that turns the visitors you have into customers." } },
  { id: "social", href: { tr: "/hizmetler/sosyal-medya-yonetimi", en: "/en/services/social-media-management" }, name: { tr: "Sosyal Medya Yönetimi", en: "Social Media Management" },
    text: { tr: "Strateji, içerik takvimi ve düzenli paylaşım tek elden.", en: "Strategy, content calendar and steady posting in one place." } },
  { id: "ads", href: { tr: "/hizmetler/online-reklamcilik", en: "/en/services/online-advertising" }, name: { tr: "Online Reklam", en: "Online Advertising" },
    text: { tr: "Google, Meta ve YouTube reklamları, dönüşüm takibiyle.", en: "Google, Meta and YouTube ads with conversion tracking." } },
];

export default function Offers({ locale }: { locale: string }) {
  const loc = locale === "tr" ? "tr" : "en";
  const isTr = loc === "tr";

  return (
    <section id="services" className="scroll-mt-20 bg-band py-16 md:py-24">
      <div className="container-custom">
        <h2 className="section-title">{isTr ? "Size nasıl yardımcı olabilirim?" : "How can I help you?"}</h2>
        <p className="max-w-2xl text-lg leading-relaxed text-ink-body">
          {isTr ? "Tek bir hizmet alabilir ya da hepsini tek elden yürütebilirsiniz." : "Take one service, or run all of them with a single partner."}
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.id} className="group relative flex flex-col overflow-hidden rounded-md border border-line bg-page transition-colors duration-200 hover:border-primary-950">
              <ServiceVisual id={s.id} isTr={isTr} />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                  <Link href={s.href[loc]} className="after:absolute after:inset-0"><span className="link-draw">{s.name[loc]}</span></Link>
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ink-body">{s.text[loc]}</p>
                <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-semibold text-ink">
                  {isTr ? "İncele" : "Learn more"}
                  <ArrowRight className="h-4 w-4 text-accent-ink" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
