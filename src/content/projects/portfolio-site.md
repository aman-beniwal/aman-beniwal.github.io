---
title: 'How I built this website with AI'
label: 'This site'
emoji: '🗞️'
summary: 'This portfolio was designed by me and built by Claude Code. I made an in-browser layout editor because Figma blocked Claude, and I made the paper art with image models.'
tier: 'card'
badges: ['Live', 'Open source']
problem: 'My first AI-built site looked generic, and Figma blocked Claude from my design.'
built: 'A hand-made paper look, plus a drag-and-drop editor so I can art-direct without code.'
proof: ['Two full themes from one build', 'Art cut from 127 MB to 4.5 MB for the web']
versions: 2
span: 'Aug 2026 to now'
links:
  live: 'https://aman-beniwal.github.io/'
  code: 'https://github.com/aman-beniwal/aman-beniwal.github.io'
tags: ['AI', 'Design', 'Tooling']
status: 'live'
order: 8
date: 2026-08-10
updated: 2026-11-24
hasTileArt: false
bullets: ['Built the layout editor after Figma blocked Claude', 'Paper art made with image models, shrunk for phones']
---

## Why I built it

**I needed a site that looked like mine, and I am not a software engineer.**
Claude's first draft looked generic. I wanted a handmade look and control over the layout myself.

## What I built

**A site you are looking at now, plus the tool that shaped it.**
It has a paper look, with objects that sit on the page like cut-outs. Behind it is an editor I made, called the Lab. I drag, resize and rotate things in the real site and press Save.

## How it works

**I move things, Claude reads the file and writes the code.**
```mermaid
flowchart TB
A[Image models make paper art] --> B[Script shrinks it]
B --> C[Lab editor: I drag and drop]
C --> D[Saved layout file]
D --> E[Claude turns it into code]
```
One rule keeps it working on phones. Text and cards store relationships (gaps, order). Loose objects store percentages, not pixels.

## How it evolved

**Figma said no, so I built the editor inside the site.**
<ol class="proj-timeline">
<li><span class="proj-tl-when">Aug 2026</span><strong class="proj-tl-name">v1: pixel-art Jaipur</strong><p>A pixel-art theme, still live at /old. <em>What it taught me:</em> a look is not the same as a site you can steer.</p></li>
<li><span class="proj-tl-when">19 Aug 2026</span><strong class="proj-tl-name">v2: paper, with the Lab</strong><p>On Figma's free plan Claude had no write access and 6 reads a month. So I built the editor instead. <em>What it taught me:</em> when a tool blocks you, build the smaller tool you need.</p></li>
</ol>

## How I keep it good

**I check phone and laptop widths every time.**
Phone screenshots found real bugs, and each got a fix round. I use Claude's stronger model to plan and review, and cheaper helpers for big self-contained builds.

## Results

**It is live, with two full themes from one build.**
<ul class="proj-stats"><li><b>2</b><span>themes</span></li><li><b>127 to 4.5 MB</b><span>art, shrunk</span></li></ul>
Image models made the paper art. They kept giving "amateur Photoshop" results, so I wrote down what failed in each round.

## Still open

**The editor works on my machine only, and it is not packaged for others.**
The old pixel theme is kept, not polished.

## Try it

**You are already using it.**
The code is public. Open the site, or read how it is built on GitHub.
