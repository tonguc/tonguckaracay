import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import TrainingVisual from "@/components/TrainingVisual";
import { trainingPackages } from "@/lib/training";

export type TrainingModule = { title: string; desc: ReactNode; result: string };

interface Props {
  whatsapp?: (title: string) => string;
  /** Verilirse kartta "Programı görün" açılır: modüller ve her birinin sonunda elde kalan iş. */
  modules?: Record<string, TrainingModule[]>;
}

/** Eğitim paketi kartları (ana sayfa + /ai-egitimi): masaüstünde 2x2, üstte önce-sonra görseli, altta ne öğrenileceği. */
export default function TrainingCards({ whatsapp, modules }: Props) {
  return (
    <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
      {trainingPackages.map((p) => (
        <article key={p.id} id={`paket-${p.id}`} className="group relative scroll-mt-28 flex flex-col overflow-hidden rounded-lg bg-white text-primary-950">
          <TrainingVisual id={p.id} />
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
            <p className="mb-6 mt-5 text-sm leading-snug text-primary-700">{p.who}. Yaklaşık {p.hours} saat.</p>
            {modules && (
              <details className="group/program mb-6 border-y border-primary-200">
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-base font-semibold [&::-webkit-details-marker]:hidden">
                  <span>Programı görün<span className="sr-only">: {p.title}</span></span>
                  <span aria-hidden="true" className="text-2xl leading-none text-accent-700 transition-transform group-open/program:rotate-45">+</span>
                </summary>
                <ol className="space-y-5 pb-6 pt-2">
                  {modules[p.id].map((m) => (
                    <li key={m.title}>
                      <h4 className="text-base font-semibold leading-snug">{m.title}</h4>
                      <p className="mt-1 text-[15px] leading-relaxed text-primary-800">{m.desc}</p>
                      <p className="mt-2 w-fit rounded bg-[#ffdfc2] px-2.5 py-1 text-sm leading-snug"><strong className="font-semibold">Elinizde kalan:</strong> {m.result}</p>
                    </li>
                  ))}
                </ol>
              </details>
            )}
            {whatsapp ? (
              <a href={whatsapp(p.title)} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-[48px] items-center justify-center rounded bg-primary-950 px-5 py-3 font-semibold text-white transition-colors duration-200 ease-out hover:bg-primary-800">
                Bilgi alın<span className="sr-only">: {p.title}, WhatsApp</span>
              </a>
            ) : (
              <Link href="/ai-egitimi#paketler" className="mt-auto inline-flex items-center gap-1.5 text-[15px] font-semibold after:absolute after:inset-0">
                <span className="link-draw">Programı inceleyin<span className="sr-only">: {p.title}</span></span>
                <ArrowRight className="h-4 w-4 text-accent-700" />
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
