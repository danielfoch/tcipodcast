import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const siteEntries = [
  'index.html',
  '404.html',
  'style.css',
  'app.js',
  'data.js',
  'robots.txt',
  'sitemap.xml',
  'assets',
  'blog',
  'episodes',
  'shows',
  'research',
  // Unlisted 2027 sponsor kit. Do not add it to the sitemap, nav, or research index.
  'sponsors',
  // Unlisted merch style guide. Do not add it to the sitemap, nav, or robots.txt.
  'merch-style-guide',
];

const failures = [];
const deckListStart = '<!-- RESEARCH_DECKS_START -->';
const deckListEnd = '<!-- RESEARCH_DECKS_END -->';

function fail(message) {
  failures.push(message);
}

async function walk(dir, { skipJunk = false } = {}) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'dist') continue;
    if (entry.name === '.DS_Store' || entry.name === '__MACOSX') {
      if (!skipJunk) fail(`junk file present: ${path.relative(root, path.join(dir, entry.name))}`);
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full, { skipJunk }));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

function documentUrls(relativePath) {
  const urlPath = `/${relativePath.split(path.sep).join('/')}`;
  if (relativePath === '404.html') {
    return [
      new URL('/404.html', 'https://tci.local'),
      new URL('/this/page/is/missing/', 'https://tci.local'),
    ];
  }
  if (relativePath === 'index.html') {
    return [new URL('/', 'https://tci.local'), new URL('/index.html', 'https://tci.local')];
  }
  if (relativePath.endsWith(`${path.sep}index.html`) || relativePath.endsWith('/index.html')) {
    const directory = urlPath.slice(0, -'index.html'.length);
    return [new URL(directory, 'https://tci.local'), new URL(urlPath, 'https://tci.local')];
  }
  return [new URL(urlPath, 'https://tci.local')];
}

function localPath(url) {
  const pathname = decodeURIComponent(url.pathname);
  if (pathname.endsWith('/')) return `${pathname.slice(1)}index.html`;
  return pathname.slice(1);
}

async function exists(relativePath, siteRoot = root) {
  try {
    const info = await stat(path.join(siteRoot, relativePath));
    return info.isFile() && info.size > 0;
  } catch {
    return false;
  }
}

async function checkHtml(file, siteRoot = root) {
  const relativePath = path.relative(siteRoot, file);
  const html = await readFile(file, 'utf8');
  const baseMatch = html.match(/<base\s+href="([^"]*)"/i);
  if (!baseMatch) {
    fail(`${relativePath} is missing <base href>`);
    return;
  }
  const attrs = [...html.matchAll(/\s(?:href|src)="([^"]*)"/gi)].map((match) => match[1]);
  for (const documentUrl of documentUrls(relativePath)) {
    let baseUrl;
    try {
      baseUrl = new URL(baseMatch[1], documentUrl);
    } catch {
      fail(`${relativePath} has an invalid base href for ${documentUrl.pathname}`);
      continue;
    }
    for (const attr of attrs) {
      if (!attr || attr.startsWith('#') || attr.startsWith('mailto:') || attr.startsWith('tel:') || attr.startsWith('data:') || attr.startsWith('javascript:')) continue;
      if (/^[a-z][a-z0-9+.-]*:/i.test(attr) || attr.startsWith('//')) continue;
      let resolved;
      try {
        resolved = new URL(attr, baseUrl);
      } catch {
        fail(`${relativePath} has an invalid URL ${attr}`);
        continue;
      }
      if (resolved.origin !== 'https://tci.local') continue;
      const target = localPath(resolved);
      if (!(await exists(target, siteRoot))) {
        fail(`${relativePath} via ${documentUrl.pathname} -> ${attr} missing (${target})`);
      }
    }
  }
}

function decodeHtmlText(value = '') {
  const named = {
    amp: '&', apos: "'", gt: '>', lt: '<', nbsp: ' ', quot: '"',
  };
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code) => {
      if (code[0] === '#') {
        const radix = code[1].toLowerCase() === 'x' ? 16 : 10;
        const digits = radix === 16 ? code.slice(2) : code.slice(1);
        const point = Number.parseInt(digits, radix);
        return Number.isFinite(point) ? String.fromCodePoint(point) : entity;
      }
      return named[code.toLowerCase()] ?? entity;
    })
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanCopy(value = '') {
  return decodeHtmlText(value).replace(/[\u2013\u2014]/g, ':');
}

