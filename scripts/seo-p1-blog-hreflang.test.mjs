import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import test from 'node:test';
import matter from 'gray-matter';

const mappingsSource = readFileSync('lib/slug-mappings.ts', 'utf8');
const pairs = [...mappingsSource.matchAll(/^\s*"([^"]+)": "([^"]+)",?$/gm)]
  .map((match) => [match[1], match[2]]);
const trToEn = new Map(pairs);
const enToTr = new Map(pairs.map(([tr, en]) => [en, tr]));

// Öbür dildeki eşi birleştirildiği için bilerek tek dilli kalan yazılar (docs/seo/KARARLAR.md, K-17).
const singleLocale = {
  tr: ['en-etkili-dijital-pazarlama-yontemleri'],
  en: ['importance-of-quality-original-content-for-seo'],
};

function posts(locale) {
  const path = `content/blog/${locale}`;
  return new Map(readdirSync(path)
    .filter((name) => name.endsWith('.md'))
    .map((name) => {
      const {data} = matter(readFileSync(`${path}/${name}`, 'utf8'));
      return [data.slug || name.slice(0, -3), data];
    }));
}

test('each TR/EN translation has an existing, reciprocal post', () => {
  const tr = posts('tr');
  const en = posts('en');
  assert.equal(trToEn.size, pairs.length, 'Duplicate Turkish slug key');
  assert.equal(enToTr.size, pairs.length, 'Duplicate English slug target');
  for (const [trSlug, enSlug] of pairs) {
    assert.ok(tr.has(trSlug), `Missing TR post: ${trSlug}`);
    assert.ok(en.has(enSlug), `Missing EN post: ${enSlug}`);
    assert.equal(tr.get(trSlug).translationSlug, enSlug, `Bad TR translation metadata: ${trSlug}`);
    assert.equal(en.get(enSlug).translationSlug, trSlug, `Bad EN translation metadata: ${enSlug}`);
  }
  for (const slug of tr.keys()) assert.ok(trToEn.has(slug) || singleLocale.tr.includes(slug), `Unmapped TR post: ${slug}`);
  for (const slug of en.keys()) assert.ok(enToTr.has(slug) || singleLocale.en.includes(slug), `Unmapped EN post: ${slug}`);
  for (const [locale, all, mapped] of [['tr', tr, trToEn], ['en', en, enToTr]]) {
    for (const slug of singleLocale[locale]) {
      assert.ok(all.has(slug), `Missing single-locale post: ${slug}`);
      assert.ok(!mapped.has(slug), `Single-locale post is mapped: ${slug}`);
      assert.equal(all.get(slug).translationSlug, undefined, `Single-locale post names a translation: ${slug}`);
    }
  }
});

test('blog root listings expose reciprocal locale metadata', () => {
  const blog = readFileSync('app/[locale]/blog/page.tsx', 'utf8');
  assert.match(blog, /view === 'all' && currentPage === 1/);
  assert.match(blog, /tr:\s*'https:\/\/tonguckaracay\.com\/blog'/);
  assert.match(blog, /en:\s*'https:\/\/tonguckaracay\.com\/en\/blog'/);
});

test('unmapped article slugs never become invented hreflang URLs', () => {
  const article = readFileSync('app/[locale]/[slug]/page.tsx', 'utf8');
  assert.match(article, /slugMappingTrToEn\[slug\] \?\? null/);
  assert.match(article, /slugMappingEnToTr\[slug\] \?\? null/);
  assert.doesNotMatch(article, /slugMappingTrToEn\[slug\] \?\? slug/);
  assert.doesNotMatch(article, /slugMappingEnToTr\[slug\] \?\? slug/);
});

test('merged posts redirect every old address form to a live post in one hop', async () => {
  const {default: config} = await import('../next.config.js');
  const rules = await config.redirects();
  const exact = new Map();
  for (const {source, destination} of rules) if (!exact.has(source)) exact.set(source, destination);
  const cases = [
    ['seo-ile-organik-trafigi-artirmanin-yontemleri', '/seo-nedir-nasil-yapilir', '/en/what-is-seo-how-does-it-work'],
    ['how-to-increase-organic-traffic-with-seo', '/en/what-is-seo-how-does-it-work', '/en/what-is-seo-how-does-it-work'],
    ['kaliteli-ve-ozgun-icerigin-seo-icin-onemi', '/icerik-pazarlamasi-ve-seo-optimizasyonu', '/en/importance-of-quality-original-content-for-seo'],
    ['most-effective-digital-marketing-methods', '/en/digital-marketing-strategies-and-tools', '/en/digital-marketing-strategies-and-tools'],
  ];
  const generic = rules.findIndex(({source}) => source.includes(':'));
  for (const [slug, root, en] of cases) {
    for (const prefix of ['', '/blog', '/tr', '/tr/blog']) assert.equal(exact.get(`${prefix}/${slug}`), root);
    for (const prefix of ['/en', '/en/blog']) assert.equal(exact.get(`${prefix}/${slug}`), en);
    assert.ok(rules.findIndex(({source}) => source === `/en/blog/${slug}`) < generic, `${slug}: generic rule wins`);
    for (const destination of [root, en]) {
      assert.ok(!exact.has(destination), `Redirect chain: ${destination}`);
      const locale = destination.startsWith('/en/') ? 'en' : 'tr';
      assert.ok(posts(locale).has(destination.split('/').pop()), `Missing target: ${destination}`);
    }
    for (const locale of ['tr', 'en']) assert.ok(!posts(locale).has(slug), `Merged post still published: ${slug}`);
  }
});
