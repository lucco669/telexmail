import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import ts from 'typescript';

const root = new URL('../', import.meta.url);
const source = await readFile(new URL('lib/pages.ts', root), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { pages } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
const sitemap = await readFile(new URL('.next/server/app/sitemap.xml.body', root), 'utf8');
const sitemapEntries = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(.*?)<\/url>/gs)];
const sitemapDates = new Map(sitemapEntries.map(([, url, entry]) => [url, entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]]));
assert.equal(sitemapEntries.length, Object.keys(pages).length, 'only public pages in sitemap');
const routes = JSON.parse(await readFile(new URL('.next/routes-manifest.json', root), 'utf8'));
const attributes = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const blocksRobots = /\b(?:noindex|nofollow|none)\b/i;
const robotsHeaders = routes.headers.filter(({ headers }) => headers.some(({ key, value }) => key.toLowerCase() === 'x-robots-tag' && blocksRobots.test(value)));
const titles = new Set();
const descriptions = new Set();
let origin;
let largest = { path: '', bytes: 0 };
const images = new Set();

for (const p of Object.values(pages)) {
  const name = p.path === '/' ? 'index' : p.path.slice(1);
  const html = await readFile(new URL(`.next/server/app/${name}.html`, root), 'utf8');
  const bytes = Buffer.byteLength(html);
  assert.ok(bytes < 600000, `${p.path}: ${bytes} HTML bytes exceed the audit crawler's 600 KB limit`);
  if (bytes > largest.bytes) largest = { path: p.path, bytes };
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, `${p.path}: one H1`);
  const title = [...html.matchAll(/<title>(.*?)<\/title>/g)];
  assert.equal(title.length, 1, `${p.path}: one title`);
  assert.ok(title[0][1] && !titles.has(title[0][1]), `${p.path}: unique nonempty title`);
  titles.add(title[0][1]);
  const tags = [...html.matchAll(/<(?:meta|link)\b[^>]*>/g)].map(([tag]) => attributes(tag));
  const desc = tags.filter((tag) => tag.name === 'description');
  assert.equal(desc.length, 1, `${p.path}: one description`);
  assert.ok(desc[0].content && !descriptions.has(desc[0].content), `${p.path}: unique description`);
  descriptions.add(desc[0].content);
  for (const [key, type] of [['property', 'og:image:alt'], ['name', 'twitter:image:alt']]) {
    const alts = tags.filter((tag) => tag[key] === type);
    assert.equal(alts.length, 1, `${p.path}: one ${type}`);
    assert.ok(alts[0].content?.trim(), `${p.path}: nonempty ${type}`);
  }
  assert.ok(!tags.some((tag) => /^(?:robots|googlebot(?:-news)?|bingbot)$/i.test(tag.name) && blocksRobots.test(tag.content)), `${p.path}: no indexing or link-following restrictions in metadata`);
  const canonical = tags.filter((tag) => tag.rel === 'canonical');
  assert.equal(canonical.length, 1, `${p.path}: one canonical`);
  const url = new URL(canonical[0].href);
  origin ??= url.origin;
  assert.equal(url.origin, origin, `${p.path}: consistent origin`);
  assert.equal(url.pathname, p.path, `${p.path}: self canonical`);
  for (const { regex, has = [], source } of robotsHeaders) {
    if (!new RegExp(regex).test(url.pathname)) continue;
    const otherHost = has.some(({ type, value }) => type === 'host' && value && !new RegExp(`^(?:${value})$`, 'i').test(url.hostname));
    assert.ok(otherHost, `${p.path}: public URL matches restrictive X-Robots-Tag rule ${source}`);
  }
  assert.match(p.lastModified, /^\d{4}-\d{2}-\d{2}$/);
  const date = new Date(p.lastModified);
  assert.equal(date.toISOString().slice(0, 10), p.lastModified, `${p.path}: valid editorial date`);
  assert.equal(sitemapDates.get(url.href), p.lastModified, `${p.path}: sitemap lastmod`);
  assert.ok(routes.headers.some(({ source, headers }) => source === p.path && headers.some(({ key, value }) => key === 'Last-Modified' && value === date.toUTCString())), `${p.path}: Last-Modified header`);
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
  const graph = jsonLd.flatMap(([, json]) => JSON.parse(json)['@graph']);
  const webPage = graph.find((item) => item['@type'] === 'WebPage');
  assert.equal(webPage?.url, url.href, `${p.path}: WebPage URL`);
  assert.equal(webPage?.dateModified, p.lastModified, `${p.path}: WebPage revision date`);
  if (p === pages.home) {
    const org = graph.find((item) => item['@type'] === 'Organization');
    assert.ok(org?.['@id'] && org.name && org.description && org.sameAs?.length && org.logo?.url, 'home: Organization identity');
    const website = graph.find((item) => item['@type'] === 'WebSite');
    assert.equal(website?.publisher?.['@id'], org['@id'], 'home: WebSite links to Organization');
    assert.equal(webPage.isPartOf?.['@id'], website['@id'], 'home: WebPage links to WebSite');
    await access(new URL(`public${new URL(org.logo.url).pathname}`, root));
  } else {
    const breadcrumb = graph.find((item) => item['@id'] === webPage.breadcrumb?.['@id']);
    assert.equal(breadcrumb?.['@type'], 'BreadcrumbList', `${p.path}: WebPage breadcrumb`);
  }
  for (const app of graph.filter((item) => item['@type'] === 'SoftwareApplication')) {
    assert.ok(app.review || app.aggregateRating, `${p.path}: software rich result requires a review or rating`);
  }
  for (const [tag] of html.matchAll(/<(?:img|source)\b[^>]*>/g)) {
    const attr = attributes(tag);
    const isImage = tag.startsWith('<img');
    if (isImage) assert.ok(Object.hasOwn(attr, 'alt'), `${p.path}: image needs an alt attribute (${attr.src})`);
    const urls = [attr.src, ...(attr.srcSet ?? attr.srcset ?? '').split(',').map((part) => part.trim().split(' ')[0])].filter(Boolean);
    for (const src of urls) {
      const image = new URL(src.replaceAll('&amp;', '&'), origin);
      const path = image.pathname === '/_next/image' ? image.searchParams.get('url') : image.pathname;
      if (isImage && src === attr.src && /^\/(?:screens\/|posters\/|history\/(?:teleprinter|night-shift)\.webp$)/.test(path ?? '')) {
        assert.ok(attr.alt.trim(), `${p.path}: missing description for ${path}`);
        assert.ok(Number(attr.width) > 0 && Number(attr.height) > 0, `${p.path}: missing intrinsic dimensions for ${path}`);
      }
      if (['/screens/', '/history/', '/posters/'].some((prefix) => path?.startsWith(prefix))) images.add(path);
    }
  }
  if (p === pages.home) {
    const heroLink = [...html.matchAll(/<a\b[^>]*>/g)].map(([tag]) => attributes(tag))
      .find((attr) => attr['aria-labelledby'] === 'hero-demo-action');
    assert.equal(heroLink?.['aria-describedby'], 'hero-demo-shot', 'home: demo link exposes the inbox description');
    assert.match(html, /<img\b[^>]*\bid="hero-demo-shot"/, 'home: the description points to the poster image');
  }
  if (p.path === '/screenshots') {
    const dialog = html.match(/<dialog\b[^>]*>(.*?)<\/dialog>/s);
    assert.ok(dialog && !/<img\b/.test(dialog[1]), `${p.path}: full-size image waits for the viewer to open`);
    const galleryImages = [...html.matchAll(/<picture\b[^>]*>.*?(<img\b[^>]*>).*?<\/picture>/gs)].map(([, tag]) => attributes(tag));
    const [first, ...thumbnails] = galleryImages;
    assert.ok(first?.src?.startsWith('/posters/') && first.loading === 'eager' && first.fetchPriority === 'high', `${p.path}: first screenshot uses the prebuilt poster`);
    assert.ok(thumbnails.length && thumbnails.every((img) => img.loading === 'lazy'), `${p.path}: remaining screenshots are lazy thumbnails`);
    const galleryButtons = [...html.matchAll(/<button\b[^>]*>/g)].map(([tag]) => attributes(tag))
      .filter((attr) => /^Open .+ screenshot full size$/.test(attr['aria-label'] ?? ''));
    const shotIds = new Set(galleryImages.map((img) => img.id));
    assert.ok(shotIds.size === galleryImages.length && !shotIds.has(undefined), `${p.path}: each thumbnail has a unique ID`);
    assert.deepEqual(galleryButtons.map((button) => button['aria-describedby']), galleryImages.map((img) => img.id), `${p.path}: each gallery button exposes its thumbnail description`);
  }
}

