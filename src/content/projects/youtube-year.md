---
title: 'What a year of my YouTube really looked like'
label: 'YouTube Analyzer'
emoji: '📺'
summary: 'YouTube Recap shows top channels but not how many hours you watched. I built an open-source tool that estimates hours and topics from your own watch history, on your laptop, set up by an AI assistant that cannot see that history.'
tier: 'featured'
badges: ['Open source']
problem: 'YouTube Recap shows my top channels but not how many hours I watched, or on what.'
built: 'A tool on my laptop that estimates hours and topics. Open source, set up by an AI assistant.'
proof: ['4,288 videos and 17,141 Shorts analysed', 'Privacy checked by a test, not a promise']
versions: 2
span: 'Jun to Sep 2026'
links:
  code: 'https://github.com/aman-beniwal/youtube-history-analyzer'
  template: 'https://github.com/aman-beniwal/youtube-history-analyzer'
tags: ['AI', 'Data Analysis', 'Privacy', 'Open Source']
status: 'case-study'
order: 4
date: 2026-06-24
updated: 2026-11-24
hasTileArt: true
bullets:
  - 'Estimates real watch hours and sorts every video into topics by meaning, Hindi and Hinglish titles included.'
  - 'Private by design: runs on your laptop, and the AI assistant that sets it up never sees your history.'
---

## Why I built it

**I wanted one honest number for how much YouTube I watch, and neither Google nor YouTube gives it.**

I watch a lot of YouTube and wanted the real picture, not a guess.

Google Takeout, the official export of your history, gives you every video you opened. It has no minutes watched and no topics. Just thousands of rows. YouTube's Recap, launched in December 2025, shows top channels, interests and a personality type, but according to YouTube's own help pages it does not show total time spent watching videos.

So I built the version I wanted, first for myself, then for anyone to run.

## What I built

**It turns your own watch history into a year-in-review on your laptop, and an AI assistant sets it up without seeing that history.**

You get estimated hours, topics sorted by meaning, favourite channels, when you watch, and six shareable story cards, in one HTML file that opens offline.

![Story cards from the demo data](/work/youtube-year-demo-stories.webp)

*These cards use synthetic demo data, not my history.*

Three things make it different:

- **Hours with a range.** Takeout has no watch time, so I assume you watch 70% of each video, capped at 90 minutes. The dashboard shows a likely range, and sliders per topic. I finish most business podcasts and abandon a lot of comedy halfway.
- **Topics by meaning.** A model on your laptop sorts videos by what they are about, so Hindi and Hinglish titles work too. If it is not sure, the video stays Uncategorized. I would rather leave it open than force it into the wrong box.
- **Setup by AI assistant.** You paste the GitHub link into Claude Code or Codex. The assistant follows a setup script in the repo and walks you through it.

## How it works

**The cheap steps run first, and an AI model only sees what is left.**

```mermaid
flowchart TB
  A[Google Takeout file] --> B[Check it is complete]
  B --> C[Video lengths from YouTube<br/>video IDs only]
  C --> D[Local model sorts by topic]
  D --> E[Unclear ones: optional AI model]
  E --> F[One offline dashboard]
```

The check matters because Takeout is often incomplete. The step flags months that look missing. Shorts are split out and 24/7 streams are dropped. The topic model runs on your machine. Only the leftovers go to an AI model, and only if you choose one.

## How it evolved

**The best thing I did was audit my own claim, find it false, and rebuild so it became true.**

<ol class="proj-timeline">
  <li><span class="proj-tl-when">Jun 2026</span><strong class="proj-tl-name">v1: My own analysis</strong><p>A set of scripts that cleaned my export, estimated hours, sorted topics and drew one dashboard. My website page said "nothing leaves my machine". <em>What it taught me:</em> a tool that works is not the same as a tool I can describe honestly.</p></li>
  <li><span class="proj-tl-when">23 Sep 2026</span><strong class="proj-tl-name">The audit</strong><p>Before opening it up, I reviewed my own work and wrote down about 30 problems. The worst was the claim above. Video IDs go to YouTube's API to get video lengths, so something did leave my machine. The scripts also showed more detail on screen than a tool for other people should. <em>What it taught me:</em> check your own claims before someone else does.</p></li>
  <li><span class="proj-tl-when">24 Sep 2026</span><strong class="proj-tl-name">v2: Open-source tool</strong><p>I rebuilt it in a clean folder with no personal data. Every step now prints numbers only. In Claude Code, rules block the assistant from reading the data folder, and a hook stops shell commands that could. I then pointed the same engine back at my own history. <em>What it taught me:</em> privacy has to be built in, with a test that proves it.</p></li>
