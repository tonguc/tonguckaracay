import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { preAuditPath } from "@/lib/offers";
import type { ReactNode } from "react";
import MobileFold from "@/components/MobileFold";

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
  "text-ink underline decoration-primary-500 underline-offset-4 transition-colors hover:decoration-current";

const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export default function ServicePage({ content: c }: { content: ServicePageContent }) {
  const inLanguage = c.locale;

  return (
    <div className="pt-20">
      <section className="pb-11 pt-8 md:py-24">
        <div className="container-custom">
          <nav aria-label={c.locale === "tr" ? "Sayfa yolu" : "Breadcrumb"} className="mb-4 flex items-center gap-2 text-sm md:mb-8 text-ink-muted">
            <Link href={c.home.href} className="link-draw">{c.home.label}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-ink">{c.breadcrumb}</span>
          </nav>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight tracking-tight text-ink md:text-6xl">{c.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-body md:mt-6 md:text-xl">{c.lead}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-8 md:gap-4">
            <Link href={preAuditPath(c.locale)} className="btn-primary text-lg">
              {c.cta}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a href="#process" className="btn-secondary text-lg">{c.processCta}</a>
          </div>
          <p className="mt-5 text-sm text-ink-muted md:mt-8">{c.proof}</p>
        </div>
      </section>

      <section className="bg-band py-12 md:py-28">
        <div className="container-custom">
          <h2 className="section-title">{c.answer.title}</h2>
          <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-ink-body">{c.answer.body}</div>

          <div className="mt-6 border-y border-line py-4 md:mt-14 md:border-0 md:py-0">
          <MobileFold title={c.compare.title} titleClass="text-lg font-semibold text-ink md:text-2xl">
          <p className="mt-3 max-w-3xl text-[17px] leading-relaxed text-ink-body">{c.compare.intro}</p>
          {/* Mobilde satır başlığı üstte, iki sütun yan yana; display değiştiği için tablo rolleri açıkça yazılı. */}
          <table role="table" className="mt-6 block w-full text-left text-[15px] md:table">
            <thead role="rowgroup" className="block md:table-header-group">
              <tr role="row" className="grid grid-cols-2 gap-x-6 border-b border-line text-ink md:table-row">
                {c.compare.head.map((h, i) => (
                  <th key={i} role="columnheader" scope="col" className={i === 0 ? "hidden md:table-cell md:py-3 md:pr-6" : "py-3 font-semibold md:pr-6"}>
                    {h || <span className="sr-only">{c.locale === "tr" ? "Konu" : "Topic"}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className="block md:table-row-group">
              {c.compare.rows.map((r) => (
                <tr key={r[0]} role="row" className="grid grid-cols-2 gap-x-6 gap-y-1.5 border-b border-line py-3 align-top text-ink-body md:table-row">
                  <th role="rowheader" scope="row" className="col-span-2 font-medium text-ink md:py-4 md:pr-6">{r[0]}</th>
                  <td role="cell" className="md:py-4 md:pr-6">{r[1]}</td>
                  <td role="cell" className="md:py-4 md:pr-6">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </MobileFold>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-28">
        <div className="container-custom">
          <h2 className="section-title">{c.scope.title}</h2>
          <p className="max-w-2xl text-[17px] leading-relaxed text-ink-body">{c.scope.intro}</p>
          <div className="mt-6 border-b border-line md:mt-10">
            {c.scope.items.map((s) => (
              <div key={s.title} className="grid gap-2 border-t border-line py-4 md:py-7 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
                <MobileFold title={s.title} titleClass="text-lg font-semibold text-ink md:text-xl">
                  <p className="text-base leading-relaxed text-ink-body">{s.desc}</p>
                </MobileFold>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-20 bg-surface-paper py-12 text-primary-950 md:py-28">
        <div className="container-custom grid gap-6 md:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="section-title !text-primary-950">{c.process.title}</h2>
            <p className="max-w-md text-[17px] leading-relaxed text-primary-700">{c.process.intro}</p>
          </div>
          <ol className="border-b border-primary-200">
            {c.process.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[20px_1fr] gap-3 border-t border-primary-200 py-4 md:grid-cols-[40px_1fr] md:gap-4 md:py-6">
                <span aria-hidden="true" className="pt-1 text-sm text-primary-600 md:pt-0.5">{i + 1}</span>
                <div>
                  <MobileFold title={s.title} titleClass="text-lg font-semibold">
                    <p className="mt-1.5 text-base leading-relaxed text-primary-700">{s.desc}</p>
                  </MobileFold>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 md:py-28">
        <div className="container-custom">
          <h2 className="section-title">{c.measure.title}</h2>
          <p className="max-w-3xl text-[17px] leading-relaxed text-ink-body">{c.measure.intro}</p>
          <dl className="mt-6 grid gap-x-12 gap-y-4 md:mt-10 md:grid-cols-2 md:gap-y-8">
            {c.measure.items.map((m) => (
              <div key={m.title} className="border-t border-line pt-4 md:pt-5">
                <dt className="text-lg font-semibold text-ink">{m.title}</dt>
                <dd className="mt-1 md:mt-1.5 text-base leading-relaxed text-ink-body">{m.desc}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl text-[17px] md:mt-10 leading-relaxed text-ink-body">{c.measure.note}</p>
        </div>
      </section>

      {c.extra?.map((x, i) => (
        <section key={x.title} className={`${i % 2 === 0 ? "bg-band " : ""}py-12 md:py-28`}>
          <div className="container-custom">
            <h2 className="section-title">{x.title}</h2>
            <p className="max-w-3xl text-[17px] leading-relaxed text-ink-body">{x.intro}</p>
            <div className="mt-6 border-b border-line md:mt-10">
              {x.items.map((it) => (
                <div key={it.title} className="grid gap-2 border-t border-line py-4 md:py-6 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
                  <MobileFold title={it.title} titleClass="text-lg font-semibold text-ink">
                    <p className="text-base leading-relaxed text-ink-body">{it.desc}</p>
                  </MobileFold>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-band py-12 md:py-28">
        <div className="container-custom">
          <h2 className="section-title">{c.fit.title}</h2>
          <div className="mt-5 border-b border-line md:mt-8 md:grid md:grid-cols-2 md:gap-12 md:border-0">
            {[{ t: c.fit.yesTitle, l: c.fit.yes }, { t: c.fit.noTitle, l: c.fit.no }].map(({ t, l }) => (
              <div key={t} className="border-t border-line py-4 md:border-0 md:py-0">
                <MobileFold title={t} titleClass="text-lg font-semibold text-ink md:text-xl">
                <ul className="mt-3 text-base leading-relaxed text-ink-body md:mt-4 md:border-b md:border-line">
                  {l.map((x) => <li key={x} className="border-t border-line py-2.5 md:py-4">{x}</li>)}
                </ul>
                </MobileFold>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-28">
        <div className="container-custom grid gap-9 md:gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">{c.cost.title}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-body">{c.cost.intro}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-body">
              {c.cost.factors.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-body">{c.cost.note}</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">{c.about.title}</h2>
            <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-ink-body">{c.about.body}</div>
          </div>
        </div>
      </section>

      <section className="bg-band py-12 md:py-28">
        <div className="container-custom grid gap-6 md:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="section-title">{c.faqTitle}</h2>
            <h3 className="mt-5 text-lg font-semibold md:mt-10 text-ink">{c.reading.title}</h3>
            <ul className="mt-2 space-y-2.5 text-base md:mt-3 md:space-y-3">
              {c.reading.links.map((l) => (
                <li key={l.href}><Link href={l.href} className={inlineLink}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="border-b border-line">
            {c.faqs.map((f) => (
              <details key={f.question} className="group border-t border-line py-3.5 md:py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-semibold text-ink md:text-lg">{f.question}</h3>
                  <span aria-hidden="true" className="text-2xl leading-none text-ink-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-base leading-relaxed text-ink-body">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-28">
        <div className="container-custom">
          <h2 className="section-title">{c.final.title}</h2>
          <p className="max-w-2xl text-[17px] leading-relaxed text-ink-body">{c.final.body}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-8 md:gap-4">
            <Link href={preAuditPath(c.locale)} className="btn-primary text-lg">
              {c.cta}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a href="mailto:info@tonguckaracay.com" className="btn-secondary text-lg">{c.final.email}</a>
          </div>
          <p className="mt-6 text-sm text-ink-muted md:mt-10"><time dateTime={c.reviewed.iso}>{c.reviewed.label}</time></p>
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
