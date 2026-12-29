import Link from "next/link";
import EtsyProductCard from "@/components/EtsyProductCard";
import { etsyProducts } from "@/lib/etsy-products";

/** Ana sayfa: Etsy ürünlerinden altı küçük kutu; lg altında yana kaydırılır. Projelerle aynı beyaz blokta durur (altındaki bölüm gri). */
export default function ProductStrip({ locale }: { locale: string }) {
  const loc = locale === "tr" ? "tr" : "en";
  const isTr = loc === "tr";
  return (
    <section id={isTr ? "urunler" : "products"} className="scroll-mt-20 bg-page pb-12 md:pb-24">
      <div className="container-custom">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-10">
          <h2 className="section-title mb-0">{isTr ? "Etsy'de satılan dijital ürünlerim" : "My digital products on Etsy"}</h2>
          <Link href={isTr ? "/urunler" : "/en/products"} className="link-rest font-medium text-ink">
            {isTr ? "Tüm ürünler" : "All products"}
          </Link>
        </div>
        <ul className="swipe-row max-lg:[&>*]:w-[44%] max-lg:[&>*]:max-w-[220px] lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:p-0 lg:[&>*]:w-auto lg:[&>*]:max-w-none">
          {etsyProducts.filter((p) => p.home).map((p) => <EtsyProductCard key={p.id} product={p} locale={loc} />)}
        </ul>
      </div>
    </section>
  );
}
