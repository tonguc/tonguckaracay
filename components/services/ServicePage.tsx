import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { preAuditPath } from "@/lib/offers";
import type { ReactNode } from "react";

/** Hizmet sayfalarının (SEO, GEO) TR/EN ortak düzeni. Metinler sayfa dosyalarında, dil başına ayrı yazılır. */
export interface ServicePageContent {
  locale: "tr" | "en";
  url: string;
  home: { label: string; href: string; url: string };
  breadcrumb: string;
  h1: string;
  lead: ReactNode;
  cta: string;
  processCta: string;
  proof: string;
  answer: { title: string; body: ReactNode };
  compare: { title: string; intro: ReactNode; head: [string, string, string]; rows: [string, string, string][] };
  scope: { title: string; intro: string; items: { title: string; desc: ReactNode }[] };
  process: { title: string; intro: string; steps: { title: string; desc: ReactNode }[] };
  measure: { title: string; intro: ReactNode; items: { title: string; desc: string }[]; note: ReactNode };
  /** Ölçüm ile uygunluk arasına giren isteğe bağlı bölümler (en fazla 2: koyu gri, siyah) */
  extra?: { title: string; intro: ReactNode; items: { title: string; desc: ReactNode }[] }[];
  fit: { title: string; yesTitle: string; yes: string[]; noTitle: string; no: string[] };
  cost: { title: string; intro: string; factors: string[]; note: string };
  about: { title: string; body: ReactNode };
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  reading: { title: string; links: { href: string; label: string }[] };
  final: { title: string; body: string; email: string };
  reviewed: { label: string; iso: string };
  service: { name: string; description: string; areaServed: string; type: string };
}

export const inlineLink =
  "text-white underline decoration-primary-500 underline-offset-4 transition-colors hover:decoration-current";

