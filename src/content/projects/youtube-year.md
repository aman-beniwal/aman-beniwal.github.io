---
title: 'YouTube History Analyzer'
label: 'YouTube Wrapped, done properly'
emoji: '📺'
summary: 'A free tool that turns your YouTube watch history into a private year in review: roughly how many hours you watched, on which topics, and when. An AI assistant sets it up for you, no coding needed.'
tier: 'featured'
badges: ['Open source']
problem: 'I watch a lot of YouTube and wanted an honest number. Google''s history download has no minutes and no topics.'
built: 'A free tool that turns your history into hours, topics and habits, on your own laptop.'
problemPoints:
  - 'I watch a lot of YouTube and wanted an honest number for how much.'
  - 'Google lets you download your history, but it is just a long list: no minutes watched and no topics.'
builtPoints:
  - '<b>Runs offline on your laptop:</b> a small AI model on your own machine (through Ollama) reads the video titles and sorts them. Your history stays with you; only video IDs go to YouTube, to look up lengths.'
  - '<b>Shows what YouTube Recap does not:</b> an honest total of hours (as a range, with the guess shown), when you watch by hour and day, binges, channels you dropped, and how much is Shorts.'
  - '<b>Your topics, sorted by meaning:</b> you write the topics in plain words, and it sorts videos into them, Hindi and Hinglish titles too. Unclear videos stay unsorted instead of being forced in.'
  - '<b>Cheap by design:</b> the local model sorts most videos for free; only the unclear ones can go to a bigger AI, and only if you choose one.'
  - 'Everything ends up in one dashboard file that opens offline, with six cards you can share. The cards never show video titles.'
versions: 2
span: 'Jun to Sep 2026'
links:
  code: 'https://github.com/aman-beniwal/youtube-history-analyzer'
  template: 'https://github.com/aman-beniwal/youtube-history-analyzer'
tryNote: 'try it on your own history'
tags: ['AI', 'Data Analysis', 'Privacy']
status: 'case-study'
order: 4
date: 2026-06-24
updated: 2026-12-18
hasTileArt: true
bullets: ['Turns your YouTube history into hours, topics and habits', 'An AI assistant sets it up, no coding needed']
tileLine: 'Turns your YouTube history into a private year in review, with the numbers YouTube itself does not show.'
tilePoints:
  - 'Runs offline on your laptop with a local AI model; your history stays with you'
  - 'Shows what YouTube Recap does not: honest hours, habits, binges'
  - 'Sorts videos into your own topics by meaning, Hindi and Hinglish too'
tileStats:
  - ['12', 'starter topics, all editable']
  - ['6', 'share cards that never show titles']
---

<div class="proj-gallery">
<figure><img src="/work/youtube-year-demo-stories.webp" alt="Six story cards made from made-up demo data: 247 hours of long-form, where the hours went by topic, peak hour 11 pm, one line per day, a channel watched in all 12 months, and a summary card" width="1600" height="875" loading="lazy" /><figcaption>The six share cards (made-up demo data).</figcaption></figure>
<figure><img src="/work/youtube-year-topics.webp" alt="The dashboard's 'Where the hours went' section, made from demo data: about 247 hours of long-form videos split by topic, with a slider per topic to set how much of each video you really watch" width="1200" height="750" loading="lazy" /><figcaption>Where the hours went, by topic, with a slider for each. Shown with made-up demo data.</figcaption></figure>
</div>

## How it works

<ol class="proj-flow">
<li><b>Download</b>You download your history from Google; the assistant shows you how</li>
<li><b>Clean</b>Code removes repeats and flags missing months</li>
<li><b>Lengths</b>Code looks up each video's length</li>
<li class="ai"><b>Topics</b>A small AI model on your laptop sorts videos by meaning</li>
<li><b>Dashboard</b>One file with hours, topics, habits and share cards</li>
</ol>
<p class="proj-flow-key"><i></i>Steps done by AI. The rest is plain code.</p>

- Hours are an estimate, because Google's download does not say how much of each video you watched.
- **Try it:** it is free on GitHub. An AI assistant (Claude Code or Codex) sets it up for you, no coding needed.

## How it grew

- **Jun 2026:** a few scripts on my own history, and a first dashboard.
- **Sep 2026:** I checked my own work, found about 30 problems, and rebuilt it as a free tool anyone can run, with an AI assistant to set it up.
