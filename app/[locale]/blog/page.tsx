import { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Calendar, Clock, ArrowUpRight, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { getAllPosts, isLabPost, BlogPost } from '@/lib/blog-utils';
import BlogImage from '@/components/BlogImage';
import { pageTitle } from '@/lib/seo-title';

type Locale = 'tr' | 'en';

const POSTS_PER_PAGE = 12;

type Props = {
  params: { locale: Locale };
  searchParams: { page?: string; bolum?: string; section?: string };
};

// Varsayılan görünüm TÜM yazılar (en yeni en üstte). "İşletmeler İçin" ve "AI Lab" sadece filtre sekmeleri —
// yeni yazılar (çoğu AI) varsayılan listeden asla düşmemeli.
type View = 'all' | 'business' | 'lab';
const sectionParam = (locale: Locale) => (locale === 'tr' ? 'bolum' : 'section');
const businessValue = (locale: Locale) => (locale === 'tr' ? 'isletme' : 'business');
const getView = (locale: Locale, sp: Props['searchParams']): View => {
  const v = locale === 'tr' ? sp.bolum : sp.section;
  if (v === 'lab') return 'lab';
  if (v === businessValue(locale)) return 'business';
  return 'all';
};
const viewQuery = (locale: Locale, view: View) =>
  view === 'all' ? '' : `${sectionParam(locale)}=${view === 'lab' ? 'lab' : businessValue(locale)}`;
const withQuery = (path: string, query: string, page = 1) => {
  const parts = [query, page > 1 ? `page=${page}` : ''].filter(Boolean);
  return parts.length ? `${path}?${parts.join('&')}` : path;
};
const postsFor = (locale: Locale, view: View) => {
  const all = getAllPosts(locale);
  if (view === 'all') return all;
  return all.filter((p) => isLabPost(p) === (view === 'lab'));
};

export async function generateMetadata({ params: { locale }, searchParams }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'blog' });
  const view = getView(locale, searchParams);
  const lab = view === 'lab';
  const currentPage = Math.max(1, parseInt(searchParams.page || '1', 10));
  const root = locale === 'tr' ? 'https://tonguckaracay.com/blog' : 'https://tonguckaracay.com/en/blog';
  const canonical = withQuery(root, viewQuery(locale, view), currentPage);
  // 2. sayfadan itibaren title ve description sayfa numarası taşır; yoksa hepsi aynı metni tekrarlar.
  const pageLabel = currentPage > 1 ? (locale === 'tr' ? `Sayfa ${currentPage}` : `Page ${currentPage}`) : '';

  return {
    title: pageTitle([
      lab
        ? (locale === 'tr' ? 'AI Lab: Yapay Zeka Modelleri, API ve MCP' : 'AI Lab: AI Models, API Costs and MCP')
        : (locale === 'tr' ? 'Yapay Zeka, GEO, UX/UI ve SEO Blogu' : 'AI Automation, GEO, UX/UI & SEO Blog'),
      pageLabel,
    ].filter(Boolean).join(' - ')),
    // "İşletmeler İçin" filtresi ana listenin alt kümesi; yazılar taranmaya devam eder (follow).
    ...(view === 'business' ? { robots: { index: false, follow: true } } : {}),
    description: (pageLabel ? `${pageLabel}: ` : '') + (lab
      ? (locale === 'tr'
          ? 'Yapay zeka modelleri, API maliyetleri, MCP ve prompt mühendisliği üzerine teknik notlar ve deneyler.'
          : 'Technical notes and experiments on AI models, API costs, MCP and prompt engineering.')
      : (locale === 'tr'
          ? 'Yapay zeka otomasyonu, GEO (yapay zeka aramaları), UX/UI tasarım ve SEO üzerine uygulamalı rehberler: işletmenizin trafiğini ve gelirini adım adım büyütün.'
          : 'Hands-on guides on AI automation, GEO (AI search), UX/UI design and SEO: step-by-step ways to grow your business traffic and revenue.')),
    alternates: {
      canonical,
      // Pagination and filtered views may contain different sets between
      // locales. Only the unfiltered root listing has a reliable pair.
      ...(view === 'all' && currentPage === 1
        ? {
            languages: {
              tr: 'https://tonguckaracay.com/blog',
              en: 'https://tonguckaracay.com/en/blog',
              'x-default': 'https://tonguckaracay.com/en/blog',
            },
          }
        : {}),
    },
  };
}

