import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import BlogImage from "@/components/BlogImage";
import PackageFinder, { type FinderRow } from "@/components/PackageFinder";
import TrainingCards, { type TrainingModule } from "@/components/TrainingCards";
import { inlineLink } from "@/components/services/ServicePage";

export const waLink = (message: string) => `https://wa.me/905323824838?text=${encodeURIComponent(message)}`;

export interface TrainingContent {
  locale: "tr" | "en";
  contact: string;
  home: { href: string; label: string; navLabel: string };
  crumb: string;
  h1: string;
  lead: string;
  primaryCta: string;
  whatsappCta: string;
  waGeneral: string;
  waPackage: (title: string) => string;
  facts: string[];
  heroAlt: string;
  trainerAlt: string;
  titles: { audience: string; packages: string; finder: string; steps: string; trainer: string; faq: string; reading: string };
  ids: { packages: string; finder: string; steps: string; faq: string };
  /** İlki ekip, ikincisi birey. */
  audiences: { id: string; title: string; lead: string; items: string[]; cta: string; href: string }[];
  packagesLead: string;
  packagesNote: string;
  modules: Record<string, TrainingModule[]>;
  finderLead: string;
  finder: FinderRow[];
  steps: { title: string; photo: string; desc: string }[];
  trainer: ReactNode;
  reading: { href: string; label: string }[];
  /** Görünen soru listesi ve FAQPage şeması aynı diziden beslenir. */
  faqs: { question: string; answer: string }[];
  definition: ReactNode;
  details: ReactNode;
  closing: { title: string; text: string; cta: string; wa: string };
  updated: string;
  schemas: { "@type": string }[];
}

const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export const body = "text-base leading-relaxed text-ink-body";

export function Fold({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group border-t border-line py-5">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
        <h3 className="text-lg font-semibold text-ink">{title}</h3>
        <span aria-hidden="true" className="text-2xl leading-none text-ink-muted transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="pb-3 pt-4">{children}</div>
    </details>
  );
}

export function Rows({ items }: { items: { title: string; desc: ReactNode }[] }) {
  return (
    <div className="mt-6 border-b border-line">
      {items.map((it) => (
        <div key={it.title} className="grid gap-2 border-t border-line py-4 md:grid-cols-[0.85fr_1.15fr] md:gap-8">
          <h4 className="text-base font-semibold text-ink">{it.title}</h4>
          <p className="text-base leading-relaxed text-ink-body">{it.desc}</p>
        </div>
      ))}
    </div>
  );
}

