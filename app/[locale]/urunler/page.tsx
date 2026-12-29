import { Metadata } from "next";
import { ogImage } from "@/lib/og-image";
import Link from "next/link";
import { setRequestLocale } from 'next-intl/server';
import EtsyProductGrid from "@/components/EtsyProductGrid";
import { ETSY_SHOP_URL, etsyProducts } from "@/lib/etsy-products";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://tonguckaracay.com/urunler",
    languages: { tr: "https://tonguckaracay.com/urunler", en: "https://tonguckaracay.com/en/products", "x-default": "https://tonguckaracay.com/en/products" },
  },
  title: "Finance OS ve AuditPro: Çevrimdışı Dijital Araçlar",
  description: "Finance OS ile bütçenizi, borçlarınızı ve net değerinizi takip edin; AuditPro ile web sitelerini 211 maddede analiz edin. İkisi de çevrimdışı çalışır.",
  openGraph: {
    images: [ogImage.tr],
    title: "Finance OS ve AuditPro: Çevrimdışı Dijital Araçlar",
    description: "Finance OS ile bütçenizi, borçlarınızı ve net değerinizi takip edin; AuditPro ile web sitelerini 211 maddede analiz edin. İkisi de çevrimdışı çalışır.",
    type: "website",
  },
};

type Props = { params: { locale: string } };

export default function ProductsPage({ params: { locale } }: Props) {
  setRequestLocale(locale);

  return (
    <div className="pt-20">
      <section className="container-custom pb-6 pt-8 md:pb-10 md:pt-14">
        <nav aria-label="Sayfa yolu" className="mb-4 flex items-center gap-2 text-sm text-ink-muted">
          <Link href="/" className="transition-colors hover:text-ink">Ana Sayfa</Link>
          <span>/</span>
          <span className="text-ink">Ürünler</span>
        </nav>
        <h1 className="mb-3 font-display text-4xl font-bold leading-tight text-ink md:text-5xl">Ürünlerim</h1>
        <p className="max-w-3xl text-base leading-relaxed text-ink-body md:text-lg">
          {etsyProducts.length} dijital ürün: web sitesi denetimi, yapay zeka, bütçe ve düğün şablonları. Hepsi Etsy'deki <a href={ETSY_SHOP_URL} target="_blank" rel="noopener noreferrer" className="link-rest text-ink">SnapixDesign</a> mağazamda satılıyor.
        </p>
      </section>

      <EtsyProductGrid locale="tr" />

      <section className="bg-band py-10 md:py-14">
        <div className="container-custom">
          <p className="max-w-3xl leading-relaxed text-ink-body">
            Finance OS kişisel bütçe, borç ve net değer takibi içindir. AuditPro ise web sitesi analizi yapan uzmanlar ve ajanslar için 211 maddelik bir kontrol aracıdır. İkisi de tarayıcınızda çevrimdışı çalışır; kurulum gerekmez, verileriniz kendi cihazınızda kalır.
          </p>
        </div>
      </section>
    </div>
  );
}
