import assert from 'node:assert/strict';

const base = process.argv[2];
assert.ok(base, 'Usage: node scripts/check-public-seo.mjs <running web origin>');
const production = 'https://stack-fold-web.vercel.app';

async function read(path, contentType) {
  const response = await fetch(new URL(path, base), {
    redirect: 'error',
    signal: AbortSignal.timeout(15_000),
  });
  assert.equal(response.status, 200, path);
  assert.ok(response.headers.get('content-type')?.includes(contentType), path);
  return response.text();
}

const [home, download, robots, sitemap] = await Promise.all([
  read('/', 'text/html'),
  read('/download', 'text/html'),
  read('/robots.txt', 'text/plain'),
  read('/sitemap.xml', 'xml'),
]);

const title = html => html.match(/<title>([^<]+)<\/title>/)?.[1];
const canonicals = html => [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(([, href]) => new URL(href).href);
assert.match(title(home), /Stackfold.*Map your codebase/);
assert.match(title(download), /Download Stackfold for macOS/);
assert.deepEqual(canonicals(home), [production + '/']);
assert.deepEqual(canonicals(download), [production + '/download']);
assert.ok(robots.toLowerCase().includes(`sitemap: ${production}/sitemap.xml`));
assert.deepEqual(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc),
  [production + '/', production + '/download'],
);
for (const question of [
  'What does Stackfold do?',
  'Which Macs can install the current alpha?',
  'Can I try Stackfold without installing it?',
]) {
  assert.ok(download.includes(`>${question}</dt>`), question);
}
console.log('Stackfold home, download, robots, and sitemap passed public SEO checks.');