const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export default function ServicePage({ content: c }: { content: ServicePageContent }) {
  const inLanguage = c.locale;

  return (
    <div className="pt-20">
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <nav aria-label={c.locale === "tr" ? "Sayfa yolu" : "Breadcrumb"} className="mb-8 flex items-center gap-2 text-sm text-primary-400">
            <Link href={c.home.href} className="link-draw">{c.home.label}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{c.breadcrumb}</span>
          </nav>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">{c.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-300 md:text-xl">{c.lead}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href={preAuditPath(c.locale)} className="btn-primary text-lg">
              {c.cta}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a href="#process" className="btn-secondary text-lg">{c.processCta}</a>
          </div>
          <p className="mt-8 text-sm text-primary-400">{c.proof}</p>
        </div>
      </section>

      <section className="bg-surface-dark py-20 md:py-28">
        <div className="container-custom">
          <h2 className="section-title">{c.answer.title}</h2>
          <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-primary-300">{c.answer.body}</div>

          <h3 className="mt-14 text-2xl font-semibold text-white">{c.compare.title}</h3>
          <p className="mt-3 max-w-3xl text-[17px] leading-relaxed text-primary-300">{c.compare.intro}</p>
          {/* Mobilde satır başlığı üstte, iki sütun yan yana; display değiştiği için tablo rolleri açıkça yazılı. */}
          <table role="table" className="mt-6 block w-full text-left text-[15px] md:table">
            <thead role="rowgroup" className="block md:table-header-group">
              <tr role="row" className="grid grid-cols-2 gap-x-6 border-b border-surface-border text-white md:table-row">
                {c.compare.head.map((h, i) => (
                  <th key={i} role="columnheader" scope="col" className={i === 0 ? "hidden md:table-cell md:py-3 md:pr-6" : "py-3 font-semibold md:pr-6"}>
                    {h || <span className="sr-only">{c.locale === "tr" ? "Konu" : "Topic"}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className="block md:table-row-group">
              {c.compare.rows.map((r) => (
                <tr key={r[0]} role="row" className="grid grid-cols-2 gap-x-6 gap-y-1.5 border-b border-surface-border py-4 align-top text-primary-300 md:table-row">
                  <th role="rowheader" scope="row" className="col-span-2 font-medium text-white md:py-4 md:pr-6">{r[0]}</th>
                  <td role="cell" className="md:py-4 md:pr-6">{r[1]}</td>
                  <td role="cell" className="md:py-4 md:pr-6">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-custom">
          <h2 className="section-title">{c.scope.title}</h2>
          <p className="max-w-2xl text-[17px] leading-relaxed text-primary-300">{c.scope.intro}</p>
          <div className="mt-10 border-b border-surface-border">
            {c.scope.items.map((s) => (
              <div key={s.title} className="grid gap-2 border-t border-surface-border py-7 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
                <h3 className="text-xl font-semibold text-white">{s.title}</h3>
                <p className="text-base leading-relaxed text-primary-300">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-20 bg-surface-paper py-20 text-primary-950 md:py-28">
        <div className="container-custom grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="section-title !text-primary-950">{c.process.title}</h2>
            <p className="max-w-md text-[17px] leading-relaxed text-primary-700">{c.process.intro}</p>
          </div>
          <ol className="border-b border-primary-200">
            {c.process.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[40px_1fr] gap-4 border-t border-primary-200 py-6">
                <span aria-hidden="true" className="pt-0.5 text-sm text-primary-600">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-base leading-relaxed text-primary-700">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-custom">
          <h2 className="section-title">{c.measure.title}</h2>
          <p className="max-w-3xl text-[17px] leading-relaxed text-primary-300">{c.measure.intro}</p>
          <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {c.measure.items.map((m) => (
              <div key={m.title} className="border-t border-surface-border pt-5">
                <dt className="text-lg font-semibold text-white">{m.title}</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-primary-300">{m.desc}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-3xl text-[17px] leading-relaxed text-primary-300">{c.measure.note}</p>
        </div>
      </section>

      {c.extra?.map((x, i) => (
        <section key={x.title} className={`${i % 2 === 0 ? "bg-surface-dark " : ""}py-20 md:py-28`}>
          <div className="container-custom">
            <h2 className="section-title">{x.title}</h2>
            <p className="max-w-3xl text-[17px] leading-relaxed text-primary-300">{x.intro}</p>
            <div className="mt-10 border-b border-surface-border">
              {x.items.map((it) => (
                <div key={it.title} className="grid gap-2 border-t border-surface-border py-6 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
                  <h3 className="text-lg font-semibold text-white">{it.title}</h3>
                  <p className="text-base leading-relaxed text-primary-300">{it.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-surface-dark py-20 md:py-28">
        <div className="container-custom">
          <h2 className="section-title">{c.fit.title}</h2>
          <div className="mt-8 grid gap-12 md:grid-cols-2">
            {[{ t: c.fit.yesTitle, l: c.fit.yes }, { t: c.fit.noTitle, l: c.fit.no }].map(({ t, l }) => (
              <div key={t}>
                <h3 className="text-xl font-semibold text-white">{t}</h3>
                <ul className="mt-4 border-b border-surface-border text-base leading-relaxed text-primary-300">
                  {l.map((x) => <li key={x} className="border-t border-surface-border py-4">{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-custom grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white">{c.cost.title}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-primary-300">{c.cost.intro}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-primary-300">
              {c.cost.factors.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <p className="mt-4 text-[17px] leading-relaxed text-primary-300">{c.cost.note}</p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white">{c.about.title}</h2>
            <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-primary-300">{c.about.body}</div>
          </div>
        </div>
      </section>

      <section className="bg-surface-dark py-20 md:py-28">
        <div className="container-custom grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="section-title">{c.faqTitle}</h2>
            <h3 className="mt-10 text-lg font-semibold text-white">{c.reading.title}</h3>
            <ul className="mt-3 space-y-3 text-base">
              {c.reading.links.map((l) => (
                <li key={l.href}><Link href={l.href} className={inlineLink}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="border-b border-surface-border">
            {c.faqs.map((f) => (
              <details key={f.question} className="group border-t border-surface-border py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg font-semibold text-white">{f.question}</h3>
                  <span aria-hidden="true" className="text-2xl leading-none text-primary-400 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-base leading-relaxed text-primary-300">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-custom">
          <h2 className="section-title">{c.final.title}</h2>
          <p className="max-w-2xl text-[17px] leading-relaxed text-primary-300">{c.final.body}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href={preAuditPath(c.locale)} className="btn-primary text-lg">
              {c.cta}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a href="mailto:info@tonguckaracay.com" className="btn-secondary text-lg">{c.final.email}</a>
          </div>
          <p className="mt-10 text-sm text-primary-400"><time dateTime={c.reviewed.iso}>{c.reviewed.label}</time></p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage,
          mainEntity: c.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        })}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "Service",
          url: c.url,
          name: c.service.name,
          description: c.service.description,
          provider: { "@type": "Person", name: "Tonguç Karaçay", url: "https://tonguckaracay.com" },
          areaServed: c.service.areaServed,
          serviceType: c.service.type,
        })}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: c.home.label, item: c.home.url },
            { "@type": "ListItem", position: 2, name: c.breadcrumb, item: c.url },
          ],
        })}
      />
    </div>
  );
}
