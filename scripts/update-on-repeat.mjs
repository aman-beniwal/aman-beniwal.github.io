// Refresh src/data/on-repeat.json from Aman's public Spotify "On Repeat" playlist.
//
// 16 Dec 2026: the songs were a one-off snapshot (9 Aug 2026) and never changed.
// This runs in the deploy workflow before the build (on every push and once a
// day). No login or API key: it reads the public embed page Spotify serves for
// the playlist, then asks Spotify's public oEmbed endpoint for each album cover.
//
// Fail-soft by design: if Spotify is down or changes its page, the script says
// so and exits 0 without touching the file, so the site still builds with the
// last good list.
//
// Run by hand: node scripts/update-on-repeat.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = new URL('../src/data/on-repeat.json', import.meta.url);
const COUNT = 10;
const UA = { 'User-Agent': 'Mozilla/5.0 (portfolio build; on-repeat refresh)' };

async function main() {
  const current = JSON.parse(readFileSync(FILE, 'utf8'));
  const id = current.source.split('/').pop();

  const page = await (await fetch(`https://open.spotify.com/embed/playlist/${id}`, { headers: UA })).text();
  const m = page.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if (!m) throw new Error('embed page has no track data');
  const tracks = JSON.parse(m[1])?.props?.pageProps?.state?.data?.entity?.trackList;
  if (!Array.isArray(tracks) || tracks.length < 3) throw new Error('track list missing or too short');

  const slides = [];
  for (const t of tracks.slice(0, COUNT)) {
    const trackId = String(t.uri || '').split(':').pop();
    const o = await (await fetch(`https://open.spotify.com/oembed?url=https://open.spotify.com/track/${trackId}`, { headers: UA })).json();
    if (!o?.thumbnail_url) throw new Error(`no cover for ${t.title}`);
    slides.push({
      src: o.thumbnail_url,
      title: String(t.title).trim(),
      subtitle: String(t.subtitle || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim(),
    });
  }

  const same = JSON.stringify(slides) === JSON.stringify(current.slides);
  if (same) return console.log('on-repeat: no change');
  const next = { ...current, updated: new Date().toISOString().slice(0, 10), slides };
  writeFileSync(FILE, JSON.stringify(next, null, 2) + '\n');
  console.log(`on-repeat: updated, ${slides.length} songs, top: ${slides[0].title}`);
}

main().catch((e) => {
  console.warn(`on-repeat: kept the last list (${e.message})`);
  process.exit(0);
});
