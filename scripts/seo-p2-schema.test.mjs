import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import test from 'node:test';

const localeLayout = readFileSync('app/[locale]/layout.tsx', 'utf8');
const middleware = readFileSync('middleware.ts', 'utf8');
const auditApi = readFileSync('app/[locale]/audit/api/audit/route.ts', 'utf8');
const blogPage = readFileSync('app/[locale]/blog/page.tsx', 'utf8');
const sitemap = readFileSync('app/sitemap.ts', 'utf8');

test('structured data never advertises a nonfunctional blog search', () => {
  assert.doesNotMatch(localeLayout, /\"@type\": \"SearchAction\"|search_term_string|urlTemplate/);
  assert.match(localeLayout, /"@type": "WebSite"/);
  assert.doesNotMatch(blogPage, /searchParams\.q|searchParams\['q'\]/);
});

test('placeholder audit screen and its paid API stay offline in both languages', () => {
  assert.equal(existsSync('app/[locale]/audit/page.tsx'), false);
  assert.match(auditApi, /POST\(req: NextRequest\) \{[^{]*if \(process\.env\.AUDIT_API_ENABLED !== 'true'\) \{\s*return new NextResponse\(null, \{ status: 404 \}\)/);
  assert.match(middleware, /pathname === '\/en\/audit' \|\| pathname\.startsWith\('\/en\/audit\/'\)/);
  assert.doesNotMatch(sitemap, /\${baseUrl}\/audit/);
  assert.doesNotMatch(sitemap, /\${baseUrl}\/en\/audit/);
});