export default async function BlogPage({ params: { locale }, searchParams }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations('blog');
  const view = getView(locale, searchParams);
  const lab = view === 'lab';
  const allPosts = postsFor(locale, view);
  const blogRoot = locale === 'tr' ? '/blog' : '/en/blog';
  const tabs = (['all', 'business', 'lab'] as View[]).map((v) => ({
    label: v === 'all' ? (locale === 'tr' ? 'Tümü' : 'All') : v === 'business' ? (locale === 'tr' ? 'İşletmeler İçin' : 'For Businesses') : 'AI Lab',
    href: withQuery(blogRoot, viewQuery(locale, v)),
    active: view === v,
  }));

  // Pagination
  const currentPage = Math.max(1, parseInt(searchParams.page || '1', 10));
  const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = allPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <div className="pb-12 pt-24 md:pb-20 md:pt-28">
      <div className="container-custom">

        {/* Header */}
        <div className="mb-6 md:mb-10">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-ink mb-3 md:mb-4">
            {lab ? 'AI Lab' : t('title')}
          </h1>
          <p className="text-base text-ink-body max-w-2xl md:text-lg">
            {lab
              ? (locale === 'tr'
                  ? 'Modeller, API maliyetleri, MCP ve prompt mühendisliği üzerine teknik notlar ve deneyler.'
                  : 'Technical notes and experiments on models, API costs, MCP and prompt engineering.')
              : t('subtitle')}
          </p>
          <nav className="mt-5 inline-flex gap-1 md:mt-8 rounded-full border border-line bg-panel/60 p-1" aria-label={locale === 'tr' ? 'Blog bölümleri' : 'Blog sections'}>
            {tabs.map((tab) => (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={tab.active ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${tab.active ? 'bg-accent-500 text-primary-950' : 'text-ink-body hover:text-ink'}`}
              >
                {tab.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Featured Post — sadece 1. sayfada */}
        {currentPage === 1 && paginatedPosts.length > 0 && (
          <FeaturedPost post={paginatedPosts[0]} locale={locale} t={t} />
        )}

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {(currentPage === 1 ? paginatedPosts.slice(1) : paginatedPosts).map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} locale={locale} t={t} />
          ))}
        </div>

        {paginatedPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-ink-muted">
              {locale === 'tr' ? 'Henüz yazı bulunmuyor.' : 'No posts found.'}
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination currentPage={currentPage} totalPages={totalPages} locale={locale} query={viewQuery(locale, view)} />
        )}
      </div>
    </div>
  );
}

function FeaturedPost({ post, locale, t }: { post: BlogPost; locale: Locale; t: any }) {
  const blogPath = locale === 'tr' ? `/${post.slug}` : `/en/${post.slug}`;
  const formattedDate = new Date(post.date).toLocaleDateString(
    locale === 'tr' ? 'tr-TR' : 'en-US',
    { day: 'numeric', month: 'long', year: 'numeric' }
  );

  return (
    <Link href={blogPath} className="group block mb-6 md:mb-10">
      <article className="relative rounded-md overflow-hidden border border-line hover:border-accent-500/50 transition-all duration-300 bg-panel/30">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="aspect-video md:aspect-auto md:h-80 overflow-hidden">
            <BlogImage
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover img-zoom"
              sizes="(min-width: 1280px) 620px, (min-width: 768px) 50vw, 80vw"
              priority
            />
          </div>
          {/* Content */}
          <div className="p-5 md:p-10 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2.5 md:mb-4">
              <span className="px-3 py-1 bg-accent-500/20 text-accent-ink text-xs font-semibold rounded-full uppercase tracking-wider">
                {post.category}
              </span>
              <span className="text-xs text-ink-muted flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                {post.readTime}
              </span>
            </div>
            <h2 className="font-display text-xl md:text-3xl font-bold text-ink mb-2.5 md:mb-4 leading-tight">
              <span className="link-draw">{post.title}</span>
            </h2>
            <p className="text-ink-body leading-relaxed mb-4 line-clamp-2 md:mb-6 md:line-clamp-3">
              {post.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-ink-muted flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {formattedDate}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-accent-ink ">
                {t('readMore')} <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

function BlogCard({ post, index, locale, t }: {
  post: BlogPost;
  index: number;
  locale: Locale;
  t: any;
}) {
  const formattedDate = new Date(post.date).toLocaleDateString(
    locale === 'tr' ? 'tr-TR' : 'en-US',
    { day: 'numeric', month: 'long', year: 'numeric' }
  );
  const blogPath = locale === 'tr' ? `/${post.slug}` : `/en/${post.slug}`;

  return (
    <Link href={blogPath}>
      <article
        className="card card-glow group animate-fade-in-up flex overflow-hidden h-full md:block"
        style={{ animationDelay: `${index * 50}ms` }}
      >
        {/* Image */}
        <div className="w-[34%] shrink-0 bg-band relative overflow-hidden md:aspect-video md:w-auto">
          <BlogImage
            src={post.image}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover img-zoom"
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 34vw"
          />
        </div>
        {/* Content */}
        <div className="min-w-0 flex-1 p-3.5 md:p-6">
          <div className="flex items-center gap-3 text-xs text-ink-muted mb-1.5 md:mb-3">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" /> {formattedDate}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" /> {post.readTime}
            </span>
          </div>
          <h2 className="text-[15px] leading-snug font-display font-semibold text-ink line-clamp-3 md:mb-3 md:text-lg md:line-clamp-2">
            <span className="link-draw">{post.title}</span>
          </h2>
          <p className="hidden text-ink-body text-sm leading-relaxed mb-4 md:line-clamp-2">
            {post.description}
          </p>
          <span className="hidden items-center gap-1 text-sm font-medium text-ink-body md:inline-flex">
            {t('readMore')} <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </article>
    </Link>
  );
}

function Pagination({ currentPage, totalPages, locale, query }: {
  currentPage: number;
  totalPages: number;
  locale: Locale;
  query: string;
}) {
  const root = locale === 'tr' ? '/blog' : '/en/blog';
  const getPageUrl = (page: number) => withQuery(root, query, page);
  const pages = [];
  for (let i = 1; i <= totalPages; i++) { pages.push(i); }

  return (
    <nav className="flex items-center justify-center gap-2 mt-8 md:mt-12" aria-label="Pagination">
      {currentPage > 1 ? (
        <Link href={getPageUrl(currentPage - 1)} aria-label={locale === 'tr' ? 'Önceki sayfa' : 'Previous page'} className="flex items-center gap-1 px-3 py-2 text-sm text-ink-body hover:text-ink transition-colors">
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">{locale === 'tr' ? 'Önceki' : 'Previous'}</span>
        </Link>
      ) : (
        <span className="flex items-center gap-1 px-3 py-2 text-sm text-ink-muted cursor-not-allowed" aria-hidden="true">
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">{locale === 'tr' ? 'Önceki' : 'Previous'}</span>
        </span>
      )}
      <div className="flex items-center gap-1">
        {pages.map((page) => (
          <Link key={page} href={getPageUrl(page)} className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${page === currentPage ? 'bg-accent-500 text-primary-950' : 'text-ink-body hover:text-ink hover:bg-panel'}`}>
            {page}
          </Link>
        ))}
      </div>
      {currentPage < totalPages ? (
        <Link href={getPageUrl(currentPage + 1)} aria-label={locale === 'tr' ? 'Sonraki sayfa' : 'Next page'} className="flex items-center gap-1 px-3 py-2 text-sm text-ink-body hover:text-ink transition-colors">
          <span className="hidden sm:inline">{locale === 'tr' ? 'Sonraki' : 'Next'}</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      ) : (
        <span className="flex items-center gap-1 px-3 py-2 text-sm text-ink-muted cursor-not-allowed" aria-hidden="true">
          <span className="hidden sm:inline">{locale === 'tr' ? 'Sonraki' : 'Next'}</span>
          <ChevronRight className="w-4 h-4" />
        </span>
      )}
    </nav>
  );
        }
