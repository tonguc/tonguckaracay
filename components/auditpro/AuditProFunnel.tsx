/* eslint-disable @next/next/no-img-element -- plain <img> keeps the zoomable
   screenshots at their natural aspect ratio without layout wrappers. */
import "./auditpro.css";
import FunnelBehavior from "./FunnelBehavior";
import {
  AUDITPRO_COPY,
  AUDITPRO_PRICING,
  AUDITPRO_PATHS,
  AUDITPRO_IMG as IMG,
  META_PIXEL_ID,
  type FunnelLocale,
} from "@/lib/products/auditpro";

export default function AuditProFunnel({ locale }: { locale: FunnelLocale }) {
  const c = AUDITPRO_COPY[locale];
  const p = AUDITPRO_PRICING[locale];
  const other: FunnelLocale = locale === "tr" ? "en" : "tr";
  const buyHref = p.checkoutUrl ?? "#offer";
  const priceLabel = p.taxNote ? `${p.price} ${p.taxNote}` : p.price;
  const tax = p.taxNote ? <small className="tax"> {p.taxNote}</small> : null;
  const buyProps = p.checkoutUrl ? { "data-buy": "", rel: "noopener" } : { "data-buy": "" };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AuditPro",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web Browser (Chrome, Edge)",
    description: c.meta.description,
    image: `https://tonguckaracay.com${IMG}/dashboard.jpg`,
    offers: { "@type": "Offer", price: String(p.value), priceCurrency: p.currency, ...(p.checkoutUrl ? { url: p.checkoutUrl } : {}) },
    author: { "@type": "Person", name: "Tonguç Karaçay", url: "https://tonguckaracay.com" },
  };

  return (
    <div className="ap">
      {/* Top bar — logo, language and buy only; the site menu is hidden on purpose */}
      <div className="topbar">
        <div className="wrap">
          <a className="logo" href={AUDITPRO_PATHS[locale].page}>Audit<span>Pro</span></a>
          <div className="topbar-right">
            <a className="lang" href={AUDITPRO_PATHS[other].page} data-lang={other} hrefLang={other}>{c.nav.lang}</a>
            <a className="btn btn-primary" href={buyHref} {...buyProps}>{c.nav.buy}</a>
          </div>
        </div>
      </div>

      {/* 1. Hook */}
      <header className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="badge"><i /> {c.hero.badge}</div>
            <h1>{c.hero.h1a}<span className="hl">{c.hero.h1hl}</span>{c.hero.h1b}</h1>
            <p className="lead">{c.hero.lead}</p>
            <ul className="checks">{c.hero.checks.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="cta-stack" data-hero-cta>
              <a className="btn btn-primary" href={buyHref} {...buyProps}>{c.hero.cta} {priceLabel}</a>
              <a className="btn btn-ghost" href="#report">{c.hero.ghost}</a>
            </div>
            <p className="note"><b>{c.hero.noteStrong}</b>{c.hero.note}</p>
          </div>
          <div className="visual reveal">
            <div className="screen">
              <div className="screen-bar"><i /><i /><i /></div>
              <img src={`${IMG}/dash-scores.jpg`} alt={c.hero.alt} width={1600} height={845} fetchPriority="high" />
            </div>
            <div className="paper"><img src={`${IMG}/pdf-full-0.jpg`} alt={c.hero.paperAlt} width={910} height={1287} /></div>
            <div className="chip"><b>✓</b> {c.hero.chip}</div>
          </div>
        </div>
      </header>

      <div className="strip">
        <div className="wrap">
          {c.strip.map(([icon, label]) => <div key={label}><span aria-hidden="true">{icon}</span> {label}</div>)}
        </div>
      </div>

      {/* 1b. Product demo — narrated screen recording of the real tool; plays muted when in view, tap for sound */}
      <section id="demo" className="demo">
        <div className="wrap center">
          <span className="eyebrow">{c.demo.eyebrow}</span>
          <h2>{c.demo.h2}</h2>
          <p className="lead">{c.demo.lead}</p>
          {/* Phones get a vertical (9:16) recording of the mobile layout; wider screens the desktop one.
              Only the visible one ever loads: the hidden video never intersects, and preload is none. */}
          <div className="screen demo-screen demo-wide">
            <div className="screen-bar"><i /><i /><i /></div>
            <video data-demo="wide" muted loop playsInline preload="none" poster={`${IMG}/demo-${locale}.jpg`} width={1280} height={800} aria-label={c.demo.label}>
              <source src={`${IMG}/demo-${locale}.mp4`} type="video/mp4" />
            </video>
            <button type="button" className="demo-sound" data-demo-sound><span aria-hidden="true">🔊</span> {c.demo.sound}</button>
          </div>
          <div className="demo-screen demo-tall">
            <video data-demo="tall" muted loop playsInline preload="none" poster={`${IMG}/demo-${locale}-v.jpg`} width={720} height={1280} aria-label={c.demo.label}>
              <source src={`${IMG}/demo-${locale}-v.mp4`} type="video/mp4" />
            </video>
            <button type="button" className="demo-sound" data-demo-sound><span aria-hidden="true">🔊</span> {c.demo.sound}</button>
          </div>
        </div>
      </section>

      {/* 2. What the client receives */}
      <section id="deliverables">
        <div className="wrap center">
          <span className="eyebrow">{c.deliver.eyebrow}</span>
          <h2 id="deliverables-title">{c.deliver.h2}</h2>
          <p className="lead">{c.deliver.lead}</p>
          <div className="rail left" data-rail role="region" aria-labelledby="deliverables-title">
            {c.deliver.slides.map((s) => (
              <article className="slide" key={s.num}>
                <div className={`pic${s.doc ? " doc" : ""}`}>
                  <img src={`${IMG}/${s.img}`} alt={s.alt} width={s.w} height={s.h} loading="lazy" data-zoom />
                </div>
                <div className="txt"><div className="num">{s.num}</div><h3>{s.title}</h3><p>{s.text}</p></div>
              </article>
            ))}
          </div>
          <div className="dots" data-dots>{c.deliver.slides.map((s, i) => <i key={s.num} className={i === 0 ? "on" : ""} />)}</div>
          <p className="swipe">{c.deliver.swipe}</p>
        </div>
      </section>

      {/* 3. Before / after */}
      <section className="soft">
        <div className="wrap center">
          <span className="eyebrow">{c.ps.eyebrow}</span>
          <h2>{c.ps.h2}</h2>
          <div className="ps left">
            <div className="card before reveal"><h3>{c.ps.beforeTitle}</h3><ul>{c.ps.before.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div className="card after reveal"><h3>{c.ps.afterTitle}</h3><ul>{c.ps.after.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </div>
        </div>
      </section>

      {/* 4. How it works */}
      <section>
        <div className="wrap center">
          <span className="eyebrow">{c.steps.eyebrow}</span>
          <h2>{c.steps.h2}</h2>
          <div className="steps left">
            {c.steps.items.map(([t, d]) => <div className="step reveal" key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      {/* 5. Feature detail */}
      <section className="soft">
        <div className="wrap">
          {c.features.map((f, i) => (
            <div className={`feature reveal${i % 2 ? " flip" : ""}`} key={f.tag}>
              <div className="ftext">
                <span className="tag">{f.tag}</span>
                <h2>{f.h2}</h2>
                <p className="lead">{f.lead}</p>
                <ul>{f.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <img className="shot" src={`${IMG}/${f.img}`} alt={f.alt} width={1600} height={1000} loading="lazy" data-zoom />
            </div>
          ))}
        </div>
      </section>

      {/* 6. Categories */}
      <section>
        <div className="wrap center">
          <span className="eyebrow">{c.cats.eyebrow}</span>
          <h2>{c.cats.h2}</h2>
          <p className="lead">{c.cats.lead}</p>
          <div className="cats left">
            {c.cats.items.map(([n, t, d, color]) => (
              <div className="cat reveal" key={t} style={{ ["--c" as string]: color }}>
                <div className="n">{n}</div><h3>{t}</h3><p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Sample report (micro-commitment) */}
      <section id="report" className="soft">
        <div className="wrap center">
          <span className="eyebrow">{c.report.eyebrow}</span>
          <h2>{c.report.h2}</h2>
          <p className="lead">{c.report.lead}</p>
          <div className="pages left">
            {c.report.pages.map(([img, alt, cap]) => (
              <figure className="page reveal" key={img}>
                <img src={`${IMG}/${img}`} alt={alt} width={910} height={1287} loading="lazy" data-zoom />
                <figcaption>{cap}</figcaption>
              </figure>
            ))}
          </div>
          <div className="dl">
            <a className="btn btn-ghost" href={`${IMG}/samples/Sample_Full_Audit.pdf`} target="_blank" rel="noopener" data-lead>{c.report.dlFull}</a>
            <a className="btn btn-ghost" href={`${IMG}/samples/Sample_Partial_Audit.pdf`} target="_blank" rel="noopener" data-lead>{c.report.dlPartial}</a>
          </div>
        </div>
      </section>

      {/* 8. Offer */}
      <section id="offer" className="offer">
        <div className="wrap center">
          <span className="eyebrow">{c.offer.eyebrow}</span>
          <h2>{c.offer.h2}</h2>
          <p className="lead">{c.offer.lead}</p>
          <div className="offer-card reveal" data-offer-card>
            <div className="offer-head">{c.offer.head}</div>
            <div className="offer-body">
              <ul className="stack">
                {c.offer.stack.map(([item, meta]) => <li key={item}><span>{item}</span><em>{meta}</em></li>)}
              </ul>
              <div className="price-row">
                {p.oldPrice && <span className="old">{p.oldPrice}</span>}
                <span className="price">{p.price}{tax}</span>
                <p>{c.offer.priceNote}</p>
              </div>
              <a className="btn btn-primary btn-block" href={buyHref} {...buyProps}>{c.offer.cta}</a>
              <div className="secure">{c.offer.secure.map((s) => <span key={s}>{s}</span>)}</div>
              {p.refundDays > 0 && <p className="guarantee">{c.offer.guarantee.replace("{days}", String(p.refundDays))}</p>}
            </div>
          </div>
        </div>
      </section>

      {/* 9. What it is / isn't */}
      <section>
        <div className="wrap center">
          <span className="eyebrow">{c.honest.eyebrow}</span>
          <h2>{c.honest.h2}</h2>
          <p className="lead">{c.honest.lead}</p>
          <div className="honest left">
            <div className="card yes"><h3>{c.honest.yesTitle}</h3><ul>{c.honest.yes.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div className="card no"><h3>{c.honest.noTitle}</h3><ul>{c.honest.no.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section id="faq" className="soft">
        <div className="wrap center">
          <span className="eyebrow">{c.faq.eyebrow}</span>
          <h2>{c.faq.h2}</h2>
          <div className="faq">
            {c.faq.items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      {/* 11. Final CTA */}
      <section className="final">
        <div className="wrap">
          <h2>{c.final.h2}</h2>
          <p className="lead">{c.final.lead.replace("{price}", priceLabel)}</p>
          <a className="btn btn-primary" href={buyHref} {...buyProps}>{c.final.cta}</a>
        </div>
      </section>

      <footer className="ap-footer">
        <div className="wrap">
          <span>© AuditPro · {c.footer}</span>
          <a href={locale === "tr" ? "/" : "/en"}>tonguckaracay.com</a>
        </div>
      </footer>

      <div className="mbar" data-mbar>
        <div><b>{p.price}{tax}</b>{c.mbar}</div>
        <a className="btn btn-primary" href={buyHref} {...buyProps}>{c.nav.buy}</a>
      </div>

      <div className="lb" data-lightbox role="dialog" aria-modal="true" aria-label={c.lightboxLabel}>
        <button type="button" aria-label={c.lightboxClose}>×</button>
        <img src={`${IMG}/dashboard.jpg`} alt="" />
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
    <div className="ap">
      <div className="topbar">
        <div className="wrap">
          <a className="logo" href={AUDITPRO_PATHS[locale].page}>Audit<span>Pro</span></a>
        </div>
      </div>
      <div className="thanks">
        <div className="ok">✓</div>
        <h1>{c.thanks.h1}</h1>
        <p className="lead">{c.thanks.lead}</p>
        <ol>{c.thanks.steps.map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}</ol>
        <p className="tip">{c.thanks.tip}</p>
        <p className="help">{c.thanks.help} <a href={contact}>{c.thanks.helpLink}</a></p>
      </div>
      <FunnelBehavior mode="thanks" value={p.value} currency={p.currency} checkoutUrl={null} pixelId={META_PIXEL_ID} />
    </div>
  );
}
