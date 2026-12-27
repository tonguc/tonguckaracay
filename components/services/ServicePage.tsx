import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { preAuditPath } from "@/lib/offers";
import type { CSSProperties, ReactNode } from "react";
import BlogImage from "@/components/BlogImage";
import MobileFold from "@/components/MobileFold";
import ServiceVisual from "@/components/home/ServiceVisual";
import ServiceFigure, { BudgetFigure } from "@/components/services/ServiceFigure";
import { getPostBySlug } from "@/lib/blog-utils";
import { serviceArt, type ServiceId } from "@/lib/service-art";

/**
 * Altı hizmet sayfasının TR/EN ortak düzeni (2026-12: dergi düzeni, kullanıcı isteği).
 * Metinler sayfa dosyalarında, dil başına ayrı yazılır; görseller, görsel altı yazılar ve alıntı `lib/service-art.ts`'te.
 * Sıra: kapak → açılış yazısı → tablo → kapsam → siyah süreç → tam genişlik alıntı → turuncu ölçüm grafiği → ekler → ücret → kimlik → sorular → okuma → turuncu kapanış.
 */
export interface ServicePageContent {
  id: ServiceId;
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
  /** Ölçüm ile uygunluk arasına giren isteğe bağlı bölümler (en fazla 2: ilki görselli, ikincisi iki sütun) */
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

/** Dergi başlığı: sayfanın bütün bölüm başlıkları aynı ölçekte. */
const title = "font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink text-balance md:text-5xl lg:text-6xl";
const body = "text-[17px] leading-relaxed text-ink-body";

function Photo({ src, small, alt, w, h, className = "", eager = false, sizes = "100vw", style }: {
  src: string; small?: string; alt: string; w: number; h: number; className?: string; eager?: boolean; sizes?: string; style?: CSSProperties;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={small ? `${small}, ${src} ${w}w` : undefined}
      sizes={small ? sizes : undefined}
      alt={alt}
      width={w}
      height={h}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  );
}

/** Okuma listesi kartının görseli: yazının kendi kapağı; yazı olmayan bağlantılarda ilgili sayfanın görseli. */
const pageImages: Record<string, string> = {
  "/ai-egitimi": "/egitim/ofis.webp",
  "/en/ai-training": "/egitim/ofis.webp",
  "/hizmetler/seo-danismanligi": "/hizmet/seo-kapak-kucuk.webp",
};
const readingImage = (href: string, locale: "tr" | "en") =>
  pageImages[href] ?? getPostBySlug(href.split("/").pop() ?? "", locale)?.image;

export default function ServicePage({ content: c }: { content: ServicePageContent }) {
  const inLanguage = c.locale;
  const isTr = c.locale === "tr";
  const art = serviceArt[c.id];
  const img = `/hizmet/${c.id}`;
  const split = art.cover !== "over";
  const orange = art.cover === "orange";
  const contents = [
    { href: "#compare", label: c.compare.title },
    { href: "#process", label: c.process.title },
    { href: "#measure", label: c.measure.title },
    { href: "#cost", label: c.cost.title },
  ];

  return (
    <div className="pt-20">
      {/* Kapak: telefonda fotoğraf üstte; masaüstünde yazı fotoğrafın boş solunda ya da turuncu / siyah blokta */}
      <section className={`relative lg:grid lg:min-h-[min(calc(100svh-5rem),820px)] ${orange ? "bg-accent-500 text-primary-950" : "on-dark bg-page text-ink"} ${split ? "lg:grid-cols-[0.82fr_1.18fr]" : ""}`}>
        <div className={`relative ${split ? "lg:order-2" : "lg:absolute lg:inset-0"}`}>
          <Photo
            src={`${img}-kapak.webp`} small={`${img}-kapak-kucuk.webp 960w`} alt={art.coverAlt[c.locale]} w={2048} h={1152} eager
            style={{ objectPosition: art.coverFocus }}
            className="aspect-[5/4] w-full object-cover sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
          />
          {!split && <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(0_0_0/0.78),rgb(0_0_0/0.55)_38%,transparent_66%)] lg:block" />}
          {/* Masaüstünde sağda yüzen WhatsApp düğmesine yer bırakır */}
          <p className={`absolute bottom-0 right-0 bg-white px-3 py-2 text-[13px] text-primary-950 md:px-4 md:text-sm ${split ? "lg:left-0 lg:right-auto" : "lg:right-28"}`}>{art.coverNote[c.locale]}</p>
        </div>
        <div className={`container-custom relative flex w-full flex-col justify-between pb-10 pt-5 lg:pb-16 lg:pt-8 ${split ? "lg:mr-0 lg:max-w-[calc(min(100vw,80rem)*0.41)]" : ""}`}>
          <nav aria-label={isTr ? "Sayfa yolu" : "Breadcrumb"} className={`mb-5 flex items-center gap-2 text-sm ${orange ? "" : "text-ink-muted lg:text-ink-soft"}`}>
            <Link href={c.home.href} className={orange ? "underline-offset-4 hover:underline" : "link-draw"}>{c.home.label}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className={orange ? "font-medium" : "text-ink"}>{c.breadcrumb}</span>
          </nav>
          <div className={split ? "" : "lg:max-w-[46%]"}>
            <h1 className={`font-display text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.035em] text-balance [overflow-wrap:break-word] md:text-6xl ${split ? "lg:text-5xl xl:text-6xl" : "lg:text-5xl xl:text-7xl"}`}>{c.h1}</h1>
            <p className={`mt-5 max-w-xl text-lg leading-relaxed lg:mt-7 xl:text-xl xl:leading-relaxed ${orange ? "" : "text-ink-body lg:text-ink-soft"}`}>{c.lead}</p>
            <div className="mt-7 lg:mt-9">
              <Link href={preAuditPath(c.locale)} className={orange ? "inline-flex min-h-[56px] items-center justify-center rounded bg-primary-950 px-7 text-lg font-semibold text-white transition-colors hover:bg-primary-800" : "btn-primary min-h-[56px] text-lg"}>
                {c.cta}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            <p className={`mt-5 text-sm ${orange ? "" : "text-ink-muted lg:text-ink-soft"}`}>{c.proof}</p>
          </div>
        </div>
      </section>

      {/* Dergi içindekileri: dört büyük soru */}
      <nav aria-label={isTr ? "Bu sayfada" : "On this page"} className="on-dark hidden bg-page text-ink md:block">
        <ul className="container-custom grid grid-cols-4">
          {contents.map((x) => (
            <li key={x.href} className="border-l border-line first:border-0">
              <a href={x.href} className="group flex h-full items-start justify-between gap-4 px-5 py-6 text-[15px] font-medium leading-snug transition-colors hover:text-accent-500 lg:text-base">
                {x.label}
                <ArrowDown className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Açılış yazısı: sola taşan portre, iri ilk harf */}
      <section className="grid lg:grid-cols-[5fr_7fr]">
        <figure className="relative">
          <Photo src={`${img}-dikey.webp`} alt={art.portrait.alt[c.locale]} w={832} h={1040} className="aspect-[4/5] w-full object-cover sm:aspect-[4/3] sm:object-[50%_28%] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full lg:object-center" />
          <div aria-hidden="true" className="hidden lg:block lg:min-h-[720px]" />
          <figcaption className="absolute bottom-0 left-0 max-w-[85%] bg-white px-4 py-3 text-[15px] font-medium leading-snug text-primary-950 md:text-base">{art.portrait.note[c.locale]}</figcaption>
        </figure>
        <div className="flex flex-col justify-center px-4 py-12 sm:px-6 md:py-20 lg:px-16 xl:px-24">
          <h2 className={title}>{c.answer.title}</h2>
          <div className="drop-cap mt-6 max-w-2xl space-y-5 text-[17px] leading-relaxed text-ink-body md:mt-10 md:text-lg md:leading-relaxed [&>p:first-child]:text-ink">{c.answer.body}</div>
        </div>
      </section>

      <section id="compare" className="scroll-mt-20 bg-band py-10 md:py-28">
        <div className="container-custom">
          <MobileFold as="h2" title={c.compare.title} titleClass="font-display text-2xl font-semibold leading-tight tracking-tight text-ink text-balance md:max-w-4xl md:text-5xl md:leading-[1.08] md:tracking-[-0.03em] lg:text-6xl">
          <p className={`mt-4 max-w-2xl md:mt-6 md:text-lg ${body}`}>{c.compare.intro}</p>
          {/* Mobilde satır başlığı üstte, iki sütun yan yana; display değiştiği için tablo rolleri açıkça yazılı. */}
          <table role="table" className="mt-6 block w-full text-left text-[15px] md:mt-14 md:table md:table-fixed md:text-lg">
            <thead role="rowgroup" className="block md:table-header-group">
              <tr role="row" className="grid grid-cols-2 gap-x-6 border-b-2 border-ink text-ink md:table-row">
                {c.compare.head.map((h, i) => (
                  <th key={i} role="columnheader" scope="col" className={i === 0 ? "hidden md:table-cell md:w-[26%] md:pb-5 md:pr-6 md:align-bottom md:text-2xl md:font-semibold md:tracking-tight" : "py-3 font-semibold md:pb-5 md:pr-8 md:align-bottom md:text-2xl md:tracking-tight lg:text-3xl"}>
                    {h || <span className="sr-only">{isTr ? "Konu" : "Topic"}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className="block md:table-row-group">
              {c.compare.rows.map((r) => (
                <tr key={r[0]} role="row" className="grid grid-cols-2 gap-x-6 gap-y-1.5 border-b border-line py-3 align-top text-ink-body md:table-row">
                  <th role="rowheader" scope="row" className="col-span-2 font-semibold text-ink md:py-6 md:pr-6">{r[0]}</th>
                  <td role="cell" className="md:py-6 md:pr-8">{r[1]}</td>
                  <td role="cell" className="md:py-6 md:pr-8">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </MobileFold>
        </div>
      </section>

      {/* Kapsam: sağa taşan fotoğraf */}
      <section className="grid lg:grid-cols-[7fr_5fr]">
        <div className="px-4 py-12 sm:px-6 md:py-28 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16 xl:pr-20">
          <h2 className={title}>{c.scope.title}</h2>
          <p className={`mt-4 max-w-xl md:mt-6 md:text-lg ${body}`}>{c.scope.intro}</p>
          <div className="mt-7 border-b border-line md:mt-14 md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-12 md:border-0">
            {c.scope.items.map((s) => (
              <div key={s.title} className="border-t border-line py-4 md:border-t-2 md:border-ink md:py-0 md:pt-5">
                <MobileFold title={s.title} titleClass="text-lg font-semibold leading-snug text-ink md:text-[22px] md:tracking-tight">
                  <p className="mt-2 text-base leading-relaxed text-ink-body">{s.desc}</p>
                </MobileFold>
              </div>
            ))}
          </div>
        </div>
        <figure className="relative">
            <Photo src={`${img}-detay.webp`} alt={art.detail.alt[c.locale]} w={768} h={1024} style={{ objectPosition: art.detail.focus }} className="aspect-square w-full object-cover sm:aspect-[4/3] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full" />
            <figcaption className="absolute bottom-0 right-0 max-w-[85%] bg-white px-4 py-3 text-[15px] font-medium leading-snug text-primary-950 md:text-base">{art.detail.note[c.locale]}</figcaption>
        </figure>
      </section>

      {/* Süreç: siyah sayfa, basamak basamak inen dev rakamlar */}
      <section id="process" className="on-dark scroll-mt-20 bg-page py-12 text-ink md:py-28">
        <div className="container-custom">
          <h2 className={`max-w-4xl ${title}`}>{c.process.title}</h2>
          <p className={`mt-4 max-w-2xl md:mt-6 md:text-lg ${body}`}>{c.process.intro}</p>
          <ol className="mt-7 border-b border-line md:mt-14 md:grid md:gap-x-8 md:gap-y-12 md:border-0 md:grid-cols-2 lg:grid-cols-5 lg:gap-x-7">
            {c.process.steps.map((s, i) => (
              <li key={s.title} style={{ "--i": i } as CSSProperties} className="grid grid-cols-[48px_1fr] items-start gap-3 border-t border-line py-4 md:block md:border-0 md:py-0 lg:pt-[calc(var(--i)*2.25rem)]">
                <span aria-hidden="true" className="font-display text-4xl font-semibold leading-none tracking-[-0.05em] text-accent-500 md:text-[7rem] lg:text-[8.5rem]">{i + 1}</span>
                <div className="pt-1 md:mt-5 md:pt-0">
                  <MobileFold title={s.title} titleClass="text-lg font-semibold leading-snug text-ink md:text-xl">
                    <p className="mt-2 text-base leading-relaxed text-ink-body">{s.desc}</p>
                  </MobileFold>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tam genişlik alıntı: sayfanın kendi cümlesi */}
      <section className="on-dark relative overflow-hidden bg-page text-ink">
        <Photo
          src={`${img}-genis.webp`} small={`${img}-genis-kucuk.webp 1200w`} alt={art.quote.alt[c.locale]} w={2240} h={960}
          className={`quote-photo w-full object-cover ${c.id === "geo" ? "aspect-[21/9]" : "aspect-[5/4]"} md:aspect-[21/9]`}
          style={{ objectPosition: art.quote.focus }}
        />
        <div className={`px-4 pb-12 pt-7 sm:px-6 lg:absolute lg:inset-0 lg:flex lg:py-14 2xl:py-20 ${{ top: "lg:items-start", middle: "lg:items-center", bottom: "lg:items-end" }[art.quote.at]}`}>
          <div className="mx-auto w-full max-w-7xl lg:px-2">
            <p className="max-w-[15ch] font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] md:max-w-[18ch] md:text-5xl xl:text-6xl 2xl:text-7xl">{art.quote.text[c.locale]}</p>
            {art.quote.note && <p className="mt-4 text-base text-ink-body">{art.quote.note[c.locale]}</p>}
          </div>
        </div>
      </section>

      <section id="measure" className="scroll-mt-20 py-12 md:py-28">
        <div className="container-custom">
          <h2 className={`max-w-4xl ${title}`}>{c.measure.title}</h2>
          <p className={`mt-4 max-w-3xl md:mt-6 md:text-lg ${body}`}>{c.measure.intro}</p>
          <div className="mt-8 grid gap-9 md:mt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="-mx-4 sm:-mx-6 md:mx-0"><ServiceFigure id={c.id} isTr={isTr} /></div>
            <dl className="flex flex-col justify-between gap-5 md:gap-8">
              {c.measure.items.map((m) => (
                <div key={m.title} className="border-t border-line pt-4 md:border-t-2 md:border-ink md:pt-5">
                  <dt className="text-lg font-semibold text-ink md:text-2xl md:tracking-tight">{m.title}</dt>
                  <dd className="mt-1 text-base leading-relaxed text-ink-body md:mt-2 md:text-[17px]">{m.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className={`mt-8 max-w-3xl md:mt-14 md:text-lg ${body}`}>{c.measure.note}</p>
        </div>
      </section>

      {/* İlk ek: gerçek işler (UX), bütçe hesabı (reklam) ya da hizmetin sahnesi */}
      {c.extra?.[0] && (
        <section className="bg-band py-12 md:py-28">
          <div className="container-custom">
            {art.work ? (
              <>
                <h2 className={`max-w-4xl ${title}`}>{c.extra[0].title}</h2>
                <p className={`mt-4 max-w-2xl md:mt-6 md:text-lg ${body}`}>{c.extra[0].intro}</p>
                <div className="mt-8 grid gap-9 md:mt-14 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
                  {c.extra[0].items.map((it, i) => {
                    const src = art.work?.[c.locale][i];
                    return (
                      <article key={it.title} className="md:even:mt-20">
                        {src ? (
                          <Photo src={src} alt="" w={1200} h={900} className="aspect-[4/3] w-full object-cover object-top" />
                        ) : (
                          <div aria-hidden="true" className="flex aspect-[4/3] items-center justify-center bg-primary-950 font-display text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">{it.title}</div>
                        )}
                        <h3 className="mt-4 text-xl font-semibold text-ink md:mt-5 md:text-2xl md:tracking-tight">{it.title}</h3>
                        <p className="mt-2 text-base leading-relaxed text-ink-body md:text-[17px]">{it.desc}</p>
                      </article>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
                <div>
                  <h2 className={title}>{c.extra[0].title}</h2>
                  <p className={`mt-4 md:mt-6 md:text-lg ${body}`}>{c.extra[0].intro}</p>
                  <div className="mt-7 md:mt-12">{c.id === "ads" ? <BudgetFigure isTr={isTr} /> : <ServiceVisual id={c.id} isTr={isTr} />}</div>
                </div>
                <div className="flex flex-col border-b border-line lg:justify-between lg:border-0">
                  {c.extra[0].items.map((it) => (
                    <div key={it.title} className="border-t border-line py-4 md:border-t-2 md:border-ink md:pb-10 md:pt-5">
                      <MobileFold title={it.title} titleClass="text-lg font-semibold leading-snug text-ink md:text-2xl md:tracking-tight">
                        <p className="mt-2 text-base leading-relaxed text-ink-body md:text-[17px]">{it.desc}</p>
                      </MobileFold>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {c.extra?.slice(1).map((x) => (
        <section key={x.title} className="py-12 md:py-28">
          <div className="container-custom grid gap-2 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <div>
              <div className="lg:sticky lg:top-32">
                <h2 className="font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink text-balance md:text-5xl">{x.title}</h2>
                <p className={`mt-4 max-w-xl md:mt-6 md:text-lg ${body}`}>{x.intro}</p>
              </div>
            </div>
            <div className="mt-5 border-b border-line md:mt-10 lg:mt-0">
              {x.items.map((it) => (
                <div key={it.title} className="border-t border-line py-4 first:border-t-0 md:py-9 md:first:pt-0">
                  <MobileFold title={it.title} titleClass="text-lg font-semibold leading-snug text-ink md:text-3xl md:tracking-[-0.02em]">
                    <p className="mt-2 max-w-xl text-base leading-relaxed text-ink-body md:mt-3 md:text-[17px]">{it.desc}</p>
                  </MobileFold>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Uygunluk: karşılıklı iki sayfa */}
      <section className="bg-band">
        <div className="container-custom pb-7 pt-12 md:pb-14 md:pt-28">
          <h2 className={`max-w-4xl ${title}`}>{c.fit.title}</h2>
        </div>
        <div className="grid md:grid-cols-2">
          {[{ t: c.fit.yesTitle, l: c.fit.yes }, { t: c.fit.noTitle, l: c.fit.no }].map(({ t, l }, i) => (
            <div key={t} className={`px-4 py-5 sm:px-6 md:py-16 ${i === 0 ? "bg-accent-500 md:pr-12 xl:pl-[max(1.5rem,calc((100vw-80rem)/2+2rem))]" : "on-dark bg-page md:pl-12 xl:pr-[max(1.5rem,calc((100vw-80rem)/2+2rem))]"}`}>
              <MobileFold title={t} titleClass="text-xl font-semibold leading-snug text-ink md:text-3xl md:tracking-[-0.02em]">
                <ul className="mt-3 text-base leading-relaxed text-ink md:mt-8 md:text-lg">
                  {l.map((x) => <li key={x} className={`border-t py-3 md:py-5 ${i === 0 ? "border-primary-950/30" : "border-line"}`}>{x}</li>)}
                </ul>
              </MobileFold>
            </div>
          ))}
        </div>
      </section>

      <section id="cost" className="scroll-mt-20 py-12 md:py-28">
        <div className="container-custom grid gap-6 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 className="font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink text-balance md:text-5xl">{c.cost.title}</h2>
            <p className={`mt-4 max-w-xl md:mt-6 md:text-lg ${body}`}>{c.cost.intro}</p>
          </div>
          <div>
            <ul className="border-b border-line">
              {c.cost.factors.map((f) => <li key={f} className="border-t border-line py-3.5 text-lg font-medium leading-snug text-ink md:py-6 md:text-2xl md:tracking-tight">{f}</li>)}
            </ul>
            <p className={`mt-5 max-w-xl md:mt-8 md:text-lg ${body}`}>{c.cost.note}</p>
          </div>
        </div>
      </section>

      {/* Kimlik sayfası: gerçek fotoğraf */}
      <section className="grid bg-band lg:grid-cols-[5fr_7fr]">
        <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-auto lg:min-h-[720px]">
          <Image src="/tonguc-karacay-portre.jpg" alt="Tonguç Karaçay" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover object-[62%_60%] lg:object-[62%_40%]" />
        </div>
        <div className="flex flex-col justify-center px-4 py-12 sm:px-6 md:py-20 lg:px-16 xl:px-24">
          <h2 className={title}>{c.about.title}</h2>
          <div className="mt-6 max-w-xl space-y-5 text-[17px] leading-relaxed text-ink-body md:mt-10 md:text-lg md:leading-relaxed [&>p:first-child]:text-xl [&>p:first-child]:leading-snug [&>p:first-child]:text-ink md:[&>p:first-child]:text-2xl md:[&>p:first-child]:leading-snug">{c.about.body}</div>
        </div>
      </section>

      <section className="py-12 md:py-28">
        <div className="container-custom grid gap-6 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <h2 className="font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink text-balance md:text-5xl">{c.faqTitle}</h2>
          <div className="border-b border-line">
            {c.faqs.map((f) => (
              <details key={f.question} className="group border-t border-line py-3.5 md:py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-semibold text-ink md:text-xl md:tracking-tight">{f.question}</h3>
                  <span aria-hidden="true" className="text-2xl leading-none text-ink-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-body md:text-[17px]">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-12 md:pb-28">
        <div className="container-custom">
          <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-4xl">{c.reading.title}</h2>
          <ul className="swipe-row mt-5 md:mx-0 md:mt-9 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:p-0 md:[&>*]:w-auto md:[&>*]:max-w-none">
            {c.reading.links.map((l) => {
              const src = readingImage(l.href, c.locale);
              return (
                <li key={l.href} className="group relative">
                  {src && <div className="overflow-hidden"><BlogImage src={src} alt="" sizes="(max-width: 768px) 80vw, 400px" className="img-zoom aspect-[4/3] w-full object-cover" /></div>}
                  <Link href={l.href} className="mt-4 block text-lg font-semibold leading-snug text-ink after:absolute after:inset-0 md:text-xl"><span className="link-draw">{l.label}</span></Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="overflow-hidden bg-accent-500 pt-14 text-primary-950 md:pt-24">
        <div className="container-custom grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="max-w-2xl pb-14 md:pb-24">
            <h2 className="font-display text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-balance md:text-6xl lg:text-7xl">{c.final.title}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">{c.final.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={preAuditPath(c.locale)} className="inline-flex min-h-[56px] items-center gap-2 rounded bg-primary-950 px-7 font-semibold text-white transition-colors hover:bg-primary-800">
                {c.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="mailto:info@tonguckaracay.com" className="inline-flex min-h-[56px] items-center rounded border-[1.5px] border-primary-950 px-6 font-semibold transition-colors hover:bg-primary-950/10">{c.final.email}</a>
            </div>
            <p className="mt-9 text-sm">
              <time dateTime={c.reviewed.iso}>{c.reviewed.label}</time>. {isTr ? "Sahne fotoğrafları yapay zekayla üretildi." : "Scene photos were made with AI."}
            </p>
          </div>
          <div className="relative hidden aspect-[10/9] w-full self-end lg:block">
            <Image src="/tonguc-karacay-portre-2.webp" alt="" fill sizes="520px" className="object-cover object-top" />
          </div>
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
