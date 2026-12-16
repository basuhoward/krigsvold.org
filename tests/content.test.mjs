import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { documents, posts, fellows, positions, briefings, redirects, markdown, plainText } from '../src/lib/content.mjs';
test('every published source collection has a unique route and rendered content',()=>{
  const baseline = [
    [posts, [
      '_posts/2025-02-01-count-of-krigsvold-fellowship-supports-conservation-research.md',
      '_posts/2025-05-01-sheherazade-named-recipient-of-2025-count-of-krigsvold-fellowship.md',
      '_posts/2026-03-01-applications-open-for-2026-count-of-krigsvold-fellowship.md',
      '_posts/2026-05-08-ria-raut-named-recipient-of-2026-count-of-krigsvold-fellowship.md',
      '_posts/2026-10-13-october-antarctic-science-update.md',
      '_posts/2026-11-14-november-antarctic-and-fellowship-update.md',
    ]],
    [fellows, ['_fellows/ria-raut.md', '_fellows/sheherazade.md']],
    [positions, ['_positions/antarctic-observation-is-global-public-infrastructure.md']],
  ];
  for (const [collection, files] of baseline) {
    for (const file of files) assert.ok(collection.some(p => p.file === file), file);
  }
  for (const p of [...posts, ...positions]) assert.ok(Number.isFinite(new Date(p.date).getTime()), p.file);
  for (const f of fellows) assert.ok(Number.isInteger(f.year) && f.year >= 2025, f.file);
  assert.equal(new Set(documents.map(p=>p.route)).size,documents.length);
  for(const p of documents){assert.ok(p.title,p.file);assert.doesNotMatch(p.html,/\{%|\{\{/);if(p.layout!=='home')assert.ok(plainText(p.html).length>10,p.file);}
});
test('explicit legacy post permalinks and privacy redirects remain authoritative',()=>{
  assert.ok(posts.some(p=>p.url==='/2026/05/08/ria-raut-named-recipient-of-2026-count-of-krigsvold-fellowship'));
  for(const path of ['/cookies','/privacy','/privacy-policy','/privacy-notice'])assert.ok(redirects.some(r=>r.from===path&&r.to==='/privacy-and-cookie-notice'));
});
test('privacy headings and the FAQ keep useful anchor identifiers',()=>{
  assert.match(documents.find(p=>p.file==='privacy-notice.md').html,/id="cookie-settings"/);
  assert.match(documents.find(p=>p.file==='faq.html').html,/id="collapse-what-is-krigsvold"/);
});
test('figures retain image paths, captions and links without a template engine',()=>{
  const p=documents.find(p=>p.file==='heraldry.md');assert.match(p.html,/<figcaption/);assert.match(p.html,/primary-logo|assets\/img/);assert.doesNotMatch(p.html,/include figure/);
});
test('the static site consumes exact published core and Astro releases',async()=>{
  const p=JSON.parse(await readFile('package.json','utf8'));
  assert.equal(p.dependencies['@krigsvold/theme'],'2.0.0');assert.equal(p.dependencies['@krigsvold/astro'],'1.0.0');
  assert.match(await readFile('src/layouts/Page.astro','utf8'),/@krigsvold\/astro\/Layout\.astro/);
});

test('briefing index review dates match their canonical source pages', () => {
  for (const briefing of briefings) {
    const page = documents.find(p => p.route === briefing.url);
    assert.ok(page, briefing.url);
    assert.equal(String(briefing.reviewed), String(page.last_reviewed), briefing.url);
  }
});
