import Link from "next/link";
import { getAllPosts } from "@/lib/blog-utils";

interface Props {
  locale: string;
}

/**
 * Insights (2026-11) — kartsız, satır listesi: başlık · kategori/tarih · okuma süresi.
 */
export default function Insights({ locale }: Props) {
  const isTr = locale === "tr";
  // FeaturedPost (en üst) en yeni yazıyı gösterir → burada onu tekrarlamadan sonraki 3 yazı.
  const posts = getAllPosts(isTr ? "tr" : "en").slice(1, 4);
  const blogPath = isTr ? "/blog" : "/en/blog";

  if (posts.length === 0) return null;

  return (
    <section className="py-20 md:py-28">
      <div className="container-custom">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title mb-0">{isTr ? "Son yazılar" : "Latest writing"}</h2>
          <Link href={blogPath} className="link-rest font-medium text-white">
            {isTr ? "Tüm yazılar" : "All articles"}
          </Link>
        </div>
        <ul className="border-t border-primary-100">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-surface-border">
              <Link
                href={isTr ? `/${post.slug}` : `/en/${post.slug}`}
                className="group grid gap-1.5 py-6 md:grid-cols-[1fr_200px_70px] md:items-baseline md:gap-8"
              >
                <span className="text-lg font-medium leading-snug text-white md:text-xl">
                  <span className="link-draw">{post.title}</span>
                </span>
                <span className="text-sm text-primary-400">
                  {post.category ? `${post.category} · ` : ""}
                  {new Date(post.date).toLocaleDateString(isTr ? "tr-TR" : "en-US", { day: "numeric", month: "short", year: "numeric" })}
                </span>
                <span className="text-sm text-primary-400">{post.readTime}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
