import EtsyProductCard from "@/components/EtsyProductCard";
import MobileMore from "@/components/MobileMore";
import { etsyProducts } from "@/lib/etsy-products";

/** Ürünler sayfası: bütün Etsy ürünleri, başlığın hemen altında küçük kutular (kullanıcı isteği: ürünler ilk ekranda görünsün). */
export default function EtsyProductGrid({ locale }: { locale: "tr" | "en" }) {
  const isTr = locale === "tr";
  return (
    <section className="container-custom pb-12 md:pb-20" aria-label={isTr ? "Ürün listesi" : "Product list"}>
      <MobileMore className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-6" limit="max-sm:[&>*:nth-child(n+11)]:hidden"
        label={isTr ? `${etsyProducts.length} ürünün tümünü gösterin` : `Show all ${etsyProducts.length} products`}>
        {etsyProducts.map((p) => <EtsyProductCard key={p.id} product={p} locale={locale} as="h2" />)}
      </MobileMore>
    </section>
  );
}
