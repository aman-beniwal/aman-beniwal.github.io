---
title: 'My LinkedIn agent'
label: 'LinkedIn Feed Digest'
emoji: '🔎'
summary: 'A private agent that reads my LinkedIn feed for me, searches LinkedIn and the web for roles, and turns it all into one page: roles and opportunities sorted by fit, the month''s big trends, and short summaries of the posts worth reading.'
tier: 'featured'
badges: ['Private']
problem: 'Good hiring posts show up once in the feed and are gone if I scroll past, so I was scrolling 30 to 40 minutes a day.'
built: 'An agent that reads my feed and searches for roles, then gives me one page of what is worth acting on.'
problemPoints:
  - 'Good hiring posts show up once in the feed. If I scrolled past, they were gone.'
  - 'Keeping up meant about 30 to 40 minutes of scrolling a day.'
  - 'Most of the feed was noise. I wanted to decide from one page, without opening every post.'
builtPoints:
  - '<b>Reads the feed for me:</b> I press Start on my laptop or phone. It scrolls slowly, like a person would, and saves the posts. It never likes, comments or messages anyone.'
  - '<b>Searches too:</b> it also looks for roles through LinkedIn search and the open web, with strict limits on how often.'
  - '<b>Sorts every post:</b> AI marks each one as a role, an opportunity like a fellowship, a post worth reading, or noise. My experience and city rules are applied by code, the same way every time.'
  - '<b>Big picture:</b> once a month it shows what many posts in my feed point to, like a new kind of role opening up. Every post also gets a short summary, so I rarely need to open it.'
  - '<b>Favourite authors:</b> posts from a short list of people I follow closely are flagged, matched by their profile link, not a guess on the name.'
  - '<b>One page to act on:</b> roles stay on the page until I mark them Applied, Saved or Skip, with search and keyboard shortcuts. Every saved post is checked against the real public post.'
versions: 4
span: 'Jul 2026 to now'
links: {}
tags: ['AI', 'Agents', 'Automation']
status: 'ongoing'
order: 1
date: 2026-07-13
updated: 2026-12-18
hasTileArt: true
bullets: ['Reads my LinkedIn feed for me and gives me one page to act on', 'Every saved post is checked against the real one']
tileLine: 'It reads my feed and searches LinkedIn and the web for roles, then gives me one page: roles to act on, the month''s trends and short post summaries.'
tilePoints:
  - 'Reads my feed at a person''s pace; never likes or comments'
  - 'Big picture: the month''s trends, plus a summary of each post'
  - 'Roles sorted by my rules; favourite authors flagged; one page to act on'
tileStats:
  - ['~1,650', 'posts sorted']
  - ['1 in 4', 'make my page']
  - ['5', 'trends a month']
---

<div class="proj-gallery">
<figure><img src="/work/linkedin-digest-chart.webp" alt="The top of the LinkedIn Feed Digest page: 11 scrolls and 508 posts read, 132 worth a look, and a stream chart showing for each scroll how many posts were roles, reads, light posts, ruled out or off-topic" width="830" height="420" loading="lazy" /><figcaption>The digest: what each scroll held, at a glance.</figcaption></figure>
<figure><img src="/work/linkedin-big-picture.webp" alt="The Big picture section for December 2026: a trend that many posts point to, public-interest AI work opening to non-researchers, with the examples behind it" width="816" height="183" loading="lazy" /><figcaption>Big picture: what many posts point to this month.</figcaption></figure>
</div>

## How it works

<ol class="proj-flow">
<li><b>Start</b>I press Start on my laptop or phone</li>
<li><b>Read</b>It scrolls my feed slowly, and searches for roles</li>
<li><b>Check</b>Code matches each post with its public page</li>
<li class="ai"><b>Sort</b>AI sorts each post and writes a short card</li>
<li class="ai"><b>Trends</b>AI finds what many posts point to this month</li>
<li><b>Page</b>One page, updated once a day</li>
</ol>
<p class="proj-flow-key"><i></i>Steps done by AI. The rest is plain code.</p>

- It only reads. Nothing starts on its own, and it stays slow on purpose, because LinkedIn does not like bots.
- **Want your own?** It is private because it holds other people's posts, but [drop me a mail](mailto:beniwalaman2@gmail.com) and I will share a clean copy of the code.

## How it grew

- **Jul 2026:** AI drove my own browser. The first check found 3 of 5 authors wrong, so checking became the core.
- **Sep 2026:** added two search sources and moved my fit rules into code.
- **Oct 2026:** LinkedIn paused search on my account after one fast run. The safety limits went into code the same week.
- **Nov 2026:** became a private browser extension: one click, and every post checked against its public page.
- **Dec 2026:** one monthly page, a link to my job tracker, and a phone version.
