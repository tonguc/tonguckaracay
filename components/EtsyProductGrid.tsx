import EtsyProductCard from "@/components/EtsyProductCard";
import MobileMore from "@/components/MobileMore";
import { ETSY_SHOP_URL, etsyProducts } from "@/lib/etsy-products";

/** Ürünler sayfası: üstte büyük kartı olan ürünler (`page`) dışındaki bütün Etsy ürünleri. */
export default function EtsyProductGrid({ locale }: { locale: "tr" | "en" }) {
  const isTr = locale === "tr";
  const items = etsyProducts.filter((p) => !p.page);
  return (
    <section className="bg-band py-12 md:py-20" aria-labelledby="etsy-urunleri">
      <div className="container-custom">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-10">
          <h2 id="etsy-urunleri" className="section-title mb-0">{isTr ? "Etsy mağazamdaki diğer ürünler" : "More from my Etsy shop"}</h2>
          <a href={ETSY_SHOP_URL} target="_blank" rel="noopener noreferrer" className="link-rest font-medium text-ink">
            {isTr ? "SnapixDesign mağazası" : "SnapixDesign shop"}
          </a>
        </div>
        <MobileMore className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4" limit="max-sm:[&>*:nth-child(n+7)]:hidden"
          label={isTr ? `${items.length} ürünün tümünü gösterin` : `Show all ${items.length} products`}>
          {items.map((p) => <EtsyProductCard key={p.id} product={p} locale={locale} />)}
        </MobileMore>
      </div>
    </section>
  );
}
