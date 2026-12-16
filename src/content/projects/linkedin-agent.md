---
title: 'A LinkedIn filter that shows me only what is worth reading'
label: 'LinkedIn Agent'
emoji: '🔎'
summary: 'A read-only helper that reads my own LinkedIn feed in my own browser and turns it into one short page of roles to decide on, deadlines and a few ideas worth a look. Private, with the safety design explained.'
tier: 'featured'
badges: ['Private']
problem: 'Good hiring posts show once and vanish, so I scrolled LinkedIn 30 to 40 minutes a day.'
built: 'A read-only helper in my own Chrome that reads my feed and hands me one short decision page.'
proof: ['About 1,200 posts read and ranked', 'Capture down from about 20 to 8 minutes']
versions: 3
span: 'Jul 2026 to now'
tags: ['AI', 'Automation', 'Safety']
status: 'ongoing'
order: 3
date: 2026-07-13
updated: 2026-11-24
hasTileArt: true
bullets:
  - 'Works inside my own Chrome, read-only: it never clicks, likes, comments or opens a profile.'
  - 'Every post is checked against the public page, and the safety limits live in code, not in a note.'
---

## Why I built it

**Hiring posts appear once and vanish, so I spent 30 to 40 minutes a day scrolling to avoid missing one.**

LinkedIn does not show you the same post twice, so I scrolled the whole feed every day (30 to 40 minutes, my own estimate, not measured) and read a lot of noise on the way. I did not want a bigger reading list. I wanted the feed read for me, and a page where I could say yes or no without opening every post.

## What I built

**One click starts a read-only reader in my own browser, and I get a short page of decisions instead of a feed.**

The fair first question: is this a bot breaking LinkedIn's rules? Here is how it is built to stay out of trouble.

- **My own account, my own Chrome, my own connection.** Nothing runs on a server.
- **I start every run by hand.** No schedule.
- **The tab is visible,** and a second click stops it.
- **Read-only.** It scrolls and reads page text. It never clicks in the feed, likes, comments, connects, messages or opens a profile. It does not look at images.
- **Slow and uneven,** like a person: about 9 to 10 minutes for 50 posts, with reading pauses.
- **It stops at any checkpoint.** A login, challenge or block page ends the run.

I will not oversell this. My own planning notes say it technically touches LinkedIn's terms, which ban scripts and bots even when they only read. I kept it as small and careful as I could.

The result is one page: roles to decide on (company, city, years asked, pay if stated), deadlines, the few themes the feed was talking about, and two or three posts worth a comment I write myself.


## How it works

**The reader only reads and saves; the checking and judging happen afterwards, on saved files.**

```mermaid
flowchart TB
  A[I click once] --> B[Reader saves the posts]
  B --> C[Check against the public page]
  C --> D[Claude judges each post]
  D --> E[Code gates remove poor fits]
  E --> F[One decision page]
```

A private Chrome extension saves the posts to a folder on my laptop, then closes its own tab. Code checks each post against the public, logged-out page for author, text, link and age. Claude labels each post (job, opportunity, idea, personal, junk). A last step groups ideas into themes, and a memory step means tomorrow shows only new posts. Fit limits, like a maximum years of experience and a city list, are rules in code, and the page counts what they removed.

## How it evolved

**Four months, three digest designs, one account pause, and a reader I had to rebuild after an audit.**

