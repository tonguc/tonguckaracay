import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog-utils";

interface Props {
  locale: string;
}

/**
 * FeaturedPost — değer önermesinin (ValueProposition, tek H1) hemen altı: EN YENİ blog yazısı,
 * kenardan kenara büyük görsel bant.
 * Sabitleme YOK: getAllPosts()[0] → Telegram bot'tan girilen yazı otomatik buraya düşer.
 * Yazı başlığı H2 — sayfanın tek H1'i ValueProposition'da kalır.
 */
export default function FeaturedPost({ locale }: Props) {
  const isTr = locale === "tr";
  const post = getAllPosts(isTr ? "tr" : "en")[0];
  if (!post) return null;

  const href = (isTr ? "/" : "/en/") + post.slug;
  const date = new Date(post.date).toLocaleDateString(isTr ? "tr-TR" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section>
      <Link
        href={href}
        className="group relative flex min-h-[70vh] items-end overflow-hidden bg-surface-card md:min-h-[80vh]"
      >
        {post.image && (
          <Image
            src={post.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-darker via-surface-darker/70 to-surface-darker/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-surface-darker/80 via-surface-darker/20 to-transparent" />

        <div className="container-custom relative z-10 w-full pb-10 pt-24 md:pb-16">
          <p className="flex flex-wrap gap-x-2 gap-y-1 text-xs font-medium uppercase tracking-[0.16em] text-primary-300 md:text-sm">
            {[isTr ? "Yeni yazı" : "New article", date, post.category, post.readTime]
              .filter(Boolean)
              .map((item, i) => (
                <span key={i} className="whitespace-nowrap">
                  {i > 0 && <span className="mr-2 text-primary-500">·</span>}
                  {item}
                </span>
              ))}
          </p>
          <h2 className="mt-4 max-w-4xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl lg:text-6xl">
            {post.title}
          </h2>
          {post.description && (
            <p className="mt-5 line-clamp-3 max-w-2xl text-base leading-relaxed text-primary-200 md:text-lg">
              {post.description}
            </p>
          )}
          <span className="btn-primary mt-8 inline-flex gap-2 text-base">
            {isTr ? "Yazıyı oku" : "Read the article"}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </section>
  );
}
