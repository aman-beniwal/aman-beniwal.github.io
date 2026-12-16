---
title: 'A tool that tailors my resume to each job, honestly'
label: 'Job Application System'
emoji: '📄'
summary: 'Paste a job description and get a tailored one-page resume, an honest fit score and a tracker row. The v2 rebuild cut the cost of one resume from millions of tokens to about 25,000.'
tier: 'card'
badges: ['Private']
problem: 'Generic resumes make recruiters guess. A free AI rewrite can quietly change numbers or scope.'
built: 'One AI call plus a script builds a checked one-page resume and a fit score from facts I approved.'
proof: ['3-9M tokens per resume down to about 25k', '27 roles tracked, 20 applications sent']
versions: 2
span: 'Jun 2026 to now'
tags: ['AI', 'Automation', 'Cost']
status: 'ongoing'
order: 7
date: 2026-06-23
updated: 2026-11-24
hasTileArt: true
bullets: ['v2 (9 Nov 2026): one call, about 25k tokens, 51 seconds', 'Skips roles that fit under 45 out of 100']
---

## Why I built it

**I wanted a truthful resume for each role, at volume, with no invented facts.**
A generic resume makes the reader work out why I fit. An AI rewrite is quick, but it can drift: a bigger scope, a rounder number.

## What I built

**A system that turns a job description into a one-page resume and an honest verdict.**
It scores my fit out of 100, says Apply, Stretch or Skip, and names the biggest risk. Under 45, it skips and builds nothing. Every number comes from a profile of facts I checked myself.

## How it works

**The AI chooses and a script builds.**
```mermaid
flowchart TB
A[Job description] --> B[One AI call: fit, verdict, picks]
B --> C[Script: approved lines only]
C --> D[Checks: facts, page fit]
D --> E[Resume and tracker row]
```
Nothing is ever sent. I review each result first.

## How it evolved

**The first version was an agent doing a script's job.**
<ol class="proj-timeline">
<li><span class="proj-tl-when">Jun to Oct 2026</span><strong class="proj-tl-name">v1: an agent loop</strong><p>104 to 149 agent turns per resume, with 47 hard rules. "Fresh every time" still gave the same bullets: 5 of 6 were word for word identical across two very different roles. <em>What it taught me:</em> more rules did not make it more honest.</p></li>
<li><span class="proj-tl-when">9 Nov 2026</span><strong class="proj-tl-name">v2: one call and a script</strong><p>I approved the base lines once and let the AI vary only what should vary. I removed most of the rules. <em>What it taught me:</em> measure first, then cut.</p></li>
</ol>

## How I keep it good

**Checks run in code, not in the prompt.**
A script checks every number and lead verb against my fact list, predicts line counts from font sizes, and fails the build if the page does not fit. LinkedIn pages are flagged "not read" until I supply the exact text.

## Results

**One resume now costs about 1/100th of what it did.**
<figure class="proj-chart">
<figcaption>One resume used 104 to 149 agent turns and 3 to 9 million tokens; v2 uses one call and about 25 thousand.</figcaption>
<div class="proj-bars">
<div class="proj-bar" style="--v:100"><span class="proj-bar-label">v1 (low end)</span><span class="proj-bar-value">3M+ tokens</span></div>
<div class="proj-bar" style="--v:1"><span class="proj-bar-label">v2</span><span class="proj-bar-value">~25k tokens, 51 s</span></div>
</div>
<p class="proj-chart-note">v1 measured on Codex runs; v2 on one real job description.</p>
</figure>
<ul class="proj-stats"><li><b>27</b><span>roles tracked</span></li><li><b>20</b><span>sent</span></li></ul>

## Still open

**I cannot say it gets interviews.**
I did not record outcomes, so I claim none. The v2 saving comes from one fresh run plus pilots, a small sample. The real bottleneck is finding roles and filling in portals, not the resume.

## Try it

**It is private.**
It holds my real profile and tracker. A template with fictional data is possible later.
