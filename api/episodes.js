const { loadEpisodes } = require('../scripts/episode-feed.cjs');

// The site HTML is a static snapshot. This route reads the public Omny RSS
// feeds on demand so new episodes show up without another deploy.
module.exports = async function handler(_req, res) {
  try {
    const episodes = await loadEpisodes();
    if (!episodes.length) throw new Error('empty feed');
    res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=600');
    res.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400');
    res.status(200).json({ episodes });
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Episode feed failed');
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: 'Episode feed unavailable' });
  }
};