<ol class="proj-timeline">
  <li><span class="proj-tl-when">Jul 2026</span><strong class="proj-tl-name">Digest v1: cards, driven by Claude</strong><p>Claude drove my Chrome and sorted posts into hiring, insight, people and noise. In early checks 3 of 5 authors were wrong and one link pointed at a neighbouring post. <em>What it taught me:</em> a fix counts only after I open the real post and see the same thing.</p></li>
  <li><span class="proj-tl-when">Aug to Sep 2026</span><strong class="proj-tl-name">Digest v2: three lanes and a table</strong><p>Added logged-in search and a public search that needs no login, and moved to a sortable table. One run judged 443 posts. Four judges answered the same years question four ways, so the fit limits moved into code. <em>What it taught me:</em> a filter you cannot see is a filter you cannot catch when it is wrong.</p></li>
  <li><span class="proj-tl-when">4 Oct 2026</span><strong class="proj-tl-name">The search guard</strong><p>LinkedIn paused search on my account on the 24th page load, 13 minutes in. It came after 19 idle days, at machine pace, with four retries the agent made on its own. I wrote the limits into code. <em>What it taught me:</em> a limit written in a notes file is only a suggestion to the next agent.</p></li>
  <li><span class="proj-tl-when">9 Nov 2026</span><strong class="proj-tl-name">The feed reader becomes a private extension</strong><p>A run took about 20 minutes, mostly Claude retyping code and me moving files by hand. The extension cut capture to 4 to 13 minutes. An audit that day showed the reader was worse than my checks had said, so I rebuilt it.</p></li>
  <li><span class="proj-tl-when">9 Nov 2026</span><strong class="proj-tl-name">Digest v3: a decision page</strong><p>Roles to decide, deadlines, themes and posts to engage with, built for about five minutes. <em>What it taught me:</em> if I still have to read 30 posts, the page has failed.</p></li>
</ol>

## How I keep it good

**The rules that matter live in code, and every post is checked against the public page.**

- **Limits in code.** One search run per 20 hours, 10 searches to start and 16 at most, 45 to 90 seconds of uneven wait between searches, a 72-hour cooldown after any pause, no retries. If a run asks for more, the planner refuses.
- **An audit that embarrassed me.** I checked all 50 posts of two runs by machine, not four by hand. 4 of 49 authors were wrong, and 48 of 50 post bodies ran on into counts and other people's comments. My tests had used made-up posts. They now use copies of real cards, plus a 750-card stress test.
- **Nothing silent.** Any odd event goes to a log and shows on the page. 21 test files run with one command.

## Results

**About 1,200 posts judged across 20 digests, but I have not measured time saved, and logged-in search pays off less than public search.**

<ul class="proj-stats"><li><b>~1,200</b><span>posts judged</span></li><li><b>20</b><span>digests</span></li><li><b>67 + 91</b><span>logged-in page loads + public searches</span></li><li><b>350</b><span>feed posts in 7 runs, Nov</span></li></ul>

<figure class="proj-chart">
  <figcaption>Public search gave about three times as many strong matches as my logged-in search.</figcaption>
  <div class="proj-bars">
    <div class="proj-bar" style="--v:100"><span class="proj-bar-label">Public search</span><span class="proj-bar-value">36% (83 of 232)</span></div>
    <div class="proj-bar" style="--v:36"><span class="proj-bar-label">My feed</span><span class="proj-bar-value">13% (4 of 30)</span></div>
    <div class="proj-bar" style="--v:31"><span class="proj-bar-label">Logged-in search</span><span class="proj-bar-value">11% (13 of 117)</span></div>
  </div>
  <p class="proj-chart-note">Share of posts scoring 5 or more out of 10 for fit. Searches: 4 Oct run. Feed: 15 Sep run, the last before the extension.</p>
</figure>

- **Accuracy.** In the 7 Nov to 22 Nov runs, 282 of 298 comparable posts matched the public page, 1 was corrected, 15 could not be checked.
- **Speed.** Capture took 4.0 to 12.8 minutes for 50 posts, 8.4 on average, down from about 20 per run.
- **Compression.** In the first v3 test, 97 posts became 10 roles to decide, 7 deadlines and 8 posts to engage with. 29 made the main page.
- **Platform pauses.** One, on 4 Oct. None since, but search has barely run since, so the guard is mostly untested.

I have no record of a role or interview that came from it, and I have not measured the minutes I save.

## Still open

**The newest page has not had a full live day, and search has barely run since the pause.**

- Digest v3 waits for my second review and one real end-to-end day. Two November captures are still unjudged.
- The terms question is managed, not solved. LinkedIn can restrict an account for reasons I cannot see.

## Try it

**This one stays private for now, because its files hold other people's posts.**

There is no public version yet. The saved captures and digests contain real posts and names. I plan to build a clean kit later: the reader, the tests and a made-up sample, with none of my data.
