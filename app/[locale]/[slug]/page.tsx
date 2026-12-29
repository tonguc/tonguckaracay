import BlogImage from '@/components/BlogImage';
import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Calendar, Clock, ChevronRight, Hash } from 'lucide-react';
import { getPostBySlug, getRelatedPosts, getAllSlugs, getAllPosts } from '@/lib/blog-utils';
import { pageTitle } from '@/lib/seo-title';
import { author, authorSchema } from '@/lib/author';
import { schemaThing } from '@/lib/entities';
import { articleDatasets } from '@/lib/veri';
import { stripLinks } from '@/lib/inline-links';
import { slugMappingTrToEn, slugMappingEnToTr } from '@/lib/slug-mappings';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import FAQ from '@/components/FAQ';
import MobileFold from '@/components/MobileFold';
import ReadingProgress from '@/components/ReadingProgress';
import TableOfContents, { type Heading } from '@/components/TableOfContents';

function extractHeadings(content: string): Heading[] {
  const regex = /^(#{2,3})\s+(.+)$/gm;
  const headings: Heading[] = [];
  let match;
  while ((match = regex.exec(content)) !== null) {
    const text = match[2].trim();
    headings.push({
      level: match[1].length,
      text,
      id: text.toLowerCase().replace(/[^a-z0-9\s]/gi, '').trim().replace(/\s+/g, '-'),
    });
  }
  return headings;
}

/** Yazının içindeki yerel görsellerin tam adresleri (şemadaki `image` için). */
function contentImages(content: string): string[] {
  return Array.from(content.matchAll(/!\[[^\]]*\]\((\/[^)\s]+)\)/g), m => `https://tonguckaracay.com${m[1]}`);
}

/** Yazı sonundaki "Kaynaklar" / "Sources" listesindeki dış bağlantılar; şemadaki `citation` alanına yazılır. */
function sourceLinks(content: string) {
  const list = content.match(/\*\*(?:Kaynaklar|Sources):?\*\*:?\s*\n([\s\S]*)$/)?.[1] ?? '';
  return Array.from(list.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g), m => ({ '@type': 'WebPage', name: m[1], url: m[2] }));
}

type Locale = 'tr' | 'en';
type Props = { params: { locale: Locale; slug: string } };

// Bilinmeyen slug'lar runtime'da render edilmeye çalışılınca (headers erişimi yüzünden)
// 500 dönüyordu. Tüm yazılar build'de üretildiği için bilinmeyen slug = doğrudan 404.
// Yanlış-locale slug yönlendirmesi middleware'de (301) yapılıyor.
export const dynamicParams = false;

export async function generateStaticParams() {
  const trSlugs = getAllSlugs('tr');
  const enSlugs = getAllSlugs('en');
  return [
    ...trSlugs.map(slug => ({ locale: 'tr', slug })),
    ...enSlugs.map(slug => ({ locale: 'en', slug })),
  ];
}

export async function generateMetadata({ params: { locale, slug } }: Props): Promise<Metadata> {
  let post = getPostBySlug(slug, locale);

  if (!post) {
    if (locale === 'en' && slugMappingTrToEn[slug]) {
      post = getPostBySlug(slugMappingTrToEn[slug], locale);
    } else if (locale === 'tr' && slugMappingEnToTr[slug]) {
      post = getPostBySlug(slugMappingEnToTr[slug], locale);
    }
  }

  if (!post) return { title: 'Post Not Found' };

  const baseUrl = 'https://tonguckaracay.com';
  const canonicalUrl = locale === 'tr'
    ? `${baseUrl}/${slug}`
    : `${baseUrl}/en/${slug}`;

  // Resolve sibling slug for hreflang
  // Only output hreflang for an existing mapped translation.
  // Falling back to the same slug in another locale can emit non-existent URLs.
  const trSlug = locale === 'en' ? (slugMappingEnToTr[slug] ?? null) : slug;
  const enSlug = locale === 'tr' ? (slugMappingTrToEn[slug] ?? null) : slug;

  const languages: Record<string, string> = {};
  if (trSlug) languages['tr'] = `${baseUrl}/${trSlug}`;
  if (enSlug) languages['en'] = `${baseUrl}/en/${enSlug}`;
  // x-default points to EN when available, otherwise canonical
  languages['x-default'] = enSlug ? `${baseUrl}/en/${enSlug}` : canonicalUrl;

  return {
    title: pageTitle(post.seoTitle || post.title),
    description: post.description,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updatedDate,
      authors: ['Tonguç Karaçay'],
      images: [post.image],
      url: canonicalUrl,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [post.image],
    },
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
  };
}

