import { Metadata } from "next";
import { ogImage } from "@/lib/og-image";
import Link from "next/link";
import { setRequestLocale } from 'next-intl/server';
import EtsyProductGrid from "@/components/EtsyProductGrid";
import { ETSY_SHOP_URL, etsyProducts } from "@/lib/etsy-products";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://tonguckaracay.com/en/products",
    languages: { tr: "https://tonguckaracay.com/urunler", en: "https://tonguckaracay.com/en/products", "x-default": "https://tonguckaracay.com/en/products" },
  },
  title: "Finance OS and AuditPro: Offline Digital Tools",
  description: "Track your budget, debt and net worth with Finance OS, or audit websites against 211 checks with AuditPro. Both run offline in your browser.",
  openGraph: {
    images: [ogImage.en],
    title: "Finance OS and AuditPro: Offline Digital Tools",
    description: "Track your budget, debt and net worth with Finance OS, or audit websites against 211 checks with AuditPro. Both run offline in your browser.",
    type: "website",
  },
};

type Props = { params: { locale: string } };

export default function ProductsPage({ params: { locale } }: Props) {
  setRequestLocale(locale);

  return (
    <div className="pt-20">
      <section className="container-custom pb-6 pt-8 md:pb-10 md:pt-14">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-ink-muted">
          <Link href="/en" className="transition-colors hover:text-ink">Home</Link>
          <span>/</span>
          <span className="text-ink">Products</span>
        </nav>
        <h1 className="mb-3 font-display text-4xl font-bold leading-tight text-ink md:text-5xl">Products</h1>
        <p className="max-w-3xl text-base leading-relaxed text-ink-body md:text-lg">
          {etsyProducts.length} digital products: website audits, AI tools, budget planners and wedding templates. All sold in my <a href={ETSY_SHOP_URL} target="_blank" rel="noopener noreferrer" className="link-rest text-ink">SnapixDesign</a> shop on Etsy.
        </p>
      </section>

      <EtsyProductGrid locale="en" />

      <section className="bg-band py-10 md:py-14">
        <div className="container-custom">
          <p className="max-w-3xl leading-relaxed text-ink-body">
            Finance OS is for tracking a personal budget, debt and net worth. AuditPro is a 211-point website audit toolkit for consultants and agencies. Both run offline in your browser, with nothing to install, and your data stays on your own device.
          </p>
        </div>
      </section>
    </div>
  );
}
