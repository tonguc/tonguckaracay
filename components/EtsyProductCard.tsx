import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { etsyListingUrl, type EtsyProduct } from "@/lib/etsy-products";

/** Küçük ürün kutusu: kapak, ad, tek satır açıklama. Kutunun tamamı tıklanır. */
export default function EtsyProductCard({ product, locale, as: Heading = "h3" }: { product: EtsyProduct; locale: "tr" | "en"; as?: "h2" | "h3" }) {
  const href = product.page?.[locale];
  const linkClass = "after:absolute after:inset-0";
  const name = <span className="link-draw">{product.name[locale]}</span>;
  return (
    <li className="card group relative flex flex-col overflow-hidden">
      <div className="aspect-square overflow-hidden bg-band">
        {/* next/image değil: uzak görsel, Vercel kotası (BlogImage ile aynı gerekçe). */}
        <img src={product.image} alt="" width={600} height={600} loading="lazy" decoding="async"
          referrerPolicy="no-referrer" className="h-full w-full object-cover img-zoom" />
      </div>
      <div className="flex flex-1 flex-col p-3 md:p-4">
        <Heading className="text-[15px] font-semibold leading-snug text-ink">
          {href
            ? <Link href={href} className={linkClass}>{name}</Link>
            : <a href={etsyListingUrl(product.id)} target="_blank" rel="noopener noreferrer" className={linkClass}>{name}</a>}
        </Heading>
        <p className="mt-1 text-[13px] leading-snug text-ink-body">{product.text[locale]}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[13px] font-medium text-accent-ink">
          {href ? (locale === "tr" ? "İncele" : "Learn more") : (locale === "tr" ? "Etsy'de gör" : "View on Etsy")}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </li>
  );
}