export default async function BlogPostPage({ params: { locale, slug } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations('blog');

  let post = getPostBySlug(slug, locale);

  if (!post) {
    if (locale === 'en' && slugMappingTrToEn[slug]) {
      redirect(`/en/${slugMappingTrToEn[slug]}`);
    } else if (locale === 'tr' && slugMappingEnToTr[slug]) {
      redirect(`/${slugMappingEnToTr[slug]}`);
    }
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug, locale, 6);
  const relatedSlugs = new Set([slug, ...relatedPosts.map(p => p.slug)]);
  const latestPosts = getAllPosts(locale)
    .filter(p => !relatedSlugs.has(p.slug))
    .slice(0, 3);

  const headings = extractHeadings(post.content);
  const formatDate = (value: string) => new Date(value).toLocaleDateString(
    locale === 'tr' ? 'tr-TR' : 'en-US',
    { day: 'numeric', month: 'long', year: 'numeric' }
  );

  const blogPath = locale === 'tr' ? '/blog' : '/en/blog';
  const citations = sourceLinks(post.content);
  const datasets = articleDatasets(post.content, `https://tonguckaracay.com${locale === 'tr' ? '' : '/en'}/${post.slug}`);
  const cover = post.image.startsWith('/') ? `https://tonguckaracay.com${post.image}` : post.image;

  return (
    <article className="pb-12 pt-24 md:pb-20 md:pt-28">
      <ReadingProgress />

      {/* BlogPosting Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.description,
        "image": [cover, ...contentImages(post.content)],
        ...(post.about && { "about": post.about.map(schemaThing) }),
        ...(post.mentions && { "mentions": post.mentions.map(schemaThing) }),
        ...(citations.length > 0 && { "citation": citations }),
        ...(datasets.length > 0 && { "hasPart": datasets }),
        "author": authorSchema,
        "inLanguage": locale,
        "publisher": {
          "@type": "Organization",
          "@id": "https://tonguckaracay.com/#organization",
          "name": "Tonguç Karaçay",
          "logo": { "@type": "ImageObject", "url": "https://tonguckaracay.com/logo.png" }
        },
        "datePublished": post.date,
        "dateModified": post.updatedDate || post.date,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": locale === 'tr'
            ? `https://tonguckaracay.com/${post.slug}`
            : `https://tonguckaracay.com/en/${post.slug}`
        }
      }) }} />

      {post.faq && post.faq.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": post.faq.map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": { "@type": "Answer", "text": stripLinks(item.answer) }
          }))
        }) }} />
      )}

      {/* BreadcrumbList Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem", "position": 1,
            "name": locale === 'tr' ? 'Ana Sayfa' : 'Home',
            "item": locale === 'tr' ? 'https://tonguckaracay.com' : 'https://tonguckaracay.com/en'
          },
          {
            "@type": "ListItem", "position": 2,
            "name": "Blog",
            "item": locale === 'tr' ? 'https://tonguckaracay.com/blog' : 'https://tonguckaracay.com/en/blog'
          },
          {
            "@type": "ListItem", "position": 3,
            "name": post.title,
            "item": locale === 'tr'
              ? `https://tonguckaracay.com/${post.slug}`
              : `https://tonguckaracay.com/en/${post.slug}`
          }
        ]
      }) }} />

      <div className="container-custom">
        {/* Görünen yol, yukarıdaki BreadcrumbList şemasıyla aynı üç adımı gösterir. */}
        <nav aria-label={locale === 'tr' ? 'Sayfa yolu' : 'Breadcrumb'} className="mb-5 text-sm text-ink-muted md:mb-8">
          <ol className="flex min-w-0 items-center gap-1.5">
            <li className="shrink-0">
              <Link href={locale === 'tr' ? '/' : '/en'} className="link-draw hover:text-ink">{locale === 'tr' ? 'Ana Sayfa' : 'Home'}</Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
            <li className="shrink-0">
              <Link href={blogPath} className="link-draw hover:text-ink">Blog</Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
            <li aria-current="page" className="truncate text-ink-body">{post.title}</li>
          </ol>
        </nav>

        <header className="max-w-3xl mx-auto md:text-center mb-7 md:mb-12">
          <div className="flex items-center justify-start gap-4 mb-3 flex-wrap md:mb-6">
            <span className="flex items-center gap-1 text-sm text-ink-muted">
              <Calendar className="w-4 h-4" /><time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            {post.updatedDate && (
              <span className="text-sm text-ink-muted">
                {locale === 'tr' ? 'Güncellendi: ' : 'Updated: '}
                <time dateTime={post.updatedDate}>{formatDate(post.updatedDate)}</time>
              </span>
            )}
            <span className="flex items-center gap-1 text-sm text-ink-muted">
              <Clock className="w-4 h-4" />{post.readTime}
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-ink mb-4 leading-tight md:mb-6">
            {post.title}
          </h1>
          <p className="text-lg text-ink-body">{post.lead || post.description}</p>
        </header>

        <div className="max-w-4xl mx-auto mb-6 md:mb-12">
          <div className="aspect-video rounded-md overflow-hidden border border-line">
            <BlogImage
              src={post.image}
              alt={post.imageAlt || post.title}
              className="w-full h-full object-cover"
              sizes="(min-width: 960px) 896px, calc(100vw - 2rem)"
              priority
            />
          </div>
        </div>

        <div className="flex gap-12 justify-center">
          <div className="w-full max-w-3xl min-w-0">
            {/* Bölümleri katlanan yazıda telefonda başlıklar zaten içindekiler listesidir. */}
            <div className={`mb-6 md:mb-8 xl:hidden ${headings.filter((h) => h.level === 2).length >= 4 ? "hidden md:block" : ""}`}>
              <TableOfContents headings={headings} locale={locale} variant="mobile" />
            </div>
            <div className="prose prose-lg max-w-none">
              <MarkdownRenderer content={post.content} locale={locale} />
            </div>
            <div className="mt-8 pt-5 border-t border-line md:mt-12 md:pt-8">
              <div className="flex items-center gap-2 flex-wrap">
                <Hash className="w-4 h-4 text-ink-muted" />
                {post.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-panel border border-line rounded-full text-sm text-ink-body">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 p-4 bg-panel md:mt-12 md:p-6 border border-line rounded-md">
              <div className="flex items-center gap-4">
                <img src="/tonguc-karacay.jpg" alt="Tonguç Karaçay" className="w-16 h-16 rounded-full object-cover" width={64} height={64} />
                <div>
                  <p className="font-display font-semibold text-ink">{author.name}</p>
                  <p className="text-sm text-ink-muted">
                    {author.jobTitle} | {locale === 'tr' ? '26+ Yıl Deneyim' : '26+ Years Experience'}
                  </p>
                  <p className="mt-1 text-sm text-ink-body">{locale === 'tr' ? author.bio.tr : author.bio.en}</p>
                </div>
              </div>
            </div>
            {post.faq && post.faq.length > 0 && (
              <FAQ
                items={post.faq}
                title={locale === 'tr' ? 'Sıkça Sorulan Sorular' : 'Frequently Asked Questions'}
              />
            )}
          </div>
          <div className="hidden xl:block">
            <TableOfContents headings={headings} locale={locale} variant="desktop" />
          </div>
        </div>

        {relatedPosts.length >= 2 && (
          <div className="max-w-5xl mx-auto mt-12 md:mt-20">
            <h2 className="font-display text-2xl font-bold text-ink mb-5 md:mb-8 md:text-center">{t('relatedPosts')}</h2>
            <div className="grid md:grid-cols-3 gap-3 md:gap-6">
              {relatedPosts.slice(0, 3).map((relatedPost) => (
                <Link
                  key={relatedPost.slug}
                  href={locale === 'tr' ? `/${relatedPost.slug}` : `/en/${relatedPost.slug}`}
                  className="group flex bg-panel/50 border md:block border-line rounded-md overflow-hidden hover:border-accent-500/50 transition-colors"
                >
                  <div className="relative w-[34%] shrink-0 overflow-hidden md:aspect-video md:w-auto">
                    <BlogImage
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="absolute inset-0 w-full h-full object-cover img-zoom"
                      sizes="(min-width: 1024px) 330px, (min-width: 768px) 33vw, 34vw"
                    />
                  </div>
                  <div className="min-w-0 flex-1 p-3.5 md:p-4">
                    <span className="text-xs text-accent-ink uppercase tracking-wider">{relatedPost.category}</span>
                    <h3 className="font-display font-semibold text-ink mt-1 line-clamp-3 text-[15px] leading-snug md:mt-2 md:line-clamp-2 md:text-base md:leading-normal">
                      <span className="link-draw">{relatedPost.title}</span>
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-7 pt-6 border-t border-line grid md:mt-10 md:pt-8 md:grid-cols-2 gap-x-10 gap-y-6 md:gap-y-8">
              {[
                { title: locale === 'tr' ? 'Benzer Yazılar' : 'More on This Topic', posts: relatedPosts.slice(3) },
                { title: locale === 'tr' ? 'Son Yazılar' : 'Latest Posts', posts: latestPosts },
              ].filter((list) => list.posts.length > 0).map((list) => (
                <div key={list.title}>
                  <MobileFold title={list.title} titleClass="text-base font-semibold text-ink md:mb-4">
                  <ul className="space-y-2">
                    {list.posts.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={locale === 'tr' ? `/${p.slug}` : `/en/${p.slug}`}
                          className="block py-2 border-b border-line/50 group"
                        >
                          <span className="text-sm text-ink-body group-hover:text-ink transition-colors line-clamp-2">{p.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  </MobileFold>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
    }
