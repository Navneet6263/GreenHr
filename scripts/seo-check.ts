// npm run seo:check [-- https://www.greenhr.in]
// Crawls every URL in the sitemap and checks the "one page = one keyword" rule:
//   1. each page has a primary keyword (the first entry of <meta name="keywords">)
//   2. no two pages share a primary keyword (no keyword cannibalisation)
//   3. the title contains the keyword as an exact phrase
//   4. the H1 contains every word of the keyword
//   5. titles and H1s are unique (title / description length is only a warning)
//   6. every page's canonical tag points to itself (on the live site: on this exact host)
//   7. live site only: the other host (www / no www) and http:// redirect here, so Google never sees two copies
// Writes docs/keyword-map.md (page → keyword) when everything passes.
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const base = (process.argv.slice(2).find((arg) => arg.startsWith('http')) || 'http://localhost:3000').replace(/\/$/, '');

const decode = (text: string) => text
  .replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
/** Lower case, punctuation → spaces, so "Geo-fencing" matches "geo fencing". */
const norm = (text: string) => ` ${text.toLowerCase().replace(/[-–—&:·|,()’'?!.]/g, ' ').replace(/\s+/g, ' ').trim()} `;

type Page = { path: string; keyword: string; title: string; h1: string; description: string; canonical: string };
const isLive = !/localhost|127\.0\.0\.1/.test(base);
const trimSlash = (path: string) => path.replace(/\/$/, '') || '/';

async function main(): Promise<number> {
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  const pages: Page[] = [];
  for (const path of paths) {
    const html = await (await fetch(`${base}${path}`)).text();
    const pick = (re: RegExp) => decode(html.match(re)?.[1] ?? '');
    pages.push({
      path,
      keyword: pick(/<meta name="keywords" content="([^"]*)"/).split(',')[0].trim(),
      title: pick(/<title>([^<]*)<\/title>/),
      h1: pick(/<h1[^>]*>([\s\S]*?)<\/h1>/),
      description: pick(/<meta name="description" content="([^"]*)"/),
      canonical: pick(/<link rel="canonical" href="([^"]*)"/),
    });
  }

  const problems: string[] = [];
  const warnings: string[] = [];
  const seen = (key: (page: Page) => string, label: string) => {
    const map = new Map<string, string>();
    for (const page of pages) {
      const value = norm(key(page));
      if (value.trim() && map.has(value)) problems.push(`${label} used twice: "${key(page)}" on ${map.get(value)} and ${page.path}`);
      else map.set(value, page.path);
    }
  };
  seen((page) => page.keyword, 'keyword');
  seen((page) => page.title, 'title');
  seen((page) => page.h1, 'H1');

  for (const page of pages) {
    if (!page.keyword) { problems.push(`${page.path}: no primary keyword (meta keywords)`); continue; }
    if (!norm(page.title).includes(norm(page.keyword))) problems.push(`${page.path}: title "${page.title}" does not contain "${page.keyword}"`);
    const h1 = norm(page.h1);
    const missing = norm(page.keyword).trim().split(' ').filter((word) => !h1.includes(word));
    if (missing.length) problems.push(`${page.path}: H1 "${page.h1}" is missing "${missing.join(' ')}" from "${page.keyword}"`);
    if (!page.canonical) problems.push(`${page.path}: no canonical tag`);
    else {
      const canonical = new URL(page.canonical);
      if (trimSlash(canonical.pathname) !== trimSlash(page.path)) problems.push(`${page.path}: canonical points to another page (${page.canonical})`);
      if (isLive && canonical.origin !== new URL(base).origin) problems.push(`${page.path}: canonical host is ${canonical.origin}, site is ${base} (duplicate host)`);
    }
    // Length only affects how much Google shows, not ranking: reported as warnings.
    if (page.title.length > 65) warnings.push(`${page.path}: title is ${page.title.length} characters (Google shows ~60)`);
    if (page.description.length < 70 || page.description.length > 165) warnings.push(`${page.path}: description is ${page.description.length} characters (Google shows ~155)`);
  }

  // www and no-www, or http and https, both serving pages = a duplicate site in Google. Each variant must redirect here.
  if (isLive) {
    const main = new URL(base);
    const other = main.hostname.startsWith('www.') ? main.hostname.slice(4) : `www.${main.hostname}`;
    for (const variant of [`https://${other}/features`, `http://${main.hostname}/features`, `http://${other}/features`]) {
      try {
        let url = variant;
        for (let hop = 0; hop < 3; hop++) {
          const response = await fetch(url, { redirect: 'manual' });
          const next = response.headers.get('location');
          if (response.status < 300 || response.status >= 400 || !next) break;
          if (![301, 308].includes(response.status)) problems.push(`${url} redirects with ${response.status}, should be permanent (301/308)`);
          url = new URL(next, url).toString();
        }
        if (new URL(url).origin !== main.origin) problems.push(`${variant} does not end on ${base} (ends at ${url}): duplicate host`);
      } catch {
        // Host not set up at all (no DNS or certificate): nothing is duplicated there.
      }
    }
  }

  console.log(`\nGreenHR · SEO check · ${base} · ${pages.length} pages\n`);
  if (warnings.length) console.log(`  ${warnings.length} length warning(s), not errors${process.argv.includes('--verbose') ? ':' : '. Add --verbose to list them.'}\n`);
  if (process.argv.includes('--verbose')) { for (const warning of warnings) console.log(`  ! ${warning}`); console.log(''); }
  if (problems.length) {
    for (const problem of problems) console.log(`  ✖ ${problem}`);
    console.log(`\n${problems.length} problem(s).\n`);
    return 1;
  }

  const rows = pages.map((page) => `| \`${page.path}\` | ${page.keyword} | ${page.title.replace(/\|/g, '\\|')} |`);
  const doc = `# Keyword map\n\nOne page = one primary keyword. Generated by \`npm run seo:check\` from the live pages; do not edit by hand.\nA new page must use a keyword that is not in this list, and put it first in its \`keywords\` metadata, in the title and in the H1.\n\n| Page | Primary keyword | Title |\n|---|---|---|\n${rows.join('\n')}\n`;
  await writeFile(join(import.meta.dirname, '..', 'docs', 'keyword-map.md'), doc);
  console.log(`  ✔ ${pages.length} pages, ${pages.length} different keywords. Written docs/keyword-map.md\n`);
  return 0;
}

main().then((code) => process.exit(code), (error) => { console.error(error); process.exit(1); });
