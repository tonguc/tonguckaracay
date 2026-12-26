import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import ts from 'typescript';
import matter from 'gray-matter';

const js = ts.transpileModule(readFileSync('lib/related-posts.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
}).outputText;
const { buildRelatedMap } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);

const LIMIT = 6;
for (const locale of ['tr', 'en']) {
  const dir = `content/blog/${locale}`;
  const posts = readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
    const { data, content } = matter(readFileSync(`${dir}/${f}`, 'utf8'));
    return { slug: data.slug, title: data.title, description: data.description, category: data.category, tags: data.tags ?? [], content };
  });
  const map = buildRelatedMap(posts, LIMIT);
  const inbound = Object.fromEntries(posts.map((p) => [p.slug, 0]));
  for (const { slug } of posts) {
    const related = map.get(slug);
    assert.equal(related.length, LIMIT, `${slug}: ${LIMIT} öneri olmalı`);
    assert.equal(new Set(related).size, LIMIT, `${slug}: tekrar eden öneri`);
    assert.ok(!related.includes(slug), `${slug}: kendini öneriyor`);
    for (const r of related) { assert.ok(r in inbound, `${r}: bilinmeyen yazı`); inbound[r]++; }
  }
  const counts = Object.values(inbound);
  assert.ok(Math.min(...counts) >= LIMIT / 2, `${locale}: az önerilen yazı var (${Math.min(...counts)})`);
  assert.ok(Math.max(...counts) <= LIMIT * 1.5, `${locale}: çok önerilen yazı var (${Math.max(...counts)})`);
  assert.deepEqual([...buildRelatedMap(posts, LIMIT)], [...map], `${locale}: sonuç sabit değil`);
  if (process.argv.includes('--list')) for (const [s, r] of map) console.log(s, '\n   ', r.join('\n    '));
  console.log(`${locale}: ${posts.length} yazı, öneri sayısı ${Math.min(...counts)}–${Math.max(...counts)}`);
}

const one = { slug: 'a', title: 'A', description: '', category: 'X', tags: [], content: '' };
assert.deepEqual([...buildRelatedMap([one], LIMIT)], [['a', []]]);
assert.deepEqual([...buildRelatedMap([], LIMIT)], []);
