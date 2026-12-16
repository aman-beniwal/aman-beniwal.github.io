---
title: 'My AI-written morning newspaper'
label: 'The Daily Cactus'
emoji: '🌵'
summary: 'A personal morning newspaper that writes and publishes itself every day. Code gathers the news from about 96 feeds, two Claude calls pick and write it, and a script adds the links so none can be invented.'
tier: 'featured'
badges: ['Live']
problem: 'I wanted one link each morning with fresh news on what I follow, already sorted, with nothing to scroll.'
built: 'A newspaper that gathers about 96 feeds, picks and writes the stories, and publishes itself every day.'
proof: ['118 editions in 5 months', 'About $0.64 per edition']
versions: 11
span: 'Jun 2026 to now'
links:
  live: 'https://aman-beniwal.github.io/daily-cactus/'
tags: ['AI', 'Automation', 'Product']
status: 'live'
order: 1
date: 2026-06-12
updated: 2026-11-24
hasTileArt: true
bullets: ['A morning paper that writes and publishes itself from sources I chose', 'The AI never writes a link, so it cannot invent one']
---

## Why I built it

**I wanted one link each morning with fresh news on what I follow, already sorted, with nothing to scroll.**
I follow AI, Indian startups, deep tech, climate, the economy, world affairs and science. Keeping up meant many tabs and the same story over and over. News apps show what is popular, not what I follow. So I made a newspaper for one reader. It was also a test of how cheaply an AI editor can run every day on a Claude plan I already pay for.

## What I built

**A morning newsletter that no person writes, made from sources I chose.**
Each day is one "edition", like one issue of a paper. News sites publish "feeds", automatic lists of their newest articles. I follow about 96 of them, grouped into "sections" such as AI or Climate and Energy. Every morning the paper picks around 23 stories out of roughly 1,200, writes a short card for each, and publishes the page. The top section, Undercurrents, shows trends behind the news and tells me when one has come back.

![The top of a Daily Cactus edition: masthead, Undercurrents, front page](/work/daily-cactus-edition.webp)

Three things make it different. The AI never writes a link. A day with no paper is better than a filler paper. And it remembers earlier days, so it can say "4th time in 3 weeks".

## How it works

**Plain code does most of the work. Claude is called twice a day.**

```mermaid
flowchart TB
  A["96 feeds<br/>fetched by code"] --> B["Code shortlists<br/>about 150 stories"]
  B --> C["Editor (Claude)<br/>picks the day's stories"]
  C --> D["Code fetches<br/>the full articles"]
  D --> E["Writer (Claude)<br/>writes the cards"]
  E --> F["Code adds links,<br/>checks, publishes"]
```

It runs on GitHub's free scheduled servers, not on my laptop. Fetching takes about 4 minutes, and the two Claude calls about 4 more. Most mornings the paper is up by about 6:30 IST. It uses my Claude subscription, with no separate API bill.

## How it evolved

**Eleven versions in five months, each one a fix for something I measured or caught going wrong. These six mattered most.**