function escapeHtml(value = '') {
  return cleanCopy(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function metaContent(html, names) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    const key = tag.match(/\b(?:name|property)=["']([^"']+)["']/i)?.[1]?.toLowerCase();
    if (!key || !names.includes(key)) continue;
    const content = tag.match(/\bcontent=["']([^"']*)["']/i)?.[1];
    if (content !== undefined) return content;
  }
  return '';
}

const months = new Map([
  ['jan', 0], ['january', 0], ['feb', 1], ['february', 1], ['mar', 2], ['march', 2],
  ['apr', 3], ['april', 3], ['may', 4], ['jun', 5], ['june', 5], ['jul', 6], ['july', 6],
  ['aug', 7], ['august', 7], ['sep', 8], ['sept', 8], ['september', 8], ['oct', 9],
  ['october', 9], ['nov', 10], ['november', 10], ['dec', 11], ['december', 11],
]);

function deckTimestamp(...values) {
  const text = values.map(cleanCopy).join(' ');
  const iso = text.match(/\b(20\d{2})-(\d{2})-(\d{2})\b/);
  if (iso) return Date.UTC(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
  const dated = text.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\s+(\d{1,2}),\s*(20\d{2})\b/i);
  if (dated) return Date.UTC(Number(dated[3]), months.get(dated[1].toLowerCase()), Number(dated[2]));
  const monthly = text.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\s+(20\d{2})\b/i);
  if (monthly) return Date.UTC(Number(monthly[2]), months.get(monthly[1].toLowerCase()), 1);
  return Number.NEGATIVE_INFINITY;
}

function researchIndexDecks(html) {
  const decks = [];
  for (const [index, match] of [...html.matchAll(/<article class="research-card">([\s\S]*?)<\/article>/gi)].entries()) {
    const card = match[1];
    const slug = card.match(/href=["']research\/([^/"']+)\/(?:index\.html)?["']/i)?.[1];
    if (!slug) continue;
    const eyebrow = card.match(/<span class="eyebrow">([\s\S]*?)<\/span>/i)?.[1] || 'Research deck';
    const title = card.match(/<h3>\s*<a[^>]*>([\s\S]*?)<\/a>\s*<\/h3>/i)?.[1] || slug;
    const description = card.match(/<p>([\s\S]*?)<\/p>/i)?.[1] || 'Open the research deck and supporting charts.';
    decks.push({
      slug,
      eyebrow: cleanCopy(eyebrow),
      title: cleanCopy(title),
      description: cleanCopy(description),
      timestamp: deckTimestamp(eyebrow, slug),
      index,
    });
  }
  return decks;
}

