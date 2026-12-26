import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TrainingCards from "@/components/TrainingCards";

/** Ana sayfa eğitim bölümü. TR: dört paket kartı. EN: paketler İngilizce sayfaya taşınana kadar kısa tanıtım (ROADMAP R-44). */
export default function TrainingBand({ locale }: { locale: string }) {
  if (locale !== "tr") {
    return (
      <section id="training" className="bg-band py-16 md:py-24">
        <div className="container-custom flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="section-title">AI training for your team</h2>
            <p className="max-w-2xl text-lg leading-relaxed text-ink-body">Hands-on training built around the work your people already do, online or on site.</p>
          </div>
          <Link href="/en/ai-training" className="btn-primary shrink-0 gap-2">See the training<ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    );
  }
  return (
    <section id="egitim" className="scroll-mt-20 bg-band py-16 md:py-24">
      <div className="container-custom">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title mb-0">Yapay zeka eğitimi</h2>
          <Link href="/ai-egitimi" className="link-rest font-medium text-ink">Eğitimin ayrıntıları</Link>
        </div>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-body">Yapay zekayı kendi işinizde kullanmayı öğreten dört bağımsız paket. Kod bilgisi gerekmez.</p>
        <TrainingCards />
      </div>
    </section>
  );
}
