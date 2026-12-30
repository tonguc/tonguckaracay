/* eslint-disable @next/next/no-img-element -- plain <img> keeps the zoomable
   screenshots at their natural aspect ratio without layout wrappers. */
// Same page system as AuditPro (auditpro.css + FunnelBehavior); finance-os.css
// only swaps the palette and adds the "safe to spend" calculation.
import "../auditpro/auditpro.css";
import "./finance-os.css";
import FunnelBehavior from "../auditpro/FunnelBehavior";
import SiteLinks from "../auditpro/SiteLinks";
import { publicSans } from "../auditpro/font";
import { META_PIXEL_ID, type FunnelLocale } from "@/lib/products/auditpro";
import {
  FINANCE_OS_COPY,
  FINANCE_OS_DEMO_URL,
  FINANCE_OS_ETSY_URL,
  FINANCE_OS_IMG as IMG,
  FINANCE_OS_PATHS,
  FINANCE_OS_PRICING,
} from "@/lib/products/finance-os";

const Speaker = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" /><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.2a8.2 8.2 0 0 1 0 11.6" />
  </svg>
);

export default function FinanceOSFunnel({ locale }: { locale: FunnelLocale }) {
  const c = FINANCE_OS_COPY[locale];
  const p = FINANCE_OS_PRICING[locale];
  const other: FunnelLocale = locale === "tr" ? "en" : "tr";
  const priceLabel = p.taxNote ? `${p.price} ${p.taxNote}`.replace(/ /g, "\u00a0") : p.price;
  const tax = p.taxNote ? <small className="tax"> {p.taxNote}</small> : null;
  const buy = { href: FINANCE_OS_ETSY_URL, rel: "noopener", "data-buy": "" };
  const demo = { href: FINANCE_OS_DEMO_URL, target: "_blank", rel: "noopener", "data-lead": "" };

  const money = (n: number) =>
    locale === "tr" ? `${n < 0 ? "−" : ""}${Math.abs(n).toLocaleString("tr-TR")} ₺` : `${n < 0 ? "−" : ""}$${Math.abs(n).toLocaleString("en-US")}`;
  const income = c.calc.rows[0][2];
  // Waterfall: each bar starts where the money left after the previous row ends
  let left = 0;
  const bars = c.calc.rows.map(([name, text, n]) => {
    left += n;
    return { name, text, n, from: n > 0 ? 0 : left, width: Math.abs(n) };
  });
  const pct = (n: number) => `${(n / income) * 100}%`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Finance OS",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web Browser (Chrome, Edge, Firefox, Safari)",
    description: c.meta.description,
    image: `https://tonguckaracay.com${IMG}/dashboard-${locale}.jpg`,
    offers: { "@type": "Offer", price: String(p.value), priceCurrency: p.currency, url: FINANCE_OS_ETSY_URL },
    author: { "@type": "Person", name: "Tonguç Karaçay", url: "https://tonguckaracay.com" },
  };

  return (
    <div className={`ap fo ${publicSans.variable}`} lang={locale}>
      <div className="topbar">
        <div className="wrap">
          <a className="logo" href={FINANCE_OS_PATHS[locale]}><span className="mark" aria-hidden="true">$</span>Finance OS</a>
          <div className="topbar-right">
            <SiteLinks locale={locale} place="bar" />
            <a className="lang" href={FINANCE_OS_PATHS[other]} data-lang={other} hrefLang={other} lang={other} aria-label={c.nav.lang}><span className="lang-full">{c.nav.lang}</span><span className="lang-short">{other.toUpperCase()}</span></a>
            <a className="btn btn-blue" {...buy}>{c.nav.buy}</a>
          </div>
        </div>
      </div>

      {/* 1. Hook */}
      <header className="hero">
        <div className="wrap">
          <h1><span>{c.hero.h1[0]}</span> <span>{c.hero.h1[1]}</span></h1>
          <div className="hero-grid">
            <div className="hero-text">
              <p className="lead">{c.hero.lead}</p>
              <div className="cta-stack" data-hero-cta>
                <a className="btn btn-white" {...buy}>{c.hero.cta} {priceLabel}</a>
                <a className="btn btn-line" {...demo}>{c.hero.ghost}</a>
              </div>
              <p className="note">{c.hero.note}</p>
            </div>
            <div className="hero-shot">
              <picture>
                <source media="(max-width: 600px)" srcSet={`${IMG}/dashboard-m-${locale}.jpg`} width={820} height={1027} />
                <img src={`${IMG}/dashboard-${locale}.jpg`} alt={c.hero.alt} width={1600} height={1000} fetchPriority="high" />
              </picture>
              <p className="sticker"><span>{c.hero.sticker[0]}</span> <span>{c.hero.sticker[1]}</span></p>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Product film: the sold version's real screens. Plays muted when in view, tap for the
          narration. Phones get the vertical film; only the visible one ever loads. */}
      <section id="demo" className="demo">
        <div className="wrap">
          <div className="head"><h2>{c.demo.h2}</h2><p className="lead">{c.demo.lead}</p></div>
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
          <div className="demo-try">
            <a className="btn btn-line" {...demo}>{c.demo.button}</a>
            <p>{c.demo.note}</p>
          </div>
        </div>
      </section>

      {/* 3. The four things you do in the app */}
      <section id="how">
        <div className="wrap">
          <div className="head"><h2>{c.steps.h2}</h2><p className="lead">{c.steps.lead}</p></div>
          <ol className="steps" data-rail aria-label={c.steps.h2}>
            {c.steps.items.map((s) => (
              <li key={s.key}>
                <div className="step-text"><h3>{s.title}</h3><p>{s.text}</p><p className="more">{s.more}</p></div>
                <picture>
                  <source media="(max-width: 600px)" srcSet={`${IMG}/${s.key}-m-${locale}.jpg`} width={820} height={1027} />
                  <img src={`${IMG}/${s.key}-${locale}.jpg`} alt={s.alt} width={1600} height={1000} loading="lazy" data-zoom />
                </picture>
              </li>
            ))}
          </ol>
          <div className="dots" data-dots aria-hidden="true">{c.steps.items.map((x, i) => <i key={x.key} className={i === 0 ? "on" : undefined} />)}</div>
        </div>
      </section>

      {/* 4. The headline number, worked out with the sample data on the screens */}
      <section className="soft">
        <div className="wrap">
          <div className="head"><h2>{c.calc.h2}</h2><p className="lead">{c.calc.lead}</p></div>
          <ul className="calc">
            {bars.map((b) => (
              <li key={b.name} className={b.n > 0 ? "in" : undefined}>
                <div><h3>{b.name}</h3><p>{b.text}</p></div>
                <i aria-hidden="true"><b style={{ marginLeft: pct(b.from), width: pct(b.width) }} /></i>
                <span className="n">{money(b.n)}</span>
              </li>
            ))}
            <li className="total">
              <div><h3>{c.calc.result[0]}</h3><p>{c.calc.result[1]}</p></div>
              <i aria-hidden="true"><b style={{ width: pct(left) }} /></i>
              <span className="n">{money(left)}</span>
            </li>
          </ul>
          <p className="note">{c.calc.note}</p>
        </div>
      </section>

      {/* 5. Privacy and currencies */}
      <section className="brand">
        <div className="wrap brand-grid">
          <div>
            <h2>{c.private.h2}</h2>
            <p className="lead">{c.private.lead}</p>
            <ul>{c.private.points.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="covers" role="img" aria-label={c.private.alt}>
            {["usd", "eur", "try"].map((k) => <img key={k} src={`${IMG}/currency-${k}.jpg`} alt="" width={800} height={1132} loading="lazy" />)}
          </div>
        </div>
      </section>

      {/* 6. More screens */}
      <section id="screens">
        <div className="wrap">
          <div className="head"><h2>{c.gallery.h2}</h2><p className="lead">{c.gallery.lead}</p></div>
          <div className="pages">
            {c.gallery.pages.map(([img, alt, cap]) => (
              <figure key={img}>
                <img src={`${IMG}/${img}-${locale}.jpg`} alt={alt} width={950} height={1343} loading="lazy" data-zoom />
                <figcaption>{cap}</figcaption>
              </figure>
            ))}
          </div>
          <div className="dl"><a className="btn btn-outline" {...demo}>{c.gallery.cta}</a></div>
        </div>
      </section>

      {/* 7. What it does / doesn't do */}
      <section className="soft">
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
            <p className="price">{p.price}{tax}</p>
            <a className="btn btn-white" {...buy}>{c.offer.cta}</a>
            <p className="note">{c.offer.priceNote}<br />{c.offer.secure}</p>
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
          <a className="btn btn-white" {...buy}>{c.final.cta}</a>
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
        <a className="btn btn-blue" {...buy}>{c.nav.buy}</a>
      </div>

      <div className="lb" data-lightbox role="dialog" aria-modal="true" aria-label={c.lightboxLabel}>
        <button type="button" aria-label={c.lightboxClose}>×</button>
        <img src={`${IMG}/dashboard-${locale}.jpg`} alt="" loading="lazy" />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

      <FunnelBehavior mode="funnel" product="Finance OS" leadName="finance_os_demo" videoTitle="finance_os_film" value={p.value} currency={p.currency} checkoutUrl={FINANCE_OS_ETSY_URL} pixelId={META_PIXEL_ID} />
    </div>
  );
}