function isPlaceholderDeck(slug, html) {
  if (slug.startsWith('_')) return true;
  if (/location\.replace\s*\(|http-equiv=["']refresh["']/i.test(html)) return true;
  const canonical = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1]
    || html.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i)?.[1];
  const canonicalSlug = canonical?.match(/\/research\/([^/]+)\//)?.[1];
  return Boolean(canonicalSlug && canonicalSlug !== slug);
}

function deckFromPage(slug, html) {
  const rawTitle = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || slug;
  const titleParts = cleanCopy(rawTitle).split(/\s+\|\s+/);
  const title = titleParts.shift() || slug;
  const visibleLabel = html.match(/class=["'][^"']*(?:kicker|eyebrow)[^"']*["'][^>]*>([\s\S]*?)<\/(?:span|p|div)>/i)?.[1] || '';
  const metaDate = metaContent(html, ['article:published_time', 'date', 'datepublished']);
  const timestamp = deckTimestamp(metaDate, visibleLabel, rawTitle, slug);
  const dateLabel = Number.isFinite(timestamp)
    ? new Intl.DateTimeFormat('en-CA', { dateStyle: 'medium', timeZone: 'UTC' }).format(timestamp)
    : '';
  const eyebrow = cleanCopy(visibleLabel) || [titleParts[0] || 'Research deck', dateLabel].filter(Boolean).join(' · ');
  const description = metaContent(html, ['description', 'og:description']) || 'Open the research deck and supporting charts.';
  return { slug, eyebrow, title, description: cleanCopy(description), timestamp };
}

async function collectResearchDecks() {
  const researchRoot = path.join(root, 'research');
  const indexHtml = await readFile(path.join(researchRoot, 'index.html'), 'utf8');
  const indexed = researchIndexDecks(indexHtml);
  const known = new Set(indexed.map((deck) => deck.slug));
  const extras = [];
  for (const entry of await readdir(researchRoot, { withFileTypes: true })) {
    if (!entry.isDirectory() || known.has(entry.name) || entry.name.startsWith('_')) continue;
    const deckFile = path.join(researchRoot, entry.name, 'index.html');
    try {
      const html = await readFile(deckFile, 'utf8');
      if (!isPlaceholderDeck(entry.name, html)) extras.push(deckFromPage(entry.name, html));
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  extras.sort((a, b) => b.timestamp - a.timestamp || a.slug.localeCompare(b.slug));
  const decks = [...indexed];
  for (const deck of extras) {
    const position = decks.findIndex((existing) => deck.timestamp > existing.timestamp);
    if (position === -1) decks.push(deck);
    else decks.splice(position, 0, deck);
  }
  return decks;
}

function renderDeckCards(decks) {
  return decks.map((deck) => `            <article class="article-card" data-research-deck="${escapeHtml(deck.slug)}">
              <span class="eyebrow">${escapeHtml(deck.eyebrow)}</span>
              <h3><a href="research/${escapeHtml(deck.slug)}/">${escapeHtml(deck.title)}</a></h3>
              <p>${escapeHtml(deck.description)}</p>
              <a class="text-button" href="research/${escapeHtml(deck.slug)}/">Open the deck</a>
            </article>`).join('\n');
}

async function generateBlogResearchDecks() {
  const decks = await collectResearchDecks();
  const blogFile = path.join(dist, 'blog', 'index.html');
  const html = await readFile(blogFile, 'utf8');
  const start = html.indexOf(deckListStart);
  const end = html.indexOf(deckListEnd);
  if (start === -1 || end === -1 || end < start) {
    throw new Error('blog/index.html is missing research deck generation markers');
  }
  const generated = `${deckListStart}\n${renderDeckCards(decks)}\n            ${deckListEnd}`;
  const output = `${html.slice(0, start)}${generated}${html.slice(end + deckListEnd.length)}`;
  await writeFile(blogFile, output);
  return decks;
}

async function assertUnlistedDeck(htmlFiles, slug, label) {
  const deckPath = `sponsors/${slug}/index.html`;
  const html = await readFile(path.join(root, deckPath), 'utf8');
  if (!/noindex,\s*nofollow/i.test(html)) fail(`${deckPath} is missing noindex,nofollow`);
  const slideCount = (html.match(/<section class="slide[\s"]/g) || []).length;
  if (slideCount !== 10) fail(`${deckPath} should have 10 slides, found ${slideCount}`);
  if (!html.includes('src="assets/logo.webp"')) fail(`${deckPath} logo must resolve through assets/logo.webp`);
  const vercel = JSON.parse(await readFile(path.join(root, 'vercel.json'), 'utf8'));
  const covered = (vercel.headers || []).some((rule) =>
    String(rule.source).includes(slug) &&
    (rule.headers || []).some((header) => header.key.toLowerCase() === 'x-robots-tag' && /noindex/i.test(header.value))
  );
  const directoryCovered = (vercel.headers || []).some((rule) => rule.source === `/sponsors/${slug}/`);
  if (!covered || !directoryCovered) fail(`vercel.json is missing an X-Robots-Tag noindex header for /sponsors/${slug}/`);
  for (const relative of ['sitemap.xml', 'robots.txt', 'index.html', 'app.js', 'data.js', 'research/index.html']) {
    const text = (await readFile(path.join(root, relative), 'utf8')).toLowerCase();
    if (text.includes(slug.toLowerCase()) || text.includes(label)) {
      fail(`${relative} mentions the unlisted ${label} deck`);
    }
  }
  for (const file of htmlFiles) {
    const relative = path.relative(root, file);
    if (relative === deckPath) continue;
    const text = await readFile(file, 'utf8');
    if (text.includes(slug)) fail(`${relative} links to the unlisted ${label} deck`);
  }
  return html;
}

async function checkHiddenSponsorDeck(htmlFiles) {
  const sponsorsRoot = path.join(root, 'sponsors');
  const entries = await readdir(sponsorsRoot, { withFileTypes: true });
  const decks = entries.filter((entry) => entry.isDirectory() && entry.name.startsWith('bridgewater-'));
  if (decks.length !== 1) {
    fail(`expected one unlisted Bridgewater deck, found ${decks.length}`);
    return;
  }
  const slug = decks[0].name;
  const deckPath = `sponsors/${slug}/index.html`;
  const html = await assertUnlistedDeck(htmlFiles, slug, 'bridgewater');
  if (!html) return;
  const appleLinks = (html.match(/https:\/\/podcasts\.apple\.com\//g) || []).length;
  const youtubeLinks = (html.match(/https:\/\/www\.youtube\.com\/watch/g) || []).length;
  if (appleLinks !== 10) fail(`${deckPath} should have 10 Apple episode links, found ${appleLinks}`);
  if (youtubeLinks !== 4) fail(`${deckPath} should have 4 YouTube episode links, found ${youtubeLinks}`);
  for (const phrase of [
    'TCI internal estimate',
    'Not from analytics',
    'One week of data',
    'Spotify listeners only',
    'Older figure',
    'no 90-day or 12-month figure',
    '$35 CAD CPM',
    '$5,000 CAD minimum',
    'Québec is about 30%',
  ]) {
    if (!html.includes(phrase)) fail(`${deckPath} is missing required wording: ${phrase}`);
  }
  if (html.toLowerCase().includes('quietly') || html.includes('\u2014')) {
    fail(`${deckPath} contains disallowed copy`);
  }
  if (/canada'?s\s*#1/i.test(html)) fail(`${deckPath} adds a ranking claim that is not in the deck`);
}

async function checkHiddenCountrywideDeck(htmlFiles) {
  const slug = 'countrywide-723kz3';
  const deckPath = `sponsors/${slug}/index.html`;
  if (!(await exists(deckPath))) {
    fail(`${deckPath} is missing`);
    return;
  }
  const html = await assertUnlistedDeck(htmlFiles, slug, 'countrywide');
  if (!html) return;
  if (!html.includes('https://www.tcipodcast.ca/sponsors/countrywide-723kz3/')) {
    fail(`${deckPath} canonical must stay on the unlisted Countrywide URL`);
  }
}

async function checkHiddenLoonieHourDeck(htmlFiles) {
  const slug = 'loonie-hour-b375b6';
  const deckPath = `sponsors/${slug}/index.html`;
  if (!(await exists(deckPath))) {
    fail(`${deckPath} is missing`);
    return;
  }
  const html = await assertUnlistedDeck(htmlFiles, slug, 'loonie hour');
  if (!html) return;
  if (!html.includes('https://www.tcipodcast.ca/sponsors/loonie-hour-b375b6/')) {
    fail(`${deckPath} canonical must stay on the unlisted Loonie Hour URL`);
  }
  if (!html.includes('data-calc') || !html.includes('data-out="grossEp"') || !html.includes('data-out="grossMo"') || !html.includes('data-out="grossYr"')) {
    fail(`${deckPath} is missing the revenue calculator`);
  }
  const script = await readFile(path.join(root, `sponsors/${slug}/deck.js`), 'utf8');
  if (!script.includes('data-calc') || !script.includes('grossEp')) {
    fail(`sponsors/${slug}/deck.js is missing the revenue calculator`);
  }
}

async function checkSitemap() {
  const xml = await readFile(path.join(root, 'sitemap.xml'), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (locs.length === 0) fail('sitemap.xml has no URLs');
  for (const loc of locs) {
    const url = new URL(loc);
    const target = localPath(url);
    if (!(await exists(target))) fail(`sitemap entry missing: ${loc}`);
  }
}

const files = await walk(root);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
for (const file of htmlFiles) await checkHtml(file);
await checkSitemap();
await checkHiddenSponsorDeck(htmlFiles);
await checkHiddenCountrywideDeck(htmlFiles);
await checkHiddenLoonieHourDeck(htmlFiles);

for (const required of [
  'index.html',
  'style.css',
  'app.js',
  'data.js',
  'shows/canadian-investor/index.html',
  'shows/canadian-real-estate-investor/index.html',
  'shows/canadian-macro-investor/index.html',
  'episodes/index.html',
  'blog/index.html',
  'assets/logo.webp',
  'assets/favicon.png',
]) {
  if (!(await exists(required))) fail(`required file missing: ${required}`);
}

if (failures.length) {
  for (const message of failures) console.error(message);
  process.exit(1);
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const entry of siteEntries) {
  await cp(path.join(root, entry), path.join(dist, entry), { recursive: true });
}

const generatedDecks = await generateBlogResearchDecks();
await checkHtml(path.join(dist, 'blog', 'index.html'), dist);
if (failures.length) {
  for (const message of failures) console.error(message);
  process.exit(1);
}

const published = await walk(dist, { skipJunk: true });
const unexpected = published.filter((file) => {
  const relative = path.relative(dist, file);
  return relative === 'README.md' || relative.startsWith('scripts') || relative === 'vercel.json' || relative === '.gitignore';
});
if (unexpected.length) {
  console.error(unexpected.map((file) => `unexpected published file: ${path.relative(dist, file)}`).join('\n'));
  process.exit(1);
}

console.log(`Static site verified. Published ${published.length} files to dist/ with ${generatedDecks.length} research decks on blog/.`);