</ol>

The audit also caught that my 70% watch rate was an assumption, not a measurement. The tool now says so.

## How I keep it good

**Privacy is checked by a test, and every hours number comes with its assumptions.**

- **A canary test.** The demo data has made-up titles with marker words planted in them. The test runs the whole pipeline and fails if any marker shows up on screen.
- **A guard test.** It checks that the hook blocks commands that could read the data and still allows the normal pipeline commands.
- **A scan before publishing.** A script checks what would go public for keys and personal data.
- **Honest limits, written in the README.** In Claude Code the protections are enforced once you trust the folder. In Codex they are instructions the assistant follows, not locks. An assistant could still read files if you approve it. I made that hard and visible, not impossible.

## Results

**A year of watching came to about 1,400 long-form hours, and my peak hour was 1 pm, not late night.**

The window is 24 Jun 2025 to 23 Jun 2026, my own history.

<ul class="proj-stats"><li><b>4,288</b><span>long-form videos</span></li><li><b>17,141</b><span>Shorts, 80% of what I opened</span></li><li><b>~1,417 h</b><span>long-form, likely 1,001 to 2,114</span></li><li><b>92%</b><span>of videos got a topic</span></li></ul>

<figure class="proj-chart">
  <figcaption>Lifestyle and travel vlogs took the biggest share of my hours, then comedy, then startups.</figcaption>
  <div class="proj-bars">
    <div class="proj-bar" style="--v:100"><span class="proj-bar-label">Lifestyle</span><span class="proj-bar-value">18%</span></div>
    <div class="proj-bar" style="--v:78"><span class="proj-bar-label">Comedy</span><span class="proj-bar-value">14%</span></div>
    <div class="proj-bar" style="--v:61"><span class="proj-bar-label">Startups</span><span class="proj-bar-value">11%</span></div>
    <div class="proj-bar" style="--v:50"><span class="proj-bar-label">Music</span><span class="proj-bar-value">9%</span></div>
    <div class="proj-bar" style="--v:44"><span class="proj-bar-label">Tech</span><span class="proj-bar-value">8%</span></div>
    <div class="proj-bar" style="--v:44"><span class="proj-bar-label">Self-improvement</span><span class="proj-bar-value">8%</span></div>
  </div>
  <p class="proj-chart-note">Share of long-form hours, my own history. Six of 11 topics shown.</p>
</figure>

I graze more than I settle. Almost half of what I watched (47%) was less than a week old. Peak hour was 1 pm. Late night, 11 pm to 4 am, was 15% of watches, but I chained five or more videos late at night 74 times. A full run takes about 7 minutes.

Startups and business was my biggest deliberate category. It came third overall.

## Still open

**Nobody except me has run it yet, so the promise that a non-coder can set it up is untested.**

- **No outside users.** The repo is public but I have not shared it anywhere. Next step is a friend who does not code trying the setup.
- **Hinglish detection is weak.** My own history had 910 Hindi videos and only 21 flagged as Hinglish. I improved it, but it is still a rule of thumb.
- **Shorts are a guess from length.** Anything under three minutes counts as a Short, so some normal short videos are misfiled.
- **Not tested yet:** a live privacy test inside a real Claude Code session, and Windows.

## Try it

**Paste the link into Claude Code or Codex and say "set me up".**

You need Claude Code or Codex, and a Google account.

1. Ask your assistant to download the repo into your home folder.
2. Start a new session inside that folder. In Claude Code, accept the "trust this folder" prompt. That is what switches on the privacy protections.
3. Say "set me up". The assistant walks you through the Takeout export and the rest.

Want a preview first? The repo has a demo with made-up data.

The code is MIT licensed: [github.com/aman-beniwal/youtube-history-analyzer](https://github.com/aman-beniwal/youtube-history-analyzer)
