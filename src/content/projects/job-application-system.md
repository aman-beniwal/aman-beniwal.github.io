---
title: 'My resume tailoring tool'
label: 'Job Application System'
emoji: '📄'
summary: 'Paste a job post, and in about a minute it picks the right lines from my master resume and builds a one-page resume that matches that job and gets through ATS filters, with an honest fit score.'
tier: 'card'
badges: ['Private']
problem: 'Matching every resume to the job description and to ATS filters by hand was slow and hard.'
built: 'A tool that builds a one-page resume for each job from my master resume, in about a minute.'
problemPoints:
  - 'Every job wants its own resume: the right experience up front, in the job''s own words, and in a layout that ATS filters (the software that screens resumes) can read.'
  - 'Doing that by hand for every application took far too long.'
builtPoints:
  - '<b>A master resume:</b> one long file with everything true about my work, 62 facts, each with approved wording. It is never sent to anyone.'
  - '<b>About 75 rules:</b> hard rules it can never break (no made-up facts, every number checked, one page) and softer style rules for how a good line reads.'
  - '<b>Picks, not invents:</b> for each job, AI picks the lines that fit, orders them, and uses the job''s own words where the work is the same.'
  - '<b>Tells me when not to apply:</b> a fit score out of 100 and Apply, Stretch or Skip. Below 45, it builds nothing.'
  - 'Code fits it to one page, makes Word and PDF files, and logs it in my tracker. Nothing is sent without my review.'
versions: 2
span: 'Jun 2026 to now'
links: {}
tags: ['AI', 'Automation']
status: 'ongoing'
order: 8
date: 2026-06-23
updated: 2026-12-18
hasTileArt: true
tileLine: 'Paste a job post, and in about a minute it builds a one-page resume for that job from my master resume, with an honest fit score.'
tilePoints:
  - 'One master resume of 62 facts, and about 75 rules on what a good line is'
  - 'Picks the lines that fit each job, in the job''s own words, in an ATS-safe layout'
  - 'A fit score out of 100; below 45 it builds nothing'
bullets: ['A one-page resume for each job, from my master resume', 'An honest fit score, and it tells me when not to apply']
---

## How it works

<ol class="proj-flow">
<li><b>Paste</b>I paste a job post into my tracker</li>
<li class="ai"><b>Match</b>AI reads the job, scores the fit and picks my lines</li>
<li><b>Check</b>Code checks every line and number against the master resume</li>
<li><b>Build</b>One page, in Word and PDF, ready for me to review</li>
</ol>
<p class="proj-flow-key"><i></i>Steps done by AI. The rest is plain code.</p>

## How it grew

- **Jun to Sep 2026:** the first version used AI for every step. It worked, but each resume took about an hour.
- **Nov 2026:** I moved the routine work to plain code and kept one AI step for the judgement. Now it takes about a minute.
