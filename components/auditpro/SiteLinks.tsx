import type { FunnelLocale } from "@/lib/products/auditpro";

// The way back to the site from the product sales pages, which hide the site
// header and footer. Plain links on purpose: the buy button stays the only button.
const LINKS = {
  tr: { bar: "Site", foot: "Sayfa sonu", home: "Ana sayfa", homeHref: "/", products: "Ürünler", productsHref: "/urunler" },
  en: { bar: "Site", foot: "Footer", home: "Home", homeHref: "/en", products: "Products", productsHref: "/en/products" },
} as const;

export default function SiteLinks({ locale, place }: { locale: FunnelLocale; place: "bar" | "foot" }) {
  const l = LINKS[locale];
  return (
    <nav className={`site-links site-links-${place}`} aria-label={l[place]}>
      <a href={l.homeHref} className="site-home">
        {place === "bar" && (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v8.5a.5.5 0 0 1-.5.5H15v-6H9v6H4.5a.5.5 0 0 1-.5-.5z" /></svg>
        )}
        <span>{l.home}</span>
      </a>
      <a href={l.productsHref}>{l.products}</a>
    </nav>
  );
}
