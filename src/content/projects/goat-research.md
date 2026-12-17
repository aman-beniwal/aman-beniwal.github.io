---
title: 'My AI research assistant'
label: 'GOAT'
emoji: '🐐'
summary: 'GOAT is a Claude Code research skill that reads sources in full and checks every quote by script. I tested it against plain Claude. It wins on some things and loses on others.'
tier: 'card'
badges: ['In progress', 'Private']
problem: 'AI research reads about ten pages, trusts Google''s order, and sounds sure even when wrong.'
built: 'A research skill that reads sources in full, checks every quote by script, and ends in a decision.'
problemPoints:
  - 'Normal AI research reads about ten pages and trusts Google''s order.'
  - 'Podcasts and videos stay hidden behind their titles, and I could not tell when it was wrong.'
builtPoints:
  - 'It plans angles, searches many channels and ends in a short Decision Card: the verdict, what decided it, what would change it.'
  - '<b>Reads what it picks:</b> a gate stops the run if a chosen source was never read in full.'
  - '<b>Quotes checked by script:</b> each quote must appear in the fetched page.'
  - '<b>Tested, not assumed:</b> I score it against plain Claude with a blind judge, and publish the losses.'
techPoints:
  - 'Scripts do the checking, not the model. A fresh reviewer attacks each draft before I see it.'
versions: 2
span: 'Sep 2026 to now'
tags: ['AI', 'Research', 'Evaluation']
status: 'ongoing'
order: 6
date: 2026-09-28
updated: 2026-12-17
hasTileArt: false
bullets: ['Reads every picked source in full; a script checks each quote', 'Tested against plain Claude. Mixed results, shown below']
---

## How it evolved

- **Sep to Nov 2026:** five versions. The first run cost $9.44, and fixes brought it to $3.52. I had automated it before proving it worked.
- **Nov 2026:** started again as goat2, one short skill that reads in full and decides last.

## Results

<ul class="proj-stats"><li><b>0 vs 4</b><span>hard errors against plain Claude, one fact test</span></li><li><b>57 vs 54</b><span>blind judge score, goat2 first run</span></li><li><b>2x to 18x</b><span>the cost of plain Claude</span></li></ul>

## Still open

- I have not shown it beats plain Claude once cost is counted. My target is about $5 a run.
- Plain Claude won one test, 27 vs 23 out of 30, and won on readability in every test I scored.
- Each test is one question, so the sample is small.
