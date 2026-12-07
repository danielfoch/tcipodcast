import { loadEpisodes } from '../scripts/episode-feed.mjs';

// The site HTML is a static snapshot. This route reads the public Omny RSS
// feeds on demand so new episodes show up without another deploy.
export default async function handler(_req, res) {
  try {
    const episodes = await loadEpisodes();
    if (!episodes.length) throw new Error('empty feed');
    res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=600');
    res.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400');
    res.status(200).json({ episodes });
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: 'Episode feed unavailable' });
  }
}
