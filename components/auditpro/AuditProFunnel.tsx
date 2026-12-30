/* eslint-disable @next/next/no-img-element -- plain <img> keeps the zoomable
   screenshots at their natural aspect ratio without layout wrappers. */
import "./auditpro.css";
import FunnelBehavior from "./FunnelBehavior";
import SiteLinks from "./SiteLinks";
import { publicSans } from "./font";
import {
  AUDITPRO_COPY,
  AUDITPRO_PRICING,
  AUDITPRO_PATHS,
  AUDITPRO_IMG as IMG,
  META_PIXEL_ID,
  type FunnelLocale,
} from "@/lib/products/auditpro";

/** The app's mark: one bar per check, up is passed, down is failed. */
function Logo({ href }: { href: string }) {
  return (
    <a className="logo" href={href}>
      <svg viewBox="0 -13 30 26" width="34" height="29" aria-hidden="true" focusable="false">
        {[-7, -12, -9, 8, -10, 12, -6].map((y, i) => (
          <rect key={i} x={i * 4.3} y={Math.min(0, y)} width="2.4" height={Math.abs(y)} rx="1.2" fill={y > 0 ? "#fff" : "#5C86FF"} />
        ))}
      </svg>
      AuditPro
    </a>
  );
}

const Speaker = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" /><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.2a8.2 8.2 0 0 1 0 11.6" />
  </svg>
);

