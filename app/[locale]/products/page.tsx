import { Metadata } from "next";
import { ogImage } from "@/lib/og-image";
import Link from "next/link";
import Image from "next/image";
import { setRequestLocale } from 'next-intl/server';
import { ArrowRight } from "lucide-react";
import EtsyProductGrid from "@/components/EtsyProductGrid";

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

const products = [
  {
    slug: "finance-os",
    name: "Finance OS",
    tagline: "Personal budget, debt, and net worth tracking — one file, fully offline.",
    image: "/products/finance-os/dashboard.jpg",
  },
  {
    slug: "auditpro",
    name: "AuditPro",
    tagline: "211-point UX, SEO, CRO and AI-visibility audit toolkit with white-label PDF reports.",
    image: "/products/auditpro/review.jpg",
  },
];

type Props = { params: { locale: string } };

export default function ProductsPage({ params: { locale } }: Props) {
  setRequestLocale(locale);

  return (
    <div className="pt-20">
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
        </div>
        <div className="container-custom relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-ink-muted mb-6">
            <Link href="/en" className="hover:text-ink transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink">Products</span>
          </nav>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ink mb-6 leading-tight">
            <span className="text-gradient">Products</span>
          </h1>
          <p className="text-lg md:text-xl text-ink-body max-w-2xl leading-relaxed">
            Alongside consulting, I build self-contained digital tools.
          </p>
          <p className="mt-4 text-ink-body max-w-2xl leading-relaxed">
            Finance OS is for tracking a personal budget, debt and net worth. AuditPro is a 211-point website audit toolkit for consultants and agencies. Both run offline in your browser, with nothing to install, and your data stays on your own device.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/en/products/${product.slug}`}
                className="card overflow-hidden group"
              >
                <div className="relative aspect-video overflow-hidden bg-line">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-top img-zoom"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-ink mb-2"><span className="link-draw">{product.name}</span></h2>
                  <p className="text-ink-body mb-4">{product.tagline}</p>
                  <span className="inline-flex items-center text-accent-ink font-medium">
                    Learn more
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EtsyProductGrid locale="en" />
    </div>
  );
}
