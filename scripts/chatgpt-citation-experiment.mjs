// ChatGPT kaynak deneyi: kayıtları denetler ve özet tabloları yazar.
// Kullanım: node scripts/chatgpt-citation-experiment.mjs [klasör]
// Tanımlar: docs/seo/2026-12-chatgpt-kaynak-deneyi.md (yöntem değişirse ikisi birlikte değişir).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export const PAGE_TYPES = ['official', 'vendor', 'agency', 'publisher', 'research', 'community', 'directory', 'other'];
const STATUSES = ['completed', 'refused', 'technical_error'];
const SITE = 'tonguckaracay.com';
const TRACKING = /^(utm_.*|gclid|fbclid|msclkid|srsltid|ref|source)$/i;

export function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  const src = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((v) => v !== ''));
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? '').trim()])));
}

/** Takip parametreleri ve # parçası silinir; www ve sondaki / birleştirilmez. */
export function canonicalUrl(raw) {
  const u = new URL(raw);
  u.hash = '';
  for (const k of [...u.searchParams.keys()]) if (TRACKING.test(k)) u.searchParams.delete(k);
  return u.toString();
}

/** Site düzeyi: baştaki www. atılır, diğer alt alan adları ayrı site sayılır. */
export const siteOf = (raw) => new URL(raw).hostname.replace(/^www\./, '');

/** Google sorgusu alınamadıysa tek satır yazılır: position = technical_error, url boş. */
const failed = (g) => g.position === 'technical_error';
const isOwn = (site) => site === SITE || site.endsWith(`.${SITE}`);
const filled = (v) => v !== undefined && v !== '';
const validUrl = (v) => { try { return /^https?:$/.test(new URL(v).protocol); } catch { return false; } };

export function validate({ questions, runs, sources, google }) {
  const errors = [];
  const ids = new Set(questions.map((q) => q.question_id));
  const types = new Map();
  for (const q of questions) for (const n of ['1', '2', '3']) {
    const id = `${q.question_id}/${n}`;
    const found = runs.filter((r) => r.question_id === q.question_id && r.run === n);
    if (found.length !== 1) { errors.push(`${id}: ${found.length} kayıt var, 1 olmalı`); continue; }
    const r = found[0];
    if (!STATUSES.includes(r.status)) { errors.push(`${id}: status boş ya da geçersiz`); continue; }
    if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d)?Z$/.test(r.time_utc)) errors.push(`${id}: time_utc eksik`);
    const own = sources.filter((s) => s.question_id === q.question_id && s.run === n);
    if (r.status !== 'completed') {
      if (own.length) errors.push(`${id}: cevap yok ama kaynak satırı var`);
      continue;
    }
    if (!['yes', 'no', 'unknown'].includes(r.search_shown)) errors.push(`${id}: search_shown yes / no / unknown olmalı`);
    if (!['yes', 'no'].includes(r.site_named)) errors.push(`${id}: site_named yes / no olmalı`);
    if (!filled(r.source_count) || Number(r.source_count) !== own.length) errors.push(`${id}: source_count ${r.source_count || 'boş'}, kayıtlı adres ${own.length}`);
  }
  for (const r of runs) if (!ids.has(r.question_id) || !['1', '2', '3'].includes(r.run)) errors.push(`runs: bilinmeyen kayıt ${r.question_id}/${r.run}`);
  for (const s of sources) {
    const id = `${s.question_id}/${s.run}`;
    if (!ids.has(s.question_id) || !['1', '2', '3'].includes(s.run)) errors.push(`sources: bilinmeyen kayıt ${id}`);
    if (!validUrl(s.url)) { errors.push(`${id}: geçersiz adres "${s.url}"`); continue; }
    if (!PAGE_TYPES.includes(s.page_type)) errors.push(`${id}: page_type geçersiz (${s.url})`);
    const key = canonicalUrl(s.url);
    if (types.has(key) && types.get(key) !== s.page_type) errors.push(`${key}: iki farklı page_type`);
    types.set(key, s.page_type);
  }
  for (const q of questions) {
    const g = google.filter((x) => x.question_id === q.question_id);
    if (!g.length) errors.push(`${q.question_id}: Google sonucu yok`);
    if (new Set(g.map((x) => x.position)).size !== g.length) errors.push(`${q.question_id}: Google sırası yineleniyor`);
  }
  for (const g of google) {
    if (!ids.has(g.question_id)) errors.push(`google: bilinmeyen soru ${g.question_id}`);
    if (failed(g)) {
      if (filled(g.url) || !filled(g.time_utc) || google.filter((x) => x.question_id === g.question_id).length > 1) errors.push(`google ${g.question_id}: technical_error satırı tek, adressiz ve saatli olmalı`);
      continue;
    }
    if (!validUrl(g.url)) errors.push(`google ${g.question_id}: geçersiz adres "${g.url}"`);
    if (!(Number.isInteger(Number(g.position)) && Number(g.position) >= 1 && Number(g.position) <= 10)) errors.push(`google ${g.question_id}: sıra 1-10 olmalı`);
    if (!filled(g.time_utc)) errors.push(`google ${g.question_id}: time_utc eksik`);
  }
  return errors;
}

