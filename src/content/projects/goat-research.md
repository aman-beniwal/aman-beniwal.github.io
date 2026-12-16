---
title: 'An AI research assistant I tested against plain Claude'
label: 'GOAT'
emoji: '🐐'
summary: 'GOAT is a Claude Code research skill that reads sources in full and checks every quote by script. I tested it head to head against plain Claude. It is not finished: it wins on some things and loses on others.'
tier: 'card'
badges: ['In progress', 'Private']
problem: 'AI research reads about ten pages, ranks by Google position, and sounds sure even when it is wrong.'
built: 'A research skill that reads sources in full, checks quotes by script, and ends in a decision.'
proof: ['0 hard errors vs 4 for plain Claude on one test', 'Costs 2x to 18x more and loses on readability']
versions: 2
span: 'Sep 2026 to now'
tags: ['AI', 'Research', 'Evaluation']
status: 'ongoing'
order: 6
date: 2026-09-28
updated: 2026-11-24
hasTileArt: false
bullets: ['Reads every picked source in full; a script checks each quote', 'Tested against plain Claude. Mixed results, shown below']
---

## Why I built it

**Normal AI research stops early and I could not tell when it was wrong.**
It reads about ten pages and ranks by Google position. Podcasts and videos stay hidden behind their titles. My bet: research is only as good as the sources it actually reads.

## What I built

**A Claude Code skill that reads what it picks, checks every quote, and ends in a decision.**
You ask a question. It plans angles, searches many channels, reads each chosen source in full, and writes a short Decision Card: the verdict, what decided it, and what would change it. A second, fresh reviewer attacks the draft before I see it.

## How it works

**Scripts do the checking, not the model.**
A script confirms each quote appears in the fetched page. A gate stops the run if a picked source was never read.

## How it evolved

**Version 1 was automated before I had proved it worked.**
<ol class="proj-timeline">
<li><span class="proj-tl-when">Sep to Nov 2026</span><strong class="proj-tl-name">goat (versions 1 to 5)</strong><p>The first run cost $9.44: helper agents re-read the whole context on every turn and pulled in 571 junk items. One-shot calls and a tighter shortlist cut the same run to $3.52. <em>What it taught me:</em> I had written 600 tests for a design I had not proved.</p></li>
<li><span class="proj-tl-when">16 Nov 2026</span><strong class="proj-tl-name">goat2: start again, smaller</strong><p>One short skill, read in full, decide last. First live run cost $18.62, mostly from my own rate limit blocking searches. <em>What it taught me:</em> fix cost before quality.</p></li>
</ol>

## How I keep it good

**Every test uses a written rubric and a blind judge.**
A model that does not know which answer is which scores both, a script checks the key claims against the cited pages, and I make the final call. Each test is a single question, so the sample is small.

## Results

**So far it wins where evidence is scattered, and plain Claude wins on everything else.**

| Test | What happened | Cost (GOAT / plain) |
|---|---|---|
| Fellowships (fact lookup) | 0 hard errors vs 4. Plain Claude's top pick had no open deadline | $3.52 / $1.73 |
| Two models vs one | Plain Claude better, 27 vs 23 out of 30 | $3.61 / $0.86 |
| goat2 first run | Blind judge 57 vs 54. 9 vs 8 facts correct | $18.62 / $1.04 |

Readability lost in every test I scored.

## Still open

**I have not shown it beats plain Claude once cost is counted.**
goat2 has two fix rounds not started and no re-run since. The cost target is about $5 a run.

## Try it

**It is private for now.**
The code holds personal research questions. I may publish the test write-ups and a sample Decision Card first.
