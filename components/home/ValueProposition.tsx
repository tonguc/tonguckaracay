import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { countriesWithProjectsCount } from "@/lib/geography";

interface Props {
  locale: string;
}

/**
 * Hero (2026-12, K-25): beyaz zemin; solda ne yaptığımı söyleyen tek H1, sağda Tonguç'un gün ışığında çekilmiş gerçek fotoğrafı (arka plan bulanık, ten hafif rötuşlu).
 * Sayfa kişiyi tanıtır; markalar ve işler hizmetlerin altında kalır.
 */
export default function ValueProposition({ locale }: Props) {
  const loc = locale === "tr" ? "tr" : "en";
  const isTr = loc === "tr";
  const contactPath = isTr ? "/iletisim" : "/en/contact";

  const facts = [
    { v: "26+", l: isTr ? "yıl" : "years" },
    { v: "200+", l: isTr ? "dijital proje" : "digital projects" },
    { v: "100+", l: isTr ? "marka" : "brands" },
    { v: String(countriesWithProjectsCount), l: isTr ? "ülke" : "countries" },
  ];

  return (
    <section className="pb-12 pt-28 md:pb-20 md:pt-40">
      <div className="container-custom grid items-center gap-9 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <h1 className="font-display text-[2.4rem] font-semibold leading-[1.06] tracking-[-0.035em] text-ink sm:text-5xl xl:text-[4rem]">
            {isTr ? "Web sitenizi, görünürlüğünüzü ve yapay zeka sistemlerinizi kuruyorum." : "I build your website, your search visibility and your AI systems."}
          </h1>
          <p className="mt-5 max-w-[34em] text-[17px] leading-relaxed text-ink-body md:text-lg">
            {isTr
              ? "Ben Tonguç Karaçay. 26 yılı aşkın süredir dijital ürün, kullanıcı deneyimi ve dijital pazarlama alanlarında çalışıyorum. KOBİ'lerden kurumsal markalara, işinizi anlayan tek bir muhatabınız olur."
              : "I'm Tonguç Karaçay. For over 26 years I have worked in digital product, user experience and digital marketing. From small businesses to enterprise brands, you get one partner who understands your business."}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href={contactPath} className="btn-primary group gap-2 text-base">
              {isTr ? "Projenizi konuşalım" : "Let’s talk"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#services" className="link-rest font-medium text-ink">
              {isTr ? "Hizmetleri görün" : "See the services"}
            </Link>
          </div>
          <p className="mt-7 flex flex-wrap border-t border-line pt-4 md:mt-10 md:pt-5 text-[15px] leading-loose text-ink-muted">
            {facts.map((f, i) => (
              <span key={f.l}>
                <span className="whitespace-nowrap"><span className="font-semibold text-ink">{f.v}</span> {f.l}</span>
                {i < facts.length - 1 && <span className="mx-2.5 text-ink-muted">·</span>}
              </span>
            ))}
          </p>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-md bg-primary-900 lg:aspect-[15/16] lg:max-w-none">
          <Image src="/tonguc-karacay-portre-4.webp" alt="Tonguç Karaçay" fill priority sizes="(max-width: 1024px) 90vw, 560px" className="object-cover object-top" />
        </div>
      </div>
    </section>
  );
}