const demo = await readFile(new URL('public/demo-app/index.html', root), 'utf8');
assert.equal([...demo.matchAll(/<h1\b[^>]*>\s*[^<\s][^<]*<\/h1>/g)].length, 1, 'embedded demo has a named H1');
const demoDescriptions = [...demo.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => attributes(tag)).filter((tag) => tag.name === 'description');
assert.equal(demoDescriptions.length, 1, 'embedded demo has one description');
assert.ok(demoDescriptions[0].content?.trim(), 'embedded demo description is nonempty');
for (const [tag] of demo.matchAll(/<img\b[^>]*>/g)) {
  const attr = attributes(tag);
  assert.ok(Object.hasOwn(attr, 'alt'), `embedded demo: image needs an alt attribute (${attr.src})`);
}
assert.match(demo, /<meta name="robots" content="noindex">/, 'embedded demo is noindex');
assert.ok(routes.headers.some(({ source, headers }) => source === '/demo-app/:path*' && headers.some(({ key, value }) => key === 'X-Robots-Tag' && value === 'noindex')), 'embedded demo noindex header');
const { themes } = JSON.parse(await readFile(new URL('lib/themes.json', root), 'utf8'));
for (const { id } of themes) {
  const meta = JSON.parse(await readFile(new URL(`.next/server/app/accessibility/contrast/${id}.json.meta`, root), 'utf8'));
  assert.equal(meta.headers['x-robots-tag'], 'noindex', `${id}: evidence file is noindex`);
}
for (const path of images) await access(new URL(`public${path}`, root));
console.log(`${titles.size} public pages: unique metadata, one H1, self canonicals, revision dates, indexing and JSON-LD verified.`);
console.log(`${themes.length} theme evidence files and the embedded demo: noindex verified. Demo heading and description verified.`);
console.log(`${images.size} original images exist. Page image attributes and social image descriptions verified. Largest HTML: ${largest.path}, ${largest.bytes} bytes (limit 600000).`);
