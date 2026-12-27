import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { buildRelatedMap } from './related-posts';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Yalnızca <title> etiketi için kısa başlık (≤60 karakter); H1 `title` olarak kalır. */
  seoTitle?: string;
  description: string;
  /** H1'in hemen altındaki cevap (2-3 cümle). Yoksa orada `description` görünür. */
  lead?: string;
  date: string;
  /** İçerik gerçekten değiştiğinde. Yazıda, şemada ve site haritasında görünür; sıralama `date`'e göre kalır. */
  updatedDate?: string;
  category: string;
  tags: string[];
  readTime: string;
  image: string;
  /** Kapak görselinin alt metni. Yoksa başlık kullanılır. */
  imageAlt?: string;
  /** Yazı şemasındaki `about` ve `mentions`: konu ve adı geçen ürün/kurumlar (yalnızca metinde geçenler). */
  about?: string[];
  mentions?: string[];
  content: string;
  translationSlug?: string;
  faq?: FAQItem[];
  /** "lab" = teknik AI içerikleri (AI Lab), "business" = işletme odaklı. Frontmatter `section` ile ezilebilir. */
  section?: "lab" | "business";
}

const contentDirectory = path.join(process.cwd(), 'content/blog');

/**
 * Get all blog posts for a specific locale
 */
export function getAllPosts(locale: 'tr' | 'en' = 'tr'): BlogPost[] {
  const postsDirectory = path.join(contentDirectory, locale);
  
  // Check if directory exists
  if (!fs.existsSync(postsDirectory)) {
    console.warn(`Blog directory not found: ${postsDirectory}`);
    return [];
  }
  
  const fileNames = fs.readdirSync(postsDirectory);
  const posts = fileNames
    .filter(fileName => fileName.endsWith('.md'))
    .map(fileName => {
      const filePath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContents);
      
      return {
        slug: data.slug || fileName.replace(/\.md$/, ''),
        title: data.title || '',
        seoTitle: data.seoTitle,
        description: data.description || '',
        date: data.date || '',
        lead: data.lead,
        updatedDate: data.updatedDate,
        category: data.category || '',
        tags: data.tags || [],
        readTime: data.readTime || '',
        image: data.image || '',
        imageAlt: data.imageAlt,
        about: data.about,
        mentions: data.mentions,
        content: content,
        translationSlug: data.translationSlug,
        faq: data.faq || undefined,
        section: data.section,
      } as BlogPost;
    });
  
  // Sort by date (newest first), same date → alphabetical slug
  return posts.sort((a, b) => {
    const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
    return diff !== 0 ? diff : a.slug.localeCompare(b.slug);
  });
}

/**
 * Get a single post by slug
 */
export function getPostBySlug(slug: string, locale: 'tr' | 'en' = 'tr'): BlogPost | undefined {
  const posts = getAllPosts(locale);
  return posts.find(post => post.slug === slug);
}

/**
 * Get featured posts (returns first 6 posts by date)
 */
export function getFeaturedPosts(locale: 'tr' | 'en' = 'tr'): BlogPost[] {
  return getAllPosts(locale).slice(0, 6);
}

/**
 * Get posts by category
 */
export function getPostsByCategory(category: string, locale: 'tr' | 'en' = 'tr'): BlogPost[] {
  return getAllPosts(locale).filter(post => post.category === category);
}

/**
 * Get all unique categories
 */
export function getAllCategories(locale: 'tr' | 'en' = 'tr'): string[] {
  const posts = getAllPosts(locale);
  const categories = new Set(posts.map(post => post.category));
  return Array.from(categories);
}

/**
 * Get all unique tags
 */
export function getAllTags(locale: 'tr' | 'en' = 'tr'): string[] {
  const posts = getAllPosts(locale);
  const tags = new Set(posts.flatMap(post => post.tags));
  return Array.from(tags);
}

/**
 * Get all slugs for static generation
 */
export function getAllSlugs(locale: 'tr' | 'en' = 'tr'): string[] {
  return getAllPosts(locale).map(post => post.slug);
}

const relatedMaps = new Map<string, Map<string, string[]>>();

/**
 * Konu yakınlığına göre ilgili yazılar, en yakından uzağa (kural: lib/related-posts.ts).
 * Harita tüm yazılar için birlikte hesaplanır; production'da dil başına bir kez.
 */
export function getRelatedPosts(currentSlug: string, locale: 'tr' | 'en' = 'tr', limit: number = 3): BlogPost[] {
  const posts = getAllPosts(locale);
  const key = `${locale}:${limit}`;
  let map = process.env.NODE_ENV === 'production' ? relatedMaps.get(key) : undefined;
  if (!map) {
    map = buildRelatedMap(posts, limit);
    relatedMaps.set(key, map);
  }
  const bySlug = new Map(posts.map(post => [post.slug, post]));
  return (map.get(currentSlug) ?? []).flatMap(slug => bySlug.get(slug) ?? []);
}

/**
 * Get translation slug mapping
 */
export function getSlugMapping(): { trToEn: Record<string, string>; enToTr: Record<string, string> } {
  const trPosts = getAllPosts('tr');
  const enPosts = getAllPosts('en');
  
  const trToEn: Record<string, string> = {};
  const enToTr: Record<string, string> = {};
  
  // Build mapping from TR posts
  trPosts.forEach(post => {
    if (post.translationSlug) {
      trToEn[post.slug] = post.translationSlug;
    }
  });
  
  // Build reverse mapping from EN posts
  enPosts.forEach(post => {
    if (post.translationSlug) {
      enToTr[post.slug] = post.translationSlug;
    }
  });
  
  return { trToEn, enToTr };
}

/**
 * Get translated slug
 */
export function getTranslatedSlug(slug: string, fromLocale: 'tr' | 'en', toLocale: 'tr' | 'en'): string {
  if (fromLocale === toLocale) return slug;
  
  const { trToEn, enToTr } = getSlugMapping();
  
  if (fromLocale === 'tr' && toLocale === 'en') {
    return trToEn[slug] || slug;
  }
  
  if (fromLocale === 'en' && toLocale === 'tr') {
    return enToTr[slug] || slug;
  }
  
  return slug;
}

/**
 * Blog iki bölüm: işletme odaklı içerikler (ana blog) ve teknik AI içerikleri (AI Lab).
 * Frontmatter `section: lab|business` varsa o geçerli; yoksa AI kategorisinde olup
 * başlığı belirli bir model/araç/API'ye odaklanan yazılar Lab sayılır.
 */
const AI_CATEGORIES = ['yapay zeka', 'artificial intelligence', 'ai'];
const LAB_TITLE_RE = /\b(mimo|claude|openai|anthropic|gemini|deepseek|qwen|grok|llama|mistral|kimi|api|token|mcp|prompt|llm|vps|sunucu(m|su)?|server|astra|model(ler|i|leri)?|models?)\b/i;

export function isLabPost(post: Pick<BlogPost, 'category' | 'title' | 'section'>): boolean {
  if (post.section === 'lab') return true;
  if (post.section === 'business') return false;
  return AI_CATEGORIES.includes(post.category.toLowerCase()) && LAB_TITLE_RE.test(post.title);
}
