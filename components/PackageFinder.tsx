"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export interface FinderRow {
  who: string;
  packs: { id: string; title: string; result: string; hours: number }[];
  /** Paket önerisine ek kısa açıklama. */
  note?: string;
  check: string;
}

const copy = {
  tr: { group: "İşinizi seçin", lead: (who: string) => `${who} için önerim`, hours: (h: number) => `Yaklaşık ${h} saat.`, check: "Dikkat:" },
  en: { group: "Choose your business", lead: (who: string) => `My suggestion for: ${who}`, hours: (h: number) => `About ${h} hours.`, check: "Keep checking:" },
};

/** "Size hangi paket uygun?": işinizi seçin, öneri görünsün. Bütün satırlar HTML'de durur, seçilmeyenler gizlidir. */
export default function PackageFinder({ rows, locale }: { rows: FinderRow[]; locale: "tr" | "en" }) {
  const t = copy[locale];
  const [active, setActive] = useState(0);
  return (
    <div className="mt-5 grid gap-5 md:mt-8 md:gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
      <div role="group" aria-label={t.group} className="flex flex-wrap content-start gap-2 md:gap-2.5 lg:flex-col lg:items-start">
        {rows.map((r, i) => (
          <button
            key={r.who}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`min-h-[44px] rounded-full border px-4 py-2 text-left text-[15px] md:px-5 md:text-base font-medium transition-colors duration-200 ${i === active ? "border-primary-950 bg-primary-950 text-white" : "border-primary-300 bg-white text-primary-950 hover:border-primary-950"}`}
          >
            {r.who}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {rows.map((r, i) => (
          <div key={r.who} hidden={i !== active} className="rounded-lg bg-[#ffdfc2] p-5 text-primary-950 md:p-9">
            <h3 className="text-[15px] font-medium text-primary-800">{t.lead(r.who)}</h3>
            {r.packs.map((p) => (
              <a key={p.id} href={`#paket-${p.id}`} className="group mt-3 block border-t border-primary-950/20 pt-3 md:mt-4 md:pt-4">
                <span className="flex items-center gap-2 text-2xl font-semibold tracking-tight md:text-3xl"><span className="link-draw">{p.title}</span><ArrowRight className="h-5 w-5" /></span>
                <span className="mt-1.5 block text-base leading-snug text-primary-900">{p.result} {t.hours(p.hours)}</span>
              </a>
            ))}
            {r.note && <p className="mt-4 text-base leading-relaxed md:mt-5">{r.note}</p>}
            <p className="mt-4 text-[15px] md:mt-6 leading-relaxed text-primary-900"><strong className="font-semibold">{t.check}</strong> {r.check}.</p>
          </div>
        ))}
      </div>
    </div>
  );
}
