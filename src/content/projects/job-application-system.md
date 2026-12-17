---
title: 'My resume tailoring tool'
label: 'Job Application System'
emoji: '📄'
summary: 'Paste a job description and get a tailored one-page resume, an honest fit score and a tracker row. The rebuild cut the cost of one resume from millions of tokens to about 25,000.'
tier: 'card'
badges: ['Private']
problem: 'A generic resume makes recruiters guess. An AI rewrite can quietly change numbers or scope.'
built: 'One AI call plus a script builds a checked one-page resume and fit score from facts I approved.'
problemPoints:
  - 'A generic resume makes the reader work out why I fit.'
  - 'An AI rewrite is quick, but it can drift: a bigger scope, a rounder number.'
builtPoints:
  - 'Paste a job description and get a one-page resume, a fit score out of 100 and a tracker row.'
  - '<b>An honest verdict:</b> it says Apply, Stretch or Skip, names the biggest risk, and builds nothing under 45.'
  - '<b>No invented facts:</b> a script checks every number against a list of facts I approved myself.'
  - '<b>Cheap:</b> one AI call of about 25,000 tokens and 51 seconds, down from 3 to 9 million tokens.'
techPoints:
  - 'The AI only chooses lines. A script builds the page and fails it if it does not fit on one page.'
versions: 2
span: 'Jun 2026 to now'
tags: ['AI', 'Automation', 'Cost']
status: 'ongoing'
order: 7
date: 2026-06-23
updated: 2026-12-17
hasTileArt: true
bullets: ['v2 (9 Nov 2026): one call, about 25k tokens, 51 seconds', 'Skips roles that fit under 45 out of 100']
---

## How it evolved

- **Jun to Oct 2026:** an agent loop with 47 rules and over 100 steps per resume. It still gave 5 of 6 identical bullets for two very different roles.
- **Nov 2026:** rebuilt as one AI call and a script. I approved the base lines once and removed most of the rules.

## Results

<ul class="proj-stats"><li><b>~1/100</b><span>of the old token cost per resume</span></li><li><b>27</b><span>roles tracked</span></li><li><b>20</b><span>applications sent</span></li></ul>

## Still open

- I did not record outcomes, so I claim no interviews from it.
- The new cost comes from one fresh run plus small tests.
- The real bottleneck is finding roles and filling in job portals, not the resume.
