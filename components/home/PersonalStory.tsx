import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Props {
  locale: string;
}

/**
 * Kişi + çalışma süreci tek bölümde (2026-12, kullanıcı isteği): eski "Nasıl çalışıyorum" (Engagement)
 * ve "Tonguç Karaçay" listesi birleştirildi. Solda fotoğraf ve kısa tanıtım, sağda dört adım.
 */
export default function PersonalStory({ locale }: Props) {
  const isTr = locale === "tr";
  const aboutPath = isTr ? "/hakkimda" : "/en/about";

  const steps = isTr
    ? [
        { num: "01", title: "Keşif ve Ürün Analizi", desc: "Ürün hedefleri, kullanıcı yolculukları ve mevcut sistemler birlikte değerlendirilir." },
        { num: "02", title: "Strateji ve Önceliklendirme", desc: "Yol haritası; kullanıcı değeri, iş etkisi ve teknik fizibiliteye göre şekillenir." },
        { num: "03", title: "Tasarım ve Uygulama", desc: "UX, analitik, dijital büyüme ve uygun AI otomasyonlarının teslim süreçleri koordine edilir." },
        { num: "04", title: "Ölçüm ve İyileştirme", desc: "Ürün ve iş metriklerinden öğrenilenler yeni önceliklere dönüşür." },
      ]
    : [
        { num: "01", title: "Discovery & Product Analysis", desc: "Align product goals, user journeys and the existing technology landscape." },
        { num: "02", title: "Strategy & Prioritization", desc: "Shape roadmaps based on user value, business impact and technical feasibility." },
        { num: "03", title: "Design & Delivery", desc: "Coordinate UX, analytics, digital growth and relevant AI automation through delivery." },
        { num: "04", title: "Measurement & Improvement", desc: "Turn product and business insights into the next priorities." },
      ];

  return (
    <section id="hakkimda" className="scroll-mt-20 bg-band py-12 md:py-24">
      <div className="container-custom grid gap-7 lg:gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div className="relative aspect-[4/3] w-full lg:aspect-square overflow-hidden rounded-lg bg-primary-200">
          <Image src="/tonguc-karacay.jpg" alt={isTr ? "Tonguç Karaçay tabletinde çizim yaparken" : "Tonguç Karaçay sketching on his tablet"} fill sizes="(max-width: 1024px) 100vw, 500px" className="object-cover object-[50%_25%]" />
        </div>
        <div>
          <h2 className="section-title">{isTr ? "Doğrudan benimle çalışırsınız" : "You work directly with me"}</h2>
          <p className="max-w-xl text-[17px] leading-relaxed text-ink-body md:text-lg">
            {isTr
              ? "26 yılı aşkın süredir dijital ürün, UX ve büyüme işlerini yönetiyorum. Türkiye’nin önde gelen kurumlarıyla, ABD, Kanada ve Almanya’daki firmalarla çalıştım. Bugün aynı deneyimi yapay zeka sistemlerine taşıyorum."
              : "For over 26 years I have led digital product, UX and growth work, with leading Turkish enterprises and companies in the US, Canada and Germany. Today I bring the same experience to AI systems."}
          </p>
          <Link href={aboutPath} className="link-rest mt-5 inline-flex items-center gap-1.5 font-semibold text-ink">
            {isTr ? "Kariyerimi inceleyin" : "Explore my background"}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <h3 id="how-i-work" className="mt-8 text-xl font-semibold tracking-tight text-ink">{isTr ? "İş nasıl ilerler?" : "How the work runs"}</h3>
          <ol className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 sm:gap-y-6">
            {steps.map((s) => (
              <li key={s.num} className="border-t border-line pt-3 sm:pt-4">
                <p className="font-semibold text-ink"><span className="mr-2 text-accent-ink">{Number(s.num)}</span>{s.title}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-body">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
