import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

test('empty news sitemap route is removed and no longer advertised', () => {
  assert.ok(!existsSync('src/pages/news-sitemap.xml.ts'), 'news-sitemap route must be removed');
  const robots = readFileSync('src/pages/robots.txt.ts', 'utf8');
  assert.ok(!robots.includes('news-sitemap'), 'robots route must not advertise the news sitemap');
  assert.ok(robots.includes('sitemap-index.xml'), 'normal sitemaps stay advertised');
});
