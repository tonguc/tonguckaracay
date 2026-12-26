import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog-utils";

/**
 * Bot Unsplash görsellerini w=1200 ile yazar; tam genişlik bantta (retina 2880px) bulanık
 * görünmesin diye kaynağı 2400px istenir. Diğer host'lara dokunulmaz.
 */
function hiRes(src: string) {
  return src.includes("images.unsplash.com")
    ? src.replace(/([?&])w=\d+/, "$1w=2400")
    : src;
}

interface Props {
  locale: string;
}

/**
 * FeaturedPost — değer önermesinin (ValueProposition, tek H1) hemen altı: EN YENİ blog yazısı,
 * içerik genişliğinde (container) yuvarlatılmış büyük görsel kart — full-width DEĞİL (kullanıcı isteği).
 * Sabitleme YOK: getAllPosts()[0] → Telegram bot'tan girilen yazı otomatik buraya düşer.
 * Yazı başlığı H2 — sayfanın tek H1'i ValueProposition'da kalır.
 * Sabit yükseklik (420–520px) ve İKİNCİL buton: ana dönüşüm (iletişim CTA'sı) ve altındaki kanıt bölümleriyle yarışmasın.
 * İlk ekranın altında kaldığı için görselde `priority` YOK (LCP'yi yavaşlatmasın).
 */
export default function FeaturedPost({ locale }: Props) {
  const isTr = locale === "tr";
  const post = getAllPosts(isTr ? "tr" : "en")[0];
  if (!post) return null;

  const href = (isTr ? "/" : "/en/") + post.slug;
  const date = new Date(post.date).toLocaleDateString(
    isTr ? "tr-TR" : "en-US",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  return (
    <section className="pt-12 md:pt-24">
      <div className="container-custom">
        <Link
          href={href}
          className="on-dark group relative flex min-h-[300px] items-end overflow-hidden rounded-md border border-line bg-panel transition-colors hover:border-primary-400 md:min-h-[460px]"
        >
          {post.image && (
            <Image
              src={hiRes(post.image)}
              alt=""
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover img-zoom"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-page via-page/85 to-page/40 md:via-page/70 md:to-page/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-page/80 via-page/20 to-transparent" />

          <div className="relative z-10 w-full p-6 pt-16 md:p-12 md:pt-32">
            <p className="flex flex-wrap gap-x-2 gap-y-1 text-xs font-medium uppercase tracking-[0.16em] text-ink-body md:text-sm">
              {[
                isTr ? "Yeni yazı" : "New article",
                date,
                post.category,
                post.readTime,
              ]
                .filter(Boolean)
                .map((item, i) => (
                  <span key={i} className="whitespace-nowrap">
                    {i > 0 && <span className="mr-2 text-ink-muted">·</span>}
                    {item}
                  </span>
                ))}
            </p>
            <h2 className="mt-4 max-w-4xl font-display text-2xl font-semibold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl lg:text-5xl">
              {post.title}
            </h2>
            {post.description && (
              <p className="mt-5 hidden md:line-clamp-3 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
                {post.description}
              </p>
            )}
            <span className="btn-secondary mt-6 md:mt-8 inline-flex gap-2 border-white/40 bg-page/40 text-base text-ink backdrop-blur-sm group-hover:border-white">
              {isTr ? "Yazıyı oku" : "Read the article"}
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
