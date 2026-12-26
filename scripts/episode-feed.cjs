// The Canadian Investor and Canadian Real Estate Investor RSS feeds.
// Public Omny playlist URLs already published in the site HTML. No API key.
const FEEDS = [
  {
    url: 'https://www.omnycontent.com/d/playlist/d75d2ff4-a4dd-4a19-bcb1-ad35013dfc83/33a9e70f-55b1-4f79-86a9-ad35013e9672/4ad0a8bc-f5dd-4c63-b6af-ad35013e9680/podcast.rss',
    showIndex: 0,
  },
  {
    url: 'https://www.omnycontent.com/d/playlist/d75d2ff4-a4dd-4a19-bcb1-ad35013dfc83/1d7b066c-9af2-431a-bea7-aecd01493da3/69cdac4f-3b2e-45b4-ae6f-aecd0152873d/podcast.rss',
    showIndex: 1,
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00a0',
  rsquo: '\u2019',
  lsquo: '\u2018',
  rdquo: '\u201d',
  ldquo: '\u201c',
  ndash: '\u2013',
  mdash: '\u2014',
  hellip: '\u2026',
};

function decodeXml(text) {
  return String(text).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, body) => {
    if (body[0] === '#') {
      const hex = body[1] === 'x' || body[1] === 'X';
      const code = hex ? Number.parseInt(body.slice(2), 16) : Number.parseInt(body.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : entity;
    }
    return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, body.toLowerCase())
      ? NAMED_ENTITIES[body.toLowerCase()]
      : entity;
  });
}

function formatFeedDate(date) {
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${day} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

function formatDuration(raw) {
  const value = String(raw ?? '').trim();
  if (/^\d+$/.test(value)) {
    const total = Number(value);
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  }
  const parts = value.split(':').map((part) => Number(part));
  if (parts.length === 3 && parts.every((part) => Number.isFinite(part))) {
    const minutes = parts[0] * 60 + parts[1];
    return `${minutes}:${String(parts[2]).padStart(2, '0')}`;
  }
  if (parts.length === 2 && parts.every((part) => Number.isFinite(part))) {
    return `${parts[0]}:${String(parts[1]).padStart(2, '0')}`;
  }
  return value;
}

function classifyShow(feedShowIndex, description) {
  if (feedShowIndex === 1) {
    return { showIndex: 1, showName: 'The Canadian Real Estate Investor' };
  }
  const opening = String(description).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 500);
  if (/\bcanadian macro (investor|show)\b/i.test(opening)) {
    return { showIndex: 2, showName: 'The Canadian Macro Investor' };
  }
  return { showIndex: 0, showName: 'The Canadian Investor' };
}

function tagText(item, tagName) {
  const match = item.match(new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)</${tagName}>`, 'i'));
  if (!match) return '';
  let value = match[1].trim();
  const cdata = value.match(/^<!\[CDATA\[([\s\S]*)\]\]>$/);
  if (cdata) value = cdata[1];
  return decodeXml(value).trim();
}

function enclosureUrl(item) {
  const match = item.match(/<enclosure\b[^>]*\burl="([^"]+)"/i);
  return match ? decodeXml(match[1]).trim() : '';
}

function parseItem(itemXml, feedShowIndex, now) {
  const episodeType = tagText(itemXml, 'itunes:episodeType').toLowerCase();
  if (episodeType === 'trailer') return null;
  const title = tagText(itemXml, 'title').replace(/\s+/g, ' ').trim();
  const audio = enclosureUrl(itemXml);
  const published = new Date(tagText(itemXml, 'pubDate'));
  if (!title || !audio.startsWith('https://') || Number.isNaN(published.getTime())) return null;
  if (published.getTime() > now.getTime()) return null;
  const sourceUrl = tagText(itemXml, 'link');
  if (!sourceUrl.startsWith('https://')) return null;
  const show = classifyShow(feedShowIndex, tagText(itemXml, 'description'));
  const episodeNumber = tagText(itemXml, 'itunes:episode');
  return {
    title,
    guid: tagText(itemXml, 'guid'),
    audio,
    date: formatFeedDate(published),
    publishedAt: published.toISOString(),
    episodeNumber,
    duration: formatDuration(tagText(itemXml, 'itunes:duration')),
    sourceUrl,
    showIndex: show.showIndex,
    showName: show.showName,
  };
}

// RSS items are newest-first. Keep a partial <item> when it spans chunks, and
// stop once `limit` items are in hand so the full archive is not downloaded.
function takeItems(buffer, items, limit) {
  let rest = buffer;
  while (items.length < limit) {
    const start = rest.indexOf('<item>');
    if (start === -1) return rest.slice(-6);
    const end = rest.indexOf('</item>', start);
    if (end === -1) return rest.slice(start);
    items.push(rest.slice(start, end + '</item>'.length));
    rest = rest.slice(end + '</item>'.length);
  }
  return '';
}

async function readRecentItemXml(response, limit) {
  const items = [];
  if (!response.body || typeof response.body.getReader !== 'function') {
    const text = typeof response.text === 'function' ? await response.text() : '';
    takeItems(text, items, limit);
    return items;
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  try {
    while (items.length < limit) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      buffer = takeItems(buffer, items, limit);
    }
  } finally {
    try {
      await reader.cancel();
    } catch {
      // The body may already be finished.
    }
  }
  return items;
}

async function readFeed(feed, { fetchImpl, now, perFeed, timeoutMs }) {
  const response = await fetchImpl(feed.url, {
    headers: { 'user-agent': 'tcipodcast.ca episode feed', accept: 'application/rss+xml, application/xml, text/xml' },
    redirect: 'follow',
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) {
    throw new Error(`Feed responded ${response.status}`);
  }
  const itemXml = await readRecentItemXml(response, perFeed);
  return itemXml.map((xml) => parseItem(xml, feed.showIndex, now)).filter(Boolean);
}

async function loadEpisodes({
  fetchImpl = globalThis.fetch,
  now = new Date(),
  perFeed = 40,
  limit = 36,
  timeoutMs = 8000,
  feeds = FEEDS,
} = {}) {
  const groups = await Promise.all(feeds.map((feed) => readFeed(feed, { fetchImpl, now, perFeed, timeoutMs })));
  const seen = new Set();
  const episodes = groups
    .flat()
    .filter((episode) => {
      const key = episode.guid || `${episode.showIndex}:${episode.publishedAt}:${episode.title}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0));
  return episodes.slice(0, limit);
}

module.exports = {
  decodeXml,
  formatFeedDate,
  formatDuration,
  classifyShow,
  parseItem,
  takeItems,
  readRecentItemXml,
  loadEpisodes,
};
