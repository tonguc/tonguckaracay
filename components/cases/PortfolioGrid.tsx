"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { MoreButton } from "@/components/MobileMore";
import { portfolio, portfolioKindLabel, type PortfolioKind } from "@/lib/portfolio";

type Locale = "tr" | "en";
type Filter = "all" | PortfolioKind;

const base2 = ["col-span-2", "col-span-1"];
const sm3 = ["sm:col-span-3", "sm:col-span-2", "sm:col-span-1"];
const lg4 = ["lg:col-span-4", "lg:col-span-3", "lg:col-span-2", "lg:col-span-1"];
const closingSpan = (n: number) => `${base2[n % 2]} ${sm3[n % 3]} ${lg4[n % 4]}`;

/**
 * Behance portfolyosunun tamamı — tür filtresi + 2/3/4 sütunlu grid.
 * Kartlar Behance'teki proje sayfasına yeni sekmede gider.
 */
export default function PortfolioGrid({ locale }: { locale: Locale }) {
  const isTr = locale === "tr";
  const [filter, setFilter] = useState<Filter>("all");
  const [all, setAll] = useState(false);

  const kinds = (Object.keys(portfolioKindLabel) as PortfolioKind[]).filter((k) =>
    portfolio.some((p) => p.kind === k)
  );
  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: isTr ? "Tümü" : "All" },
    ...kinds.map((k) => ({
      key: k as Filter,
      label: portfolioKindLabel[k][locale],
    })),
  ];
  const items = filter === "all" ? portfolio : portfolio.filter((p) => p.kind === filter);
  // Telefonda ilk 8 iş; gerisi düğmeyle açılır.
  const short = !all && items.length > 8;

  return (
    <section className="mt-12 md:mt-24" aria-labelledby="portfolio-title">
      <div className="mb-5 md:mb-8">
        <h2 id="portfolio-title" className="section-title">
          {isTr ? "Seçili " : "Selected "}
          <span className="text-gradient">{isTr ? "Çalışmalar" : "Work"}</span>
        </h2>
        <p className=" mt-3 max-w-2xl text-ink-body">
          {isTr
            ? "26 yılı aşkın kariyerimde yer aldığım 200+ dijital projeden seçili örnekler: medya, otomotiv, fintech ve kamu. Her kart Behance'teki proje sayfasını açar."
            : "Selected work from 200+ digital projects across a career spanning more than 26 years, including media, automotive, fintech and the public sector. Each card opens the project on Behance."}
        </p>
      </div>

      <div className="mb-5 flex flex-wrap justify-start md:mb-8 gap-2" role="group" aria-label={isTr ? "Proje türü" : "Project type"}>
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => { setFilter(f.key); setAll(false); }}
            aria-pressed={filter === f.key}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === f.key
                ? "border-accent-500 bg-accent-500 text-primary-950"
                : "border-line text-ink-body hover:border-accent-500/50 hover:text-ink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5 ${short ? "max-sm:[&>*:nth-child(n+9):not(:last-child)]:hidden" : ""}`}>
        {items.map((p) => (
          <li key={p.id}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-md border border-line/60 bg-panel/40 transition-all duration-300 hover:border-accent-500/50"
            >
              <div className="relative aspect-[404/316] overflow-hidden bg-page">
                <Image
                  src={`/portfolio/${p.id}.webp`}
                  alt={p.title[locale]}
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                  className="object-cover img-zoom"
                />
              </div>
              <div className="flex items-start justify-between gap-2 p-3">
                <div className="min-w-0">
                  <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-ink sm:truncate"><span className="link-draw">{p.title[locale]}</span></h3>
                  <p className="mt-0.5 text-[11px] text-ink-muted">{portfolioKindLabel[p.kind][locale]}</p>
                </div>
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" />
              </div>
            </a>
          </li>
        ))}
        {/* Kapanış kutusu: son satırda kalan sütunları doldurur, her filtrede ve her genişlikte. */}
        <li className={`${closingSpan(items.length)} ${short ? "max-sm:!col-span-2" : ""}`}>
          <a
            href="https://www.behance.net/tonguc"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full min-h-[96px] sm:min-h-[140px] flex-col justify-between gap-6 rounded-md border border-line bg-band p-4 transition-colors duration-300 hover:border-accent-500/50 sm:p-6"
          >
            <ArrowUpRight className="h-7 w-7 self-end text-accent-ink sm:h-9 sm:w-9" strokeWidth={1.5} />
            <span className="font-display text-base font-semibold leading-snug text-ink sm:text-2xl lg:text-3xl">
              <span className="link-draw">{isTr ? "Behance profilime göz atın" : "Visit my Behance profile"}</span>
            </span>
          </a>
        </li>
      </ul>
      {short && <MoreButton label={isTr ? `${items.length} işin tümünü gösterin` : `Show all ${items.length} projects`} onClick={() => setAll(true)} />}
    </section>
  );
}
