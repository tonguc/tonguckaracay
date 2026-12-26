import { cases, type Locale } from "@/lib/cases";
import CaseCarousel from "./CaseCarousel";
import PortfolioGrid from "./PortfolioGrid";
import AiProjectsGallery from "./AiProjectsGallery";

export const caseStudiesMeta = (locale: Locale) => ({
  title:
    locale === "tr"
      ? "Projeler ve Portfolyo | Tonguç Karaçay"
      : "Case Studies & Portfolio | Tonguç Karaçay",
  description:
    locale === "tr"
      ? "BMW, Türk Hava Yolları ve e-ticaret projelerinde dijital ürün liderliği, ekip yönetimi, proje stratejisi ve uçtan uca teslim deneyimi."
      : "Digital product leadership, team management, project strategy and end-to-end delivery experience across BMW, Turkish Airlines and e-commerce.",
  alternates: {
    canonical: locale === "tr" ? "https://tonguckaracay.com/projeler" : "https://tonguckaracay.com/en/case-studies",
    languages: {
      tr: "https://tonguckaracay.com/projeler",
      en: "https://tonguckaracay.com/en/case-studies",
      "x-default": "https://tonguckaracay.com/en/case-studies",
    },
  },
});

export default function CaseStudiesPage({ locale }: { locale: Locale }) {
  const isTr = locale === "tr";

  return (
    <div className="pb-12 pt-24 md:pb-20 md:pt-36">
      <div className="container-custom">
        <header className="mx-auto mb-6 max-w-3xl text-center md:mb-14">
          <h1 className="font-display text-3xl font-bold leading-tight text-ink md:text-5xl">
            {isTr ? "Seçili " : "Case "}
            <span className="text-gradient">{isTr ? "Projeler" : "Studies"}</span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-body md:mt-4 md:text-lg">
            {isTr
              ? "Otomotiv, e-ticaret, teknoloji ve medya alanlarında; dijital ürün stratejisinden proje planlamasına, disiplinler arası ekiplerin koordinasyonundan canlıya geçişe kadar yönettiğim süreçler ve ortaya çıkan ürünler."
              : "Across automotive, e-commerce, technology and media, these projects reflect my leadership in digital product strategy, project planning, cross-functional team coordination and end-to-end delivery."}
          </p>
        </header>

        <h2 className="sr-only">{isTr ? "Öne çıkan projeler" : "Featured projects"}</h2>
        <div className="-mx-2 md:-mx-3">
          <CaseCarousel items={cases} locale={locale} variant="compact" />
        </div>

        <AiProjectsGallery locale={locale} />
        <PortfolioGrid locale={locale} />


      </div>
    </div>
  );
}
