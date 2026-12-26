import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import BlogImage from "@/components/BlogImage";
import { trainingPackages } from "@/lib/training";

/** Eğitim paketi kartları (ana sayfa + /ai-egitimi): masaüstünde 2x2, solda fotoğraf, sağda ne öğrenileceği. */
export default function TrainingCards({ whatsapp }: { whatsapp?: (title: string) => string }) {
  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-2">
      {trainingPackages.map((p) => (
        <article key={p.id} className="group relative grid overflow-hidden rounded-lg bg-white text-primary-950 sm:grid-cols-[0.8fr_1.2fr]">
          <div aria-hidden="true" className="relative aspect-[16/10] overflow-hidden bg-primary-200 sm:aspect-auto">
            <BlogImage src={`https://images.unsplash.com/photo-${p.photo}?w=1200&auto=format&fit=crop&q=80`} alt="" sizes="(max-width: 640px) 100vw, 320px" className={`absolute inset-0 h-full w-full object-cover img-zoom ${p.pos}`} />
          </div>
          <div className="flex flex-col p-6 md:p-7">
            <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-2 text-[17px] font-medium leading-snug">{p.result}</p>
            <ul className="mt-5 space-y-2.5 text-[15px] leading-snug text-primary-800">
              {p.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-snug text-primary-700">{p.who}. Yaklaşık {p.hours} saat.</p>
            {whatsapp ? (
              <a href={whatsapp(p.title)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded bg-primary-950 px-5 py-3 font-semibold text-white transition-colors duration-200 ease-out hover:bg-primary-800">
                Bilgi alın<span className="sr-only">: {p.title}, WhatsApp</span>
              </a>
            ) : (
              <Link href="/ai-egitimi#paketler" className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] font-semibold after:absolute after:inset-0">
                <span className="link-draw">Programı inceleyin<span className="sr-only">: {p.title}</span></span>
                <ArrowRight className="h-4 w-4 text-accent-700" />
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
