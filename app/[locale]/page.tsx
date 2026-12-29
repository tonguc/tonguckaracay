import type { Metadata } from "next";
import { ogImage } from "@/lib/og-image";
import { setRequestLocale } from "next-intl/server";
import FeaturedPost from "@/components/home/FeaturedPost";
import ValueProposition from "@/components/home/ValueProposition";
import TrustedBy from "@/components/home/TrustedBy";
import TrainingBand from "@/components/home/TrainingBand";
import Insights from "@/components/home/Insights";
import PersonalStory from "@/components/home/PersonalStory";
import Offers from "@/components/home/Offers";
import PortfolioMarquee from "@/components/home/PortfolioMarquee";
import ProductStrip from "@/components/home/ProductStrip";
import FinalCTASection from "@/components/home/FinalCTASection";

type Props = {
  params: { locale: string };
};

/** Ana sayfa: ürün liderliği portfolyosu, hizmetler ve iletişim birlikte sunulur. */
export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const isTr = locale === "tr";
  const title = isTr
    ? "Tonguç Karaçay | UX, SEO, Yapay Zeka ve Dijital Ürünler"
    : "Tonguç Karaçay | UX, SEO, AI & Digital Products";
  const description = isTr
    ? "Tonguç Karaçay'ın UX, dijital ürün tasarımı, SEO ve yapay zeka alanlarındaki projeleri, deneyimleri ve teknik yazıları."
    : "Explore Tonguç Karaçay's work, projects and technical writing on UX, digital product design, SEO and AI.";

  return {
    title,
    description,
    openGraph: { title, description, type: "website", siteName: "Tonguç Karaçay", images: [isTr ? ogImage.tr : ogImage.en] },
  };
}

export default async function Home({ params: { locale } }: Props) {
  setRequestLocale(locale);

  return (
    <>
      {/* 2026-12 beyaz tasarım (K-25): kişi → hizmetler → markalar → eğitim → projeler → Etsy ürünleri → kişi ve süreç → yazılar → iletişim. */}
      <ValueProposition locale={locale} />
      <Offers locale={locale} />
      <TrustedBy locale={locale} />
      <TrainingBand locale={locale} />
      <PortfolioMarquee locale={locale} />
      <ProductStrip locale={locale} />
      <PersonalStory locale={locale} />
      <FeaturedPost locale={locale} />
      <Insights locale={locale} />
      <FinalCTASection locale={locale} />
    </>
  );
}