/** /ai-egitimi ve /en/ai-training ortak düzeni; metinler sayfalarda. */
export default function TrainingPage({ c }: { c: TrainingContent }) {
  return (
    <div className="pt-20">
      <section className="py-12 md:py-16">
        <div className="container-custom">
          <nav aria-label={c.home.navLabel} className="mb-6 flex items-center gap-2 text-sm text-ink-muted">
            <Link href={c.home.href} className="link-draw">{c.home.label}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-ink">{c.crumb}</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-ink md:text-5xl xl:text-6xl">
                {c.h1}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-body">
                {c.lead}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={c.contact} className="btn-primary whitespace-nowrap">
                  {c.primaryCta}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <a href={waLink(c.waGeneral)} target="_blank" rel="noopener noreferrer" className="btn-secondary whitespace-nowrap">
                  {c.whatsappCta}
                </a>
              </div>
              <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-2.5 border-t border-line pt-5 text-[15px] font-medium text-ink">
                {c.facts.map((x) => (
                  <li key={x} className="flex items-center gap-2"><Check aria-hidden="true" className="h-4 w-4 text-accent-ink" />{x}</li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-panel">
              <Image src="/tonguc-karacay-egitim.webp" alt={c.heroAlt} fill priority sizes="(max-width: 1024px) 92vw, 520px" className="object-cover object-[50%_30%]" />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="container-custom">
          <h2 className="section-title">{c.titles.audience}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {c.audiences.map((a, i) => {
              const team = i === 0;
              return (
                <div key={a.id} id={a.id} className={`flex scroll-mt-28 flex-col items-start rounded-lg p-7 text-primary-950 md:p-10 ${team ? "bg-[#ffdfc2]" : "bg-surface-paper"}`}>
                  <h3 className="text-3xl font-semibold tracking-tight">{a.title}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-primary-800">{a.lead}</p>
                  <ul className="mb-8 mt-6 space-y-3 text-base leading-snug">
                    {a.items.map((x) => (
                      <li key={x} className="flex gap-3"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />{x}</li>
                    ))}
                  </ul>
                  <a href={a.href} {...(team ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="mt-auto inline-flex min-h-[48px] items-center rounded bg-primary-950 px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-primary-800">{a.cta}</a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id={c.ids.packages} className="scroll-mt-20 bg-surface-paper py-14 text-primary-950 md:py-20">
        <div className="container-custom">
          <h2 className="section-title !text-primary-950">{c.titles.packages}</h2>
          <p className="max-w-2xl text-[17px] leading-relaxed text-primary-700">
            {c.packagesLead}
          </p>
          <TrainingCards locale={c.locale} modules={c.modules} whatsapp={(title) => waLink(c.waPackage(title))} />
          <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-primary-700">
            {c.packagesNote}
          </p>
        </div>
      </section>

      <section id={c.ids.finder} className="scroll-mt-20 py-16 md:py-24">
        <div className="container-custom">
          <h2 className="section-title">{c.titles.finder}</h2>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-body">{c.finderLead}</p>
          <PackageFinder rows={c.finder} locale={c.locale} />
        </div>
      </section>

      <section id={c.ids.steps} className="scroll-mt-20 bg-band py-16 md:py-24">
        <div className="container-custom">
          <h2 className="section-title">{c.titles.steps}</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="relative flex items-center gap-5 sm:block">
                {i < c.steps.length - 1 && <span aria-hidden="true" className="absolute left-40 right-0 top-20 hidden border-t-2 border-dashed border-primary-300 lg:block" />}
                <div aria-hidden="true" className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-accent-500 sm:h-40 sm:w-40">
                  {s.photo
                    ? <BlogImage src={`https://images.unsplash.com/photo-${s.photo}?w=800&auto=format&fit=crop&q=80`} alt="" sizes="160px" className="h-full w-full object-cover" />
                    : <Image src="/tonguc-karacay-portre-2.webp" alt="" fill sizes="260px" className="origin-[55%_8%] scale-[1.35] object-cover object-top" />}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-ink sm:mt-5">{s.title}</h3>
                  <p className={`mt-1.5 ${body}`}>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-custom grid items-center gap-10 md:grid-cols-[0.6fr_1.4fr] lg:gap-16">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-panel">
            <Image src="/tonguc-karacay.jpg" alt={c.trainerAlt} fill sizes="(max-width: 768px) 92vw, 380px" className="object-cover" />
          </div>
          <div>
            <h2 className="section-title">{c.titles.trainer}</h2>
            <div className="max-w-2xl space-y-4 text-[17px] leading-relaxed text-ink-body">
              {c.trainer}
            </div>
          </div>
        </div>
      </section>

      <section id={c.ids.faq} className="scroll-mt-20 bg-band py-16 md:py-24">
        <div className="container-custom grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <h2 className="section-title">{c.titles.faq}</h2>
            <h3 className="mt-8 text-lg font-semibold text-ink">{c.titles.reading}</h3>
            <ul className="mt-3 space-y-3 text-base">
              {c.reading.map((l) => <li key={l.href}><Link href={l.href} className={inlineLink}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div className="min-w-0 border-b border-line">
            {c.definition}
            {c.faqs.map((f) => (
              <Fold key={f.question} title={f.question}>
                <p className={body}>{f.answer}</p>
              </Fold>
            ))}
            {c.details}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-accent-500 pt-16 text-primary-950 md:pt-24">
        <div className="container-custom grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="lg:pb-24">
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-6xl">{c.closing.title}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-900">
              {c.closing.text}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={c.contact} className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded bg-primary-950 px-7 font-semibold text-primary-100 transition-colors hover:bg-primary-800">
                {c.closing.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={waLink(c.closing.wa)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center justify-center rounded border-[1.5px] border-primary-950 px-6 font-semibold transition-colors hover:bg-primary-950/10">
                {c.whatsappCta}
              </a>
            </div>
            <p className="mt-10 text-sm text-primary-900"><time dateTime="2026-12-26">{c.updated}</time></p>
          </div>
          <div className="relative mx-auto aspect-[10/9] w-full max-w-[420px] self-end lg:max-w-none">
            <Image src="/tonguc-karacay-portre-2.webp" alt="" fill sizes="(max-width: 1024px) 90vw, 520px" className="object-cover object-top" />
          </div>
        </div>
      </section>

      {c.schemas.map((s) => (
        <script key={s["@type"]} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(s)} />
      ))}
    </div>
  );
}