<ol class="proj-timeline">
<li><span class="proj-tl-when">Jun 2026</span><strong class="proj-tl-name">A Claude routine does everything</strong><p>The first edition went out on 12 June. Then I found every news feed was blocked inside Claude's cloud, so the paper had quietly run on web search alone. I moved fetching to free scheduled code. <em>What it taught me:</em> check what the AI actually did, not what I assumed.</p></li>
<li><span class="proj-tl-when">21 to 24 Jun 2026</span><strong class="proj-tl-name">The 1.5 million token run</strong><p>One run used about 1.5 million tokens. The agent re-sent a huge feed file on every step, then looped. Now code prepares a short list, the model writes one small file, and a script adds the links. <em>What it taught me:</em> the cost sat in the loop around the model, not in the writing.</p></li>
<li><span class="proj-tl-when">Jul 2026</span><strong class="proj-tl-name">Fix what the paper reads</strong><p>Half the candidates were Google redirect links, summaries had no numbers, and each publish rewrote old editions wrongly. I added a link resolver, whole-article text and a rule that published editions never change. <em>What it taught me:</em> a paper is only an archive if yesterday survives.</p></li>
<li><span class="proj-tl-when">23 to 25 Sep 2026</span><strong class="proj-tl-name">The newsroom</strong><p>A month-long audit found the repeat check had been silently off since 27 August: 156 repeated items, one lead used 3 times. I fixed it, then replaced the roaming agent with two plain calls, an editor and a writer. <em>What it taught me:</em> a check that fails silently is worse than none.</p></li>
<li><span class="proj-tl-when">5 Oct 2026</span><strong class="proj-tl-name">Audit and fixes</strong><p>I audited 11 papers and found 18 problems, including the same story twice in one paper. Matching stories by names and numbers took 14 duplicate pairs and 10 repeats to zero in a replay. A usage-limit failure had published a weak backup paper, so backups are gone. <em>What it taught me:</em> no paper beats a filler paper.</p></li>
<li><span class="proj-tl-when">9 to 23 Nov 2026</span><strong class="proj-tl-name">Wider, with memory</strong><p>The paper had gone narrow. On two sampled days every pick matched my interests closely, and civic, health and science stories were skipped. I widened it, moved all the learning to the top, and gave each trend an id so code can count how often it returns. <em>What it taught me:</em> the writer writes words, code does the numbers.</p></li>
</ol>

## How I keep it good

**Most of the quality comes from code that checks the AI, not from asking the AI to be careful.**
The AI writes story ids, and a script puts in each link, image and source. A same-story check removes duplicates inside a paper and repeats from the last 7 days. A grounding check compares each card's numbers and names with its own article. There are 61 automated tests, 30 of them run on every code change. A watchdog checks at 11:13 IST that a paper exists. Alarms open a GitHub issue, and so an email, if the Claude login is rejected, a day's usage spikes, or someone edits the workflow files. A monthly audit checks which feeds still deliver. An editorial standards file says what counts as news and what to reject, such as paid copy.

## Results

**It has run unattended for five months, at about 64 cents a paper.**

<ul class="proj-stats"><li><b>118</b><span>editions in the archive</span></li><li><b>57 of 60</b><span>days published since 25 Sep</span></li><li><b>$0.64</b><span>per edition</span></li><li><b>1,185 to 23</b><span>articles screened to stories</span></li></ul>

<figure class="proj-chart">
  <figcaption>One run used 1.5M tokens in June; a daily edition now uses about 91k.</figcaption>
  <div class="proj-bars">
    <div class="proj-bar" style="--v:100"><span class="proj-bar-label">21 Jun run</span><span class="proj-bar-value">1.5M tokens</span></div>
    <div class="proj-bar" style="--v:6"><span class="proj-bar-label">Average edition</span><span class="proj-bar-value">about 91k tokens</span></div>
  </div>
  <p class="proj-chart-note">Source: June handoff notes; run log of 57 days, 25 Sep to 23 Nov 2026. $0.64 is what a paper would cost at pay-per-use prices.</p>
</figure>

The 3 missed days: 27 Sep, and 12 and 13 Nov, when the editor call failed. By my own rule there was no paper, only an alert. The paper averages 23 stories a day. I checked 667 story links from the last 29 saved days against the saved source list. 651 match exactly. The other 16 are from 20 Nov, when that day's list was overwritten, so I could not check them.

## Still open

**The learning from my votes barely works yet.**
Every card has thumbs up and down. There are 17 votes in total, all up, the last on 28 September. A weekly job should turn votes into notes for the editor, but that notes block is still empty. My own list of current interests steers the paper more than votes do. The grounding check only warns for now. The archive has gaps, mostly July and August. Some outlets block scrapers, so their stories stay thin. If my Claude usage limit is hit, the paper skips the day. It is built for one reader on one personal plan.

## Try it

**You can read today's edition now. A copy you can run yourself is being prepared.**
The live paper is at [aman-beniwal.github.io/daily-cactus](https://aman-beniwal.github.io/daily-cactus/). Use the date picker at the top to read old editions. Running your own needs a GitHub account and a Claude subscription. The code that runs my paper contains my personal settings, so I am preparing a clean public template instead.
