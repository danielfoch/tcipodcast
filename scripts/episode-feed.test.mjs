import assert from 'node:assert/strict';
import test from 'node:test';
import { classifyShow, formatDuration, formatFeedDate, loadEpisodes, parseItem, takeItems } from './episode-feed.cjs';

const INVESTOR = 0;
const REAL_ESTATE = 1;

function item({ title, description, pubDate, episode = '682', duration = '3679', type = 'full', audio = 'https://traffic.omny.fm/audio.mp3?utm_source=Podcast&amp;in_playlist=abc' }) {
  return `<item>
    <title>${title}</title>
    <itunes:episodeType>${type}</itunes:episodeType>
    <itunes:episode>${episode}</itunes:episode>
    <description><![CDATA[${description}]]></description>
    <pubDate>${pubDate}</pubDate>
    <guid isPermaLink="false">${episode}-guid</guid>
    <link>https://omny.fm/shows/the-canadian-investor/example</link>
    <enclosure url="${audio}" length="10" type="audio/mpeg" />
    <itunes:duration>${duration}</itunes:duration>
  </item>`;
}

const NOW = new Date('2026-12-07T13:00:00Z');

test('formats durations the way the episode list already does', () => {
  assert.equal(formatDuration('3059'), '50:59');
  assert.equal(formatDuration('3679'), '61:19');
  assert.equal(formatDuration('1:01:19'), '61:19');
  assert.equal(formatDuration('50:59'), '50:59');
});

test('formats the feed date in the site style', () => {
  assert.equal(formatFeedDate(new Date('2026-10-08T09:00:00Z')), '08 Oct 2026');
  assert.equal(formatFeedDate(new Date('2026-12-05T13:00:00Z')), '05 Dec 2026');
});

test('classifies macro episodes without treating the real-estate boilerplate as a show change', () => {
  const boilerplate = 'In this episode of The Canadian Investor Podcast, Simon and Dan talk markets. Want to learn more about Real Estate Investing? Check out the Canadian Real Estate Investor Podcast!';
  assert.deepEqual(classifyShow(INVESTOR, boilerplate), { showIndex: 0, showName: 'The Canadian Investor' });
  assert.deepEqual(
    classifyShow(INVESTOR, 'In this episode of The Canadian Macro Investor, Simon and Dan discuss housing. Later they mention the Canadian Real Estate Investor Podcast.'),
    { showIndex: 2, showName: 'The Canadian Macro Investor' },
  );
  assert.deepEqual(
    classifyShow(INVESTOR, 'In this episode of the Canadian Macro Show, the hosts look at rates.'),
    { showIndex: 2, showName: 'The Canadian Macro Investor' },
  );
  assert.equal(classifyShow(REAL_ESTATE, 'In this episode of The Canadian Macro Investor, ignore this on the real estate feed.').showIndex, 1);
});

test('parses an item, decodes entities, and skips trailers and scheduled episodes', () => {
  const parsed = parseItem(
    item({
      title: 'Banks &amp; Rates',
      description: 'In this episode of The Canadian Investor Podcast, a normal week.',
      pubDate: 'Fri, 04 Dec 2026 10:00:00 +0000',
    }),
    INVESTOR,
    NOW,
  );
  assert.equal(parsed.title, 'Banks & Rates');
  assert.equal(parsed.audio, 'https://traffic.omny.fm/audio.mp3?utm_source=Podcast&in_playlist=abc');
  assert.equal(parsed.date, '04 Dec 2026');
  assert.equal(parsed.episodeNumber, '682');
  assert.equal(parsed.showIndex, 0);

  assert.equal(
    parseItem(item({ title: 'Trailer', description: 'Preview', pubDate: 'Fri, 04 Dec 2026 10:00:00 +0000', type: 'trailer' }), INVESTOR, NOW),
    null,
  );
  assert.equal(
    parseItem(item({ title: 'Tomorrow', description: 'Scheduled', pubDate: 'Tue, 08 Dec 2026 10:00:00 +0000' }), INVESTOR, NOW),
    null,
  );
});

test('stops reading once the recent-item limit is reached', () => {
  const xml = ['one', 'two', 'three'].map((title) => item({ title, description: 'Note', pubDate: 'Fri, 04 Dec 2026 10:00:00 +0000' })).join('');
  const items = [];
  const rest = takeItems(`<rss><channel>${xml}</channel></rss>`, items, 2);
  assert.equal(items.length, 2);
  assert.equal(rest, '');
  assert.match(items[0], /<title>one<\/title>/);
  assert.match(items[1], /<title>two<\/title>/);
});

test('merges both feeds newest first and keeps a split item across chunks', async () => {
  const macro = item({
    title: 'Housing slump',
    description: 'In this episode of The Canadian Macro Investor, rates and housing.',
    pubDate: 'Sat, 05 Dec 2026 13:00:00 +0000',
    episode: '682',
  });
  const older = item({
    title: 'Older investor',
    description: 'In this episode of The Canadian Investor Podcast, an older week.',
    pubDate: 'Thu, 03 Dec 2026 10:00:00 +0000',
    episode: '680',
  });
  const realEstate = item({
    title: 'Immigration and prices',
    description: 'Nick and Dan on immigration.',
    pubDate: 'Fri, 04 Dec 2026 10:00:00 +0000',
    episode: '461',
  });
  const splitAt = macro.indexOf('</item>') - 20;
  const chunks = [macro.slice(0, splitAt), macro.slice(splitAt) + older];

  const feeds = {
    investor: chunks,
    'real-estate': [`<channel>${realEstate}</channel>`],
  };

  function fakeFetch(url) {
    const key = url.includes('1d7b066c') ? 'real-estate' : 'investor';
    const parts = feeds[key];
    let index = 0;
    const body = {
      getReader() {
        return {
          async read() {
            if (index >= parts.length) return { done: true, value: undefined };
            const value = new TextEncoder().encode(parts[index]);
            index += 1;
            return { done: false, value };
          },
          async cancel() {},
        };
      },
    };
    return Promise.resolve({ ok: true, body });
  }

  const episodes = await loadEpisodes({
    fetchImpl: fakeFetch,
    now: NOW,
    perFeed: 10,
    limit: 10,
    feeds: [
      { url: 'https://example.test/investor.rss', showIndex: 0 },
      { url: 'https://example.test/1d7b066c/real-estate.rss', showIndex: 1 },
    ],
  });

  assert.deepEqual(
    episodes.map((episode) => [episode.episodeNumber, episode.showIndex, episode.title]),
    [
      ['682', 2, 'Housing slump'],
      ['461', 1, 'Immigration and prices'],
      ['680', 0, 'Older investor'],
    ],
  );
});

test('fails when a feed is unavailable instead of returning a partial list', async () => {
  await assert.rejects(
    () => loadEpisodes({
      fetchImpl: async () => ({ ok: false, status: 503, body: null }),
      now: NOW,
      feeds: [{ url: 'https://example.test/investor.rss', showIndex: 0 }],
    }),
    /503/,
  );
});
