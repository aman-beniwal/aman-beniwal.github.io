---
title: 'My YouTube year'
label: 'YouTube Analyzer'
emoji: '📺'
summary: 'YouTube Recap shows top channels but not how many hours you watched. I built an open-source tool that estimates hours and topics from your own watch history, on your laptop.'
tier: 'featured'
badges: ['Open source']
problem: 'YouTube Recap shows my top channels but not how many hours I watched, or on what.'
built: 'An open-source tool on my laptop that estimates my watch hours and topics from my own history.'
problemPoints:
  - 'I watch a lot of YouTube and wanted one honest number for how much.'
  - 'Google''s export of my history has thousands of rows, but no minutes watched and no topics.'
  - 'YouTube Recap shows top channels, but not total time spent watching.'
builtPoints:
  - 'It turns your watch history into hours, topics, favourite channels and six story cards, in one file that opens offline.'
  - '<b>Hours with a range:</b> it shows a likely range and its assumptions, never one made-up exact number.'
  - '<b>Topics by meaning:</b> a model on your laptop sorts videos by topic, Hindi and Hinglish titles too. Unsure ones stay unsorted.'
  - '<b>Private, and tested for it:</b> your history stays on your laptop, and a test fails if any title leaks to the screen.'
  - '<b>Set up by an AI assistant:</b> paste the link into Claude Code or Codex. The assistant sets it up without seeing your history.'
techPoints:
  - 'Only video IDs go to YouTube, to get video lengths. An outside AI model sees only the leftovers, and only if you choose.'
versions: 2
span: 'Jun to Sep 2026'
links:
  code: 'https://github.com/aman-beniwal/youtube-history-analyzer'
  template: 'https://github.com/aman-beniwal/youtube-history-analyzer'
tags: ['AI', 'Data Analysis', 'Privacy', 'Open Source']
status: 'case-study'
order: 4
date: 2026-06-24
updated: 2026-12-17
hasTileArt: true
bullets:
  - 'Estimates real watch hours and sorts every video into topics by meaning, Hindi and Hinglish titles included.'
  - 'Private by design: runs on your laptop, and the AI assistant that sets it up never sees your history.'
tileLine: 'How many hours I really watched YouTube in a year, and on what.'
tilePoints:
  - 'Hours as an honest range, not one made-up number'
  - 'Sorts videos by topic, Hindi and Hinglish titles too'
  - 'Your history never leaves your laptop'
tileStats:
  - ['~1,417 h', 'long-form']
  - ['17,141', 'Shorts']
  - ['92%', 'got a topic']
---

<div class="proj-gallery">
<figure><img src="/work/youtube-year-demo-stories.webp" alt="Six story cards made from made-up demo data: 247 hours of long-form, where the hours went by topic, peak hour 11 pm, one line per day, a channel watched in all 12 months, and a summary card" width="1600" height="875" loading="lazy" /><figcaption>The six story cards, shown here with made-up demo data.</figcaption></figure>
</div>

## How it works

<ol class="proj-flow">
<li><b>Load</b>Your Google Takeout file</li>
<li><b>Check</b>Code flags months that look missing</li>
<li><b>Measure</b>Code gets video lengths from YouTube</li>
<li class="ai"><b>Sort</b>A model on your laptop sorts by topic</li>
<li class="ai"><b>Help</b>An optional AI model sorts the unclear ones</li>
<li><b>Show</b>One offline dashboard</li>
</ol>
<p class="proj-flow-key"><i></i>Steps done by an AI model. The rest is plain code.</p>

- Hours assume you watch 70% of each video, capped at 90 minutes. Sliders let you change it per topic.
- Shorts are split out, and 24/7 live streams are dropped.
- A full run takes about 7 minutes.

## How it evolved

- **Jun 2026:** scripts for my own history. My page said "nothing leaves my machine".
- **Sep 2026:** before opening it up, I audited my own work and found about 30 problems. The worst: video IDs do go to YouTube, so the claim was false.
- **Sep 2026:** rebuilt it in a clean folder as an open-source tool, with privacy rules and a test that proves them.

## Results

<ul class="proj-stats"><li><b>~1,417 h</b><span>long-form in my year, likely 1,001 to 2,114</span></li><li><b>17,141</b><span>Shorts, 80% of what I opened</span></li><li><b>92%</b><span>of videos got a topic</span></li></ul>

## Still open

- Nobody except me has run it yet, so setup by a non-coder is untested.
- Hinglish detection is weak: 21 Hinglish out of 910 Hindi videos.
- Not tested on Windows yet.

## Try it

Paste [the GitHub link](https://github.com/aman-beniwal/youtube-history-analyzer) into Claude Code or Codex and say "set me up". The repo also has a demo with made-up data.
