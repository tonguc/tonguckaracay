import test from 'node:test';
import assert from 'node:assert/strict';
import { canonicalUrl, parseCsv, siteOf, summarize, validate } from './chatgpt-citation-experiment.mjs';

const T = '2026-12-31T10:00:00Z';
const run = (question_id, run, status, n = '') => ({ question_id, run, status, time_utc: T, search_shown: 'yes', source_count: String(n), site_named: 'no' });
const src = (question_id, run, url, page_type = 'publisher') => ({ question_id, run, url, page_type });
const base = () => ({
  questions: [{ question_id: 'Q01', type: 'price' }, { question_id: 'Q02', type: 'definition' }],
  runs: [run('Q01', '1', 'completed', 2), run('Q01', '2', 'completed', 1), run('Q01', '3', 'completed', 2),
    run('Q02', '1', 'completed', 0), run('Q02', '2', 'refused'), run('Q02', '3', 'technical_error')],
  sources: [src('Q01', '1', 'https://www.a.com/x?utm_source=chatgpt.com'), src('Q01', '1', 'https://b.com/'),
    src('Q01', '2', 'https://www.a.com/x#top'), src('Q01', '3', 'https://a.com/y'), src('Q01', '3', 'https://tonguckaracay.com/en/z')],
  google: [{ question_id: 'Q01', position: '1', url: 'https://www.a.com/x', time_utc: T }, { question_id: 'Q02', position: '1', url: 'https://c.com/', time_utc: T }],
});

test('adres ve site kuralları', () => {
  assert.equal(canonicalUrl('https://WWW.A.com/P?id=3&utm_source=x#k'), 'https://www.a.com/P?id=3');
  assert.equal(siteOf('https://www.a.com/'), 'a.com');
  assert.equal(siteOf('https://help.a.com/'), 'help.a.com');
});

test('tırnaklı CSV', () => assert.deepEqual(parseCsv('a,b\n"x, ""y""",2\n'), [{ a: 'x, "y"', b: '2' }]));

test('özet elle hesaplanan değerleri verir', () => {
  const d = base();
  assert.deepEqual(validate(d), []);
  const s = summarize(d);
  const [q1, q2] = s.perQuestion;
  assert.equal(q1.stability, 1 / 3); // a.com üçünde de; b.com ve kendi sitemiz birer kez
  assert.equal(q1.overlap, 1 / 3);
  assert.equal(q1.sharedUrls, 1);
  assert.equal(q2.sharedUrls, null); // Google adresi yalnızca site: aynı sayfa ölçülemez
  assert.equal(q2.stability, null);
  assert.equal(q2.overlap, null);
  assert.equal(s.totals.attempts, 5); // red paydada, teknik hata değil
  assert.equal(s.totals.completed, 4);
  assert.equal(s.totals.ownCited, 1);
  assert.equal(s.citations, 5);
});

test('alınamayan Google sorgusu ortalamaya girmez', () => {
  const d = base();
  d.google[0] = { question_id: 'Q01', position: 'technical_error', url: '', time_utc: T };
  assert.deepEqual(validate(d), []);
  assert.equal(summarize(d).perQuestion[0].overlap, null);
  d.google.push({ question_id: 'Q01', position: '1', url: 'https://a.com/', time_utc: T });
  assert.equal(validate(d).length, 1);
});

test('eksik adres listesi ve saat yakalanır', () => {
  const d = base();
  d.runs[0].source_count = '14';
  d.runs[1].time_utc = '';
  d.google.pop();
  assert.equal(validate(d).length, 3);
});
