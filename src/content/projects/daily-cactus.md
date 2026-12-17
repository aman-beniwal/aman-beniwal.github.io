---
title: 'My AI newspaper'
label: 'The Daily Cactus'
emoji: '🌵'
summary: 'A personal morning newspaper that writes and publishes itself every day. It reads about 96 news sources, picks the top stories, shows the trends behind them, and learns from my thumbs up and down.'
tier: 'featured'
badges: ['Live']
problem: 'I follow many topics across many news sites, and could not keep up or see the bigger trend.'
built: 'A newspaper that reads about 96 sources, picks the day''s top stories and writes them up every morning.'
problemPoints:
  - 'I follow many topics: AI, Indian startups, deep tech, climate, the economy and more.'
  - 'The news is spread across dozens of sites, so keeping up took a lot of time.'
  - 'Most news is facts. The big takeaway, the trend behind it, was hard to see.'
builtPoints:
  - 'Every morning it reads about 96 news sources and picks about 23 stories out of 1,200.'
  - 'Each story is written simply: a few bullet points, with the key number on top.'
  - '<b>Undercurrents:</b> shows the trends behind the news and remembers them, so it can say "4th time in 3 weeks".'
  - '<b>Learns what I like:</b> a thumbs up or down on any story feeds a weekly note to the AI editor.'
  - '<b>Never makes up a link:</b> the AI only picks and writes. Code adds every link and source.'
techPoints:
  - 'Plain code fetches and filters the news. Claude is called only twice a day: once to pick, once to write.'
versions: 11
span: 'Jun 2026 to now'
links:
  live: 'https://aman-beniwal.github.io/daily-cactus/'
tags: ['AI', 'Automation', 'Product']
status: 'live'
order: 1
date: 2026-06-12
updated: 2026-12-17
hasTileArt: true
bullets: ['A morning paper that writes and publishes itself from sources I chose', 'The AI never writes a link, so it cannot invent one']
tileLine: 'Every morning it reads about 96 news sources I chose and writes me a short paper.'
tilePoints:
  - 'Shows the trends behind the news, across days'
  - 'Learns from my thumbs up and down'
  - 'Never makes up a link: code adds every source'
tileStats:
  - ['96', 'sources']
  - ['118', 'papers so far']
  - ['$0.64', 'a paper']
---

<div class="proj-gallery">
<figure><img src="/work/daily-cactus-edition.webp" alt="The top of a Daily Cactus edition: the masthead, then Undercurrents, the trends behind the day's news, each with a status such as New or Back again" width="800" height="538" loading="lazy" /><figcaption>The top of each paper: Undercurrents, the trends behind the news.</figcaption></figure>
<figure><img src="/work/daily-cactus-front.webp" alt="The Daily Cactus front page: a lead story, then story cards with a photo, a key number, short bullet points, and thumbs up and down buttons" width="813" height="976" loading="lazy" /><figcaption>The front page: each story in a few bullet points, with a thumbs up or down.</figcaption></figure>
</div>

## How it works

<ol class="proj-flow">
<li><b>Fetch</b>Code reads 96 news sources</li>
<li><b>Shortlist</b>Code keeps about 150 stories</li>
<li class="ai"><b>Pick</b>Claude chooses by my interests, votes and past trends</li>
<li><b>Read</b>Code fetches the full articles</li>
<li class="ai"><b>Write</b>Claude writes short bullet-point cards</li>
<li><b>Publish</b>Code adds links, checks and publishes</li>
</ol>
<p class="proj-flow-key"><i></i>Steps done by AI. The rest is plain code.</p>

- Runs every morning on GitHub's free servers, not on my laptop.
- The paper is up by about 6:30 am IST.
- Uses my Claude subscription, so there is no separate bill.
- If a step fails, there is no paper that day. No paper beats a weak one.

## How it evolved

- **Jun 2026:** first paper on 12 June. The news feeds turned out to be blocked, so I moved fetching to plain code.
- **Jun 2026:** one run burned 1.5 million tokens in a loop. Code now prepares a short list first. A paper uses about 91k.
- **Jul 2026:** fixed broken links, added full article text, and made old papers permanent.
- **Sep 2026:** an audit found repeated stories. I fixed the check and split the AI into an editor and a writer.
- **Oct 2026:** removed duplicate stories and stopped weak backup papers.
- **Nov 2026:** widened the topics and added Undercurrents, with memory of past trends.

## Results

<ul class="proj-stats"><li><b>118</b><span>papers in the archive</span></li><li><b>57 of 60</b><span>days published since 25 Sep</span></li><li><b>$0.64</b><span>per paper, at pay-per-use prices</span></li></ul>

## Still open

- The vote learning is new. There are only a few votes so far, so my interest list still steers the paper more.
- Some sites block scrapers, so their stories stay thin.
- It is built for one reader. A clean copy others can run is in progress.

## Try it

Read today's paper at [aman-beniwal.github.io/daily-cactus](https://aman-beniwal.github.io/daily-cactus/). The date picker at the top opens older papers.
