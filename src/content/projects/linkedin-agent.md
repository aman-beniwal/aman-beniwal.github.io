---
title: 'My LinkedIn filter'
label: 'LinkedIn Agent'
emoji: '🔎'
summary: 'A read-only helper that reads my own LinkedIn feed in my own browser and turns it into one short page of roles, deadlines and a few posts worth a look.'
tier: 'featured'
badges: ['Private']
problem: 'Good hiring posts show once and vanish, so I scrolled LinkedIn 30 to 40 minutes a day.'
built: 'A read-only helper in my own Chrome that reads my feed and gives me one short decision page.'
problemPoints:
  - 'Hiring posts show up once and then vanish from the feed.'
  - 'So I scrolled the whole feed every day, about 30 to 40 minutes by my own guess, mostly through noise.'
builtPoints:
  - 'One click reads about 50 posts and gives me one page: roles to decide on, deadlines, themes and a few posts worth a comment.'
  - '<b>Read-only, in my own browser:</b> it only scrolls and reads. It never clicks, likes, comments or opens a profile.'
  - '<b>Checked against the real post:</b> code compares every saved post with its public page for author, text and link.'
  - '<b>Limits live in code:</b> fit rules and search limits are written in code, so an agent cannot quietly ignore them.'
  - 'It remembers what it showed me, so tomorrow has only new posts.'
techPoints:
  - 'A private Chrome extension saves the posts. Checking and judging happen later, on the saved files.'
versions: 3
span: 'Jul 2026 to now'
tags: ['AI', 'Automation', 'Safety']
status: 'ongoing'
order: 3
date: 2026-07-13
updated: 2026-12-17
hasTileArt: true
bullets:
  - 'Works inside my own Chrome, read-only: it never clicks, likes, comments or opens a profile.'
  - 'Every post is checked against the public page, and the safety limits live in code, not in a note.'
tileLine: 'One click turns my LinkedIn feed into one short page of roles, deadlines and posts worth reading.'
tilePoints:
  - 'Read-only, in my own browser: it never clicks or posts'
  - 'Every post is checked against its public page'
  - 'Shows only what is new since last time'
tileStats:
  - ['~1,200', 'posts judged']
  - ['282 of 298', 'matched the public post']
---

## How it works

<ol class="proj-flow">
<li><b>Start</b>I click once in my own Chrome</li>
<li><b>Read</b>The extension saves about 50 posts</li>
<li><b>Check</b>Code compares each post with its public page</li>
<li class="ai"><b>Judge</b>Claude labels each post: job, idea, personal or junk</li>
<li><b>Filter</b>Code removes poor fits by my city and years rules</li>
<li><b>Page</b>One short decision page</li>
</ol>
<p class="proj-flow-key"><i></i>Steps done by AI. The rest is plain code.</p>

- I start every run by hand. Nothing runs on a server.
- It reads slowly and stops at any login or check page.
- It still touches LinkedIn's rules on bots, even read-only. I kept it as small and careful as I could.

## How it evolved

- **Jul 2026:** Claude drove my browser and sorted posts into cards. Early checks found 3 of 5 authors wrong.
- **Sep 2026:** added search and a sortable table. Fit rules moved into code after four AI judges answered one question four ways.
- **Oct 2026:** LinkedIn paused search on my account after the agent retried on its own. I wrote hard limits into code.
- **Nov 2026:** moved the reader into a private extension. An audit then found errors my tests had missed, so I rebuilt it and now test on real posts.
- **Nov 2026:** the digest became one decision page, built to be read in about five minutes.

## Results

<ul class="proj-stats"><li><b>~1,200</b><span>posts read and judged</span></li><li><b>282 of 298</b><span>saved posts matched the public page</span></li><li><b>8 min</b><span>average to save 50 posts, down from about 20 a run</span></li></ul>

## Still open

- I have not measured the minutes it saves me, or any role that came from it.
- The newest page has not had a full live day yet.
- Search has barely run since the pause, so its limits are mostly untested.

## Try it

It is private, because its files hold other people's posts. I plan a clean kit later with made-up sample posts.
