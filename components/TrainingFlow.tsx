"use client";

import { useState } from "react";

export interface TrainingFlowSector {
  name: string;
  steps: string[];
  outputs: string[];
}

interface Props {
  title: string;
  outputsLabel: string;
  sectors: TrainingFlowSector[];
}

/**
 * AI eğitimi hero'sunun sağ yarısı (D-18): seçilen sektörde eğitimde kurulan iş akışı.
 * Adımlar gerçek bir sıra; metinler sayfadaki `sectorDetails`ten gelir, burada metin yazılmaz.
 */
export default function TrainingFlow({ title, outputsLabel, sectors }: Props) {
  const [i, setI] = useState(0);
  const s = sectors[i];

  return (
    <div className="rounded-md border border-line bg-band p-7">
      <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={title}>
        {sectors.map((x, n) => (
          <button
            key={x.name}
            type="button"
            aria-pressed={n === i}
            onClick={() => setI(n)}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
              n === i
                ? "border-ink bg-ink text-page"
                : "border-line text-ink-body hover:border-accent-500/50 hover:text-ink"
            }`}
          >
            {x.name}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="min-h-[375px]">
        <ol key={i} className="flow mt-7">
          {s.steps.map((step, n) => (
            <li key={step} className="flow-step relative pb-5 pl-8 text-[17px] font-medium leading-snug text-ink last:pb-0" style={{ "--n": n } as React.CSSProperties}>
              {step}
            </li>
          ))}
        </ol>
        <div className="mt-6 border-t border-line pt-5">
          <h3 className="text-sm text-ink-muted">{outputsLabel}</h3>
          <ul className="mt-2 space-y-1.5 text-[15px] leading-snug text-ink-soft">
            {s.outputs.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
