import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import TrainingVisual from "@/components/TrainingVisual";
import { trainingPackages, trainingPackagesEn } from "@/lib/training";

export type TrainingModule = { title: string; desc: ReactNode; result: string };

const copy = {
  tr: { hours: (h: number) => `Yaklaşık ${h} saat.`, program: "Programı görün", outcome: "Elinizde kalan:", ask: "Bilgi alın", open: "Programı inceleyin", href: "/ai-egitimi#paketler" },
  en: { hours: (h: number) => `About ${h} hours.`, program: "See the program", outcome: "You leave with:", ask: "Ask about this package", open: "See the program", href: "/en/ai-training#packages" },
};

interface Props {
  locale: "tr" | "en";
  whatsapp?: (title: string) => string;
  /** Verilirse kartta "Programı görün" açılır: modüller ve her birinin sonunda elde kalan iş. */
  modules?: Record<string, TrainingModule[]>;
}

/** Eğitim paketi kartları (ana sayfa + /ai-egitimi): masaüstünde 2x2, üstte önce-sonra görseli, altta ne öğrenileceği. */
export default function TrainingCards({ locale, whatsapp, modules }: Props) {
  const t = copy[locale];
  const packages = locale === "tr" ? trainingPackages : trainingPackagesEn;
  return (
    <div className={modules ? "mt-10 grid items-start gap-6 lg:grid-cols-2" : "swipe-row mt-7 [&>*]:w-[88%] md:mt-10 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible lg:p-0 lg:[&>*]:w-auto lg:[&>*]:max-w-none"}>
      {packages.map((p) => (
        <article key={p.id} id={`paket-${p.id}`} className="group relative scroll-mt-28 flex flex-col overflow-hidden rounded-lg bg-white text-primary-950">
          <TrainingVisual id={p.id} locale={locale} />
          <div className="flex flex-1 flex-col p-6 md:p-8">
            <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-2 text-[17px] font-medium leading-snug">{p.result}</p>
            <ul className="mt-5 space-y-2.5 text-[15px] leading-snug text-primary-800">
              {p.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mb-6 mt-5 text-sm leading-snug text-primary-700">{p.who}. {t.hours(p.hours)}</p>
            {modules && (
              <details className="group/program mb-6 border-y border-primary-200">
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-base font-semibold [&::-webkit-details-marker]:hidden">
                  <span>{t.program}<span className="sr-only">: {p.title}</span></span>
                  <span aria-hidden="true" className="text-2xl leading-none text-accent-700 transition-transform group-open/program:rotate-45">+</span>
                </summary>
                <ol className="space-y-5 pb-6 pt-2">
                  {modules[p.id].map((m) => (
                    <li key={m.title}>
                      <h4 className="text-base font-semibold leading-snug">{m.title}</h4>
                      <p className="mt-1 text-[15px] leading-relaxed text-primary-800">{m.desc}</p>
                      <p className="mt-2 w-fit rounded bg-[#ffdfc2] px-2.5 py-1 text-sm leading-snug"><strong className="font-semibold">{t.outcome}</strong> {m.result}</p>
                    </li>
                  ))}
                </ol>
              </details>
            )}
            {whatsapp ? (
              <a href={whatsapp(p.title)} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-[48px] items-center justify-center rounded bg-primary-950 px-5 py-3 font-semibold text-white transition-colors duration-200 ease-out hover:bg-primary-800">
                {t.ask}<span className="sr-only">: {p.title}, WhatsApp</span>
              </a>
            ) : (
              <Link href={t.href} className="mt-auto inline-flex items-center gap-1.5 text-[15px] font-semibold after:absolute after:inset-0">
                <span className="link-draw">{t.open}<span className="sr-only">: {p.title}</span></span>
                <ArrowRight className="h-4 w-4 text-accent-700" />
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
