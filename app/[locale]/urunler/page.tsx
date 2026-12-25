import { Metadata } from "next";
import { ogImage } from "@/lib/og-image";
import Link from "next/link";
import Image from "next/image";
import { setRequestLocale } from 'next-intl/server';
import { ArrowRight } from "lucide-react";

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

const products = [
  {
    slug: "finance-os",
    name: "Finance OS",
    tagline: "Kişisel bütçe, borç ve net değer takibi — tek dosya, tamamen çevrimdışı.",
    image: "/products/finance-os/dashboard.jpg",
  },
  {
    slug: "auditpro",
    name: "AuditPro",
    tagline: "211 maddelik UX, SEO, dönüşüm ve yapay zeka görünürlüğü analiz aracı — markalı PDF raporlarla.",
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
          <nav aria-label="Sayfa yolu" className="flex items-center gap-2 text-sm text-primary-400 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Ana Sayfa</Link>
            <span>/</span>
            <span className="text-white">Ürünler</span>
          </nav>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            <span className="text-gradient">Ürünlerim</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-300 max-w-2xl leading-relaxed">
            Danışmanlık işimin yanı sıra geliştirdiğim, kendi kendine yeten dijital araçlar.
          </p>
          <p className="mt-4 text-primary-300 max-w-2xl leading-relaxed">
            Finance OS kişisel bütçe, borç ve net değer takibi içindir. AuditPro ise web sitesi analizi yapan uzmanlar ve ajanslar için 211 maddelik bir kontrol aracıdır. İkisi de tarayıcınızda çevrimdışı çalışır; kurulum gerekmez, verileriniz kendi cihazınızda kalır.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/urunler/${product.slug}`}
                className="card overflow-hidden group"
              >
                <div className="relative aspect-video overflow-hidden bg-surface-border">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-top img-zoom"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-white mb-2"><span className="link-draw">{product.name}</span></h2>
                  <p className="text-primary-300 mb-4">{product.tagline}</p>
                  <span className="inline-flex items-center text-accent-400 font-medium">
                    İncele
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