export default function AuditProFunnel({ locale }: { locale: FunnelLocale }) {
  const c = AUDITPRO_COPY[locale];
  const p = AUDITPRO_PRICING[locale];
  const other: FunnelLocale = locale === "tr" ? "en" : "tr";
  const buyHref = p.checkoutUrl ?? "#offer";
  const priceLabel = p.taxNote ? `${p.price} ${p.taxNote}` : p.price;
  const tax = p.taxNote ? <small className="tax"> {p.taxNote}</small> : null;
  const buyProps = p.checkoutUrl ? { "data-buy": "", rel: "noopener" } : { "data-buy": "" };
  const most = c.cats.items[0][0];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AuditPro",
    softwareVersion: "1.5",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web Browser (Chrome, Edge)",
    description: c.meta.description,
    image: `https://tonguckaracay.com${IMG}/review.jpg`,
    offers: { "@type": "Offer", price: String(p.value), priceCurrency: p.currency, ...(p.checkoutUrl ? { url: p.checkoutUrl } : {}) },
    author: { "@type": "Person", name: "Tonguç Karaçay", url: "https://tonguckaracay.com" },
  };

  return (
    <div className={`ap ${publicSans.variable}`} lang={locale}>
      {/* Top bar: logo, language and buy only; the site menu is hidden on purpose */}
      <div className="topbar">
        <div className="wrap">
          <Logo href={AUDITPRO_PATHS[locale].page} />
          <div className="topbar-right">
            <SiteLinks locale={locale} place="bar" />
            <a className="lang" href={AUDITPRO_PATHS[other].page} data-lang={other} hrefLang={other} lang={other} aria-label={c.nav.lang}><span className="lang-full">{c.nav.lang}</span><span className="lang-short">{other.toUpperCase()}</span></a>
            <a className="btn btn-blue" href={buyHref} {...buyProps}>{c.nav.buy}</a>
          </div>
        </div>
      </div>

      {/* 1. Hook: same headline, blue and sticker as the Etsy cover */}
      <header className="hero">
        <div className="wrap">
          <h1><span>{c.hero.h1[0]}</span> <span>{c.hero.h1[1]}</span></h1>
          <div className="hero-grid">
            <div className="hero-text">
              <p className="lead">{c.hero.lead}</p>
              <div className="cta-stack" data-hero-cta>
                <a className="btn btn-white" href={buyHref} {...buyProps}>{c.hero.cta} {priceLabel}</a>
                <a className="btn btn-line" href="#report">{c.hero.ghost}</a>
              </div>
              <p className="note">{c.hero.note}</p>
            </div>
            <div className="hero-shot">
              <picture>
                <source media="(max-width: 600px)" srcSet={`${IMG}/review-m.jpg`} width={820} height={1027} />
                <img src={`${IMG}/review.jpg`} alt={c.hero.alt} width={1600} height={1000} fetchPriority="high" />
              </picture>
              <p className="sticker"><span>{c.hero.sticker[0]}</span> <span>{c.hero.sticker[1]}</span></p>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Product demo: the real v1.5 screens; plays muted when in view, tap for the narration */}
      <section id="demo" className="demo">
        <div className="wrap">
          <div className="head"><h2>{c.demo.h2}</h2><p className="lead">{c.demo.lead}</p></div>
          {/* Phones get the vertical (9:16) film with the app's phone layout; wider screens the desktop one.
              Only the visible one ever loads: the hidden video never intersects, and preload is none. */}
          <div className="demo-screen demo-wide">
            <video data-demo="wide" muted loop playsInline preload="none" poster={`${IMG}/demo-${locale}.jpg`} width={1600} height={1000} aria-label={c.demo.label}>
              <source src={`${IMG}/demo-${locale}.mp4`} type="video/mp4" />
            </video>
            <button type="button" className="demo-sound" data-demo-sound><Speaker /> {c.demo.sound}</button>
          </div>
          <div className="demo-screen demo-tall">
            <video data-demo="tall" muted loop playsInline preload="none" poster={`${IMG}/demo-${locale}-v.jpg`} width={1080} height={1920} aria-label={c.demo.label}>
              <source src={`${IMG}/demo-${locale}-v.mp4`} type="video/mp4" />
            </video>
            <button type="button" className="demo-sound" data-demo-sound><Speaker /> {c.demo.sound}</button>
          </div>
        </div>
      </section>

      {/* 3. The app's own four steps, in the app's order */}
      <section id="deliverables">
        <div className="wrap">
          <div className="head"><h2>{c.steps.h2}</h2><p className="lead">{c.steps.lead}</p></div>
          {/* Phones: a swipe row with dots (data-rail, FunnelBehavior); wider screens: stacked */}
          <ol className="steps" data-rail aria-label={c.steps.h2}>
            {c.steps.items.map((s) => (
              <li key={s.key}>
                <div className="step-text"><h3>{s.title}</h3><p>{s.text}</p><p className="more">{s.more}</p></div>
                <picture>
                  <source media="(max-width: 600px)" srcSet={`${IMG}/${s.key}-m.jpg`} width={820} height={1027} />
                  <img src={`${IMG}/${s.key}.jpg`} alt={s.alt} width={1600} height={1000} loading="lazy" data-zoom />
                </picture>
              </li>
            ))}
          </ol>
          <div className="dots" data-dots aria-hidden="true">{c.steps.items.map((x, i) => <i key={x.key} className={i === 0 ? "on" : undefined} />)}</div>
        </div>
      </section>

      {/* 4. White label */}
      <section className="brand">
        <div className="wrap brand-grid">
          <div>
            <h2>{c.brand.h2}</h2>
            <p className="lead">{c.brand.lead}</p>
            <ul>{c.brand.points.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="covers" role="img" aria-label={c.brand.alt}>
            {["green", "red", "blue"].map((k) => <img key={k} src={`${IMG}/cover-${k}.jpg`} alt="" width={800} height={1132} loading="lazy" />)}
          </div>
        </div>
      </section>

      {/* 5. The checks: bar length is the number of checks */}
      <section>
        <div className="wrap">
          <div className="head"><h2>{c.cats.h2}</h2><p className="lead">{c.cats.lead}</p></div>
          <ul className="cats">
            {c.cats.items.map(([n, t, d]) => (
              <li key={t}>
                <span className="n">{n}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
                <i aria-hidden="true"><b style={{ width: `${(n / most) * 100}%` }} /></i>
              </li>
            ))}
          </ul>
          <div className="score"><h3>{c.cats.scoreTitle}</h3><p>{c.cats.score}</p></div>
        </div>
      </section>

      {/* 6. Sample report (micro-commitment) */}
      <section id="report" className="soft">
        <div className="wrap">
          <div className="head"><h2>{c.report.h2}</h2><p className="lead">{c.report.lead}</p></div>
          <div className="pages">
            {c.report.pages.map(([img, alt, cap]) => (
              <figure key={img}>
                <img src={`${IMG}/${img}`} alt={alt} width={1100} height={1555} loading="lazy" data-zoom />
                <figcaption>{cap}</figcaption>
              </figure>
            ))}
          </div>
          <div className="dl">
            <a className="btn btn-outline" href={`${IMG}/samples/Sample_Full_Audit.pdf`} target="_blank" rel="noopener" data-lead>{c.report.dlFull}</a>
            <a className="btn btn-outline" href={`${IMG}/samples/Sample_Partial_Audit.pdf`} target="_blank" rel="noopener" data-lead>{c.report.dlPartial}</a>
          </div>
        </div>
      </section>

      {/* 7. What it does / doesn't do */}
      <section>
        <div className="wrap">
          <div className="head"><h2>{c.honest.h2}</h2><p className="lead">{c.honest.lead}</p></div>
          <div className="honest">
            <div className="yes"><h3>{c.honest.yesTitle}</h3><ul>{c.honest.yes.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div className="no"><h3>{c.honest.noTitle}</h3><ul>{c.honest.no.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </div>
        </div>
      </section>

      {/* 8. Offer */}
      <section id="offer" className="offer">
        <div className="wrap offer-grid" data-offer-card>
          <div>
            <h2>{c.offer.h2}</h2>
            <p className="lead">{c.offer.lead}</p>
            <p className="price">{p.oldPrice && <s>{p.oldPrice}</s>}{p.price}{tax}</p>
            <a className="btn btn-white" href={buyHref} {...buyProps}>{c.offer.cta}</a>
            <p className="note">{c.offer.priceNote}<br />{c.offer.secure}</p>
            {p.refundDays > 0 && <p className="note"><b>{c.offer.guarantee.replace("{days}", String(p.refundDays))}</b></p>}
          </div>
          <div className="files">
            <h3>{c.offer.head}</h3>
            <dl>{c.offer.stack.map(([item, what]) => <div key={item}><dt>{item}</dt><dd>{what}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq">
        <div className="wrap faq-grid">
          <h2>{c.faq.h2}</h2>
          <div className="faq">
            {c.faq.items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="final">
        <div className="wrap">
          <h2>{c.final.h2}</h2>
          <p className="lead">{c.final.lead.replace("{price}", priceLabel)}</p>
          <a className="btn btn-white" href={buyHref} {...buyProps}>{c.final.cta}</a>
        </div>
      </section>

      <footer className="ap-footer">
        <div className="wrap">
          <span>{c.footer}</span>
          <SiteLinks locale={locale} place="foot" />
        </div>
      </footer>

      <div className="mbar" data-mbar>
        <div><b>{p.price}{tax}</b>{c.mbar}</div>
        <a className="btn btn-blue" href={buyHref} {...buyProps}>{c.nav.buy}</a>
      </div>

      <div className="lb" data-lightbox role="dialog" aria-modal="true" aria-label={c.lightboxLabel}>
        <button type="button" aria-label={c.lightboxClose}>×</button>
        <img src={`${IMG}/review.jpg`} alt="" loading="lazy" />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

      <FunnelBehavior mode="funnel" value={p.value} currency={p.currency} checkoutUrl={p.checkoutUrl} pixelId={META_PIXEL_ID} />
    </div>
  );
}

export function AuditProThanks({ locale }: { locale: FunnelLocale }) {
  const c = AUDITPRO_COPY[locale];
  const p = AUDITPRO_PRICING[locale];
  const contact = locale === "tr" ? "/iletisim" : "/en/contact";
  return (
    <div className={`ap ${publicSans.variable}`} lang={locale}>
      <div className="topbar"><div className="wrap"><Logo href={AUDITPRO_PATHS[locale].page} /><div className="topbar-right"><SiteLinks locale={locale} place="bar" /></div></div></div>
      <header className="thanks-head">
        <div className="wrap"><h1>{c.thanks.h1}</h1><p className="lead">{c.thanks.lead}</p></div>
      </header>
      <div className="thanks">
        <ol>{c.thanks.steps.map(([t, d]) => <li key={t}><h2>{t}</h2><p>{d}</p></li>)}</ol>
        <p className="tip">{c.thanks.tip}</p>
        <p className="help">{c.thanks.help} <a href={contact}>{c.thanks.helpLink}</a></p>
      </div>
      <FunnelBehavior mode="thanks" value={p.value} currency={p.currency} checkoutUrl={null} pixelId={META_PIXEL_ID} />
    </div>
  );
}