const mean = (list) => { const v = list.filter((x) => x !== null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };

export function summarize({ questions, runs, sources, google }) {
  const perQuestion = questions.map((q) => {
    const mine = runs.filter((r) => r.question_id === q.question_id);
    const completed = mine.filter((r) => r.status === 'completed');
    const refused = mine.filter((r) => r.status === 'refused').length;
    const sets = completed.map((r) => {
      const s = sources.filter((x) => x.question_id === q.question_id && x.run === r.run);
      return { run: r, sites: new Set(s.map((x) => siteOf(x.url))), urls: new Set(s.map((x) => canonicalUrl(x.url))) };
    });
    const sites = new Set(sets.flatMap((s) => [...s.sites]));
    const urls = new Set(sets.flatMap((s) => [...s.urls]));
    const g = google.filter((x) => x.question_id === q.question_id && !failed(x));
    const gSites = new Set(g.map((x) => siteOf(x.url)));
    const gUrls = new Set(g.map((x) => canonicalUrl(x.url)));
    const stable = [...sites].filter((d) => sets.every((s) => s.sites.has(d))).length;
    const sharedSites = [...sites].filter((d) => gSites.has(d)).length;
    return {
      id: q.question_id, type: q.type,
      attempts: completed.length + refused, completed: completed.length,
      errors: mine.filter((r) => r.status === 'technical_error').length,
      withSources: sets.filter((s) => s.urls.size).length,
      counts: sets.map((s) => s.urls.size),
      sites: sites.size, stable,
      // Kararlılık yalnızca üç deneme de cevaplandıysa ve en az bir kaynak varsa hesaplanır.
      stability: completed.length === 3 && sites.size ? stable / sites.size : null,
      sharedSites, // Araç Google sonuçlarını yolsuz (yalnızca site) verdiyse aynı sayfa sayılamaz.
      sharedUrls: g.some((x) => new URL(x.url).pathname !== '/') ? [...urls].filter((u) => gUrls.has(u)).length : null, urls: urls.size,
      overlap: sites.size && g.length ? sharedSites / sites.size : null,
      ownCited: sets.filter((s) => [...s.sites].some(isOwn)).length,
      ownNamed: completed.filter((r) => r.site_named === 'yes').length,
    };
  });
  const sum = (k) => perQuestion.reduce((a, q) => a + q[k], 0);
  // Sayfa türü: her denemede her benzersiz adres bir kez sayılır.
  const pageTypes = Object.fromEntries(PAGE_TYPES.map((t) => [t, 0]));
  const seen = new Set();
  for (const s of sources) {
    const key = `${s.question_id}|${s.run}|${canonicalUrl(s.url)}`;
    if (!seen.has(key)) { seen.add(key); pageTypes[s.page_type]++; }
  }
  return {
    perQuestion, pageTypes, citations: seen.size,
    totals: {
      attempts: sum('attempts'), completed: sum('completed'), errors: sum('errors'), withSources: sum('withSources'),
      ownCited: sum('ownCited'), ownNamed: sum('ownNamed'),
      meanStability: mean(perQuestion.map((q) => q.stability)), meanOverlap: mean(perQuestion.map((q) => q.overlap)),
      stabilityQuestions: perQuestion.filter((q) => q.stability !== null).length,
      overlapQuestions: perQuestion.filter((q) => q.overlap !== null).length,
    },
  };
}

const pct = (v) => (v === null ? 'yok' : `%${Math.round(v * 100)}`);

export function report(s) {
  const t = s.totals;
  return [
    '| Soru | Tür | Cevap | Kaynak sayısı | Site | Üçünde de çıkan site | Google ilk 10\'da da olan site | Aynı sayfa |',
    '|---|---|---|---|---|---|---|---|',
    ...s.perQuestion.map((q) => `| ${q.id} | ${q.type} | ${q.completed}/${q.attempts} | ${q.counts.join(', ') || '-'} | ${q.sites} | ${q.stability === null ? 'yok' : `${q.stable} (${pct(q.stability)})`} | ${q.overlap === null ? 'yok' : `${q.sharedSites} (${pct(q.overlap)})`} | ${q.sharedUrls === null ? 'yok' : `${q.sharedUrls}/${q.urls}`} |`),
    '',
    `Cevaplanan: ${t.completed}/${t.attempts} (ayrıca ${t.errors} teknik hata, oranlara girmez)`,
    `Kaynak gösteren cevap: ${t.withSources}/${t.completed}`,
    `Üç denemede de çıkan site payı, soru ortalaması: ${pct(t.meanStability)} (${t.stabilityQuestions} soru)`,
    `Google ilk 10 ile ortak site payı, soru ortalaması: ${pct(t.meanOverlap)} (${t.overlapQuestions} soru)`,
    `${SITE}: kaynak ${t.ownCited}/${t.attempts}, adı geçti ${t.ownNamed}/${t.attempts}`,
    `Sayfa türleri (${s.citations} kaynak): ${Object.entries(s.pageTypes).filter(([, n]) => n).map(([k, n]) => `${k} ${n}`).join(', ') || '-'}`,
  ].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = process.argv[2] ?? 'docs/seo/deney-chatgpt-kaynak';
  const data = Object.fromEntries(['questions', 'runs', 'sources', 'google'].map((n) => [n, parseCsv(readFileSync(join(dir, `${n}.csv`), 'utf8'))]));
  const errors = validate(data);
  if (errors.length) {
    console.error(`Kayıtlar hazır değil, ${errors.length} eksik:\n- ${errors.join('\n- ')}`);
    process.exit(1);
  }
  console.log(report(summarize(data)));
}
