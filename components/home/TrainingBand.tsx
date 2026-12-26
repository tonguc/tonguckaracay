import Link from "next/link";
import TrainingCards from "@/components/TrainingCards";

const copy = {
  tr: { id: "egitim", title: "Yapay zeka eğitimi", more: "Eğitimin ayrıntıları", href: "/ai-egitimi", text: "Yapay zekayı kendi işinizde kullanmayı öğreten dört bağımsız paket. Kod bilgisi gerekmez." },
  en: { id: "training", title: "AI training for your team", more: "Training details", href: "/en/ai-training", text: "Four standalone packages that teach AI on the work your people already do. No coding needed." },
};

/** Ana sayfa eğitim bölümü: dört paket kartı (TR + EN). */
export default function TrainingBand({ locale }: { locale: string }) {
  const lang = locale === "tr" ? "tr" : "en";
  const t = copy[lang];
  return (
    <section id={t.id} className="scroll-mt-20 bg-band py-16 md:py-24">
      <div className="container-custom">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title mb-0">{t.title}</h2>
          <Link href={t.href} className="link-rest font-medium text-ink">{t.more}</Link>
        </div>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-body">{t.text}</p>
        <TrainingCards locale={lang} />
      </div>
    </section>
  );
}
