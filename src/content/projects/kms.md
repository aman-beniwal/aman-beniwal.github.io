---
title: 'My AI reading library'
label: 'KMS'
emoji: '📚'
summary: 'I save articles, posts and videos. Each night an AI librarian turns them into short notes in plain files, and any Claude chat can look them up and name its sources.'
tier: 'featured'
badges: ['Private']
problem: 'I saved articles, posts and videos for years and could never find the idea when I needed it.'
built: 'An AI librarian that turns what I save into short notes each night, for any Claude chat to look up.'
problemPoints:
  - 'I saved articles, posts, videos and podcasts for years.'
  - 'When I needed an idea, I could not find it again. Saving felt like learning, but nothing came back.'
builtPoints:
  - 'I save from my phone or Mac. By morning it is a short note with author, source and date, filed in one of 13 areas.'
  - '<b>Any chat can ask it:</b> Claude checks the library before it answers and names the notes it used.'
  - '<b>The AI never writes to the library:</b> it sends a draft, and a rule checker decides. Failures go to a "Needs Attention" page.'
  - '<b>My own words stay mine:</b> code copies my comments into the note, so the AI cannot blur them.'
  - '<b>Pages are earned:</b> a topic page appears only after two or three sources point to it.'
techPoints:
  - 'Plain files I own, opened in Obsidian. Claude and Codex wrote the code. I set the rules and checked the notes.'
versions: 5
span: 'Sep 2026 to now'
links: {}
tags: ['AI', 'Knowledge', 'Agents', 'Automation']
status: 'ongoing'
order: 2
date: 2026-09-06
updated: 2026-12-17
hasTileArt: false
bullets:
  - 'Each night an AI librarian drafts notes from what I saved. A rule checker, not the AI, decides what gets written.'
  - 'I did not write the code. Claude led, Codex built in parallel, and I checked the result by reading it.'
tileArt: 'second-brain'
tileLine: 'What I save to read becomes a short note by morning, and any Claude chat can look it up.'
tilePoints:
  - 'The AI only drafts; a rule checker decides what goes in'
  - 'My own comments are kept word for word'
  - 'Claude names the notes it used'
tileStats:
  - ['154', 'notes']
  - ['39 of 40', 'test questions find the right note']
---

## How it works

<ol class="proj-flow">
<li><b>Save</b>I save from my phone or Mac</li>
<li class="ai"><b>Draft</b>Claude drafts a short note at 9 pm</li>
<li><b>Check</b>Code checks the rules and files it</li>
<li><b>Store</b>Plain files in 13 areas</li>
<li class="ai"><b>Ask</b>Any Claude chat looks it up, with sources</li>
</ol>
<p class="proj-flow-key"><i></i>Steps done by AI. The rest is plain code.</p>

- The night run is a scheduled Claude task, so there is no extra monthly cost.
- The librarian reads web pages I did not write, so it works in a locked folder with few allowed commands.

## How it evolved

- **Sep 2026:** Codex built the engine first. All tests passed, but there was no phone capture and no AI note writer.
- **Sep 2026:** added the AI librarian. It drafts, and the engine checks and writes.
- **Oct 2026:** I read the notes and rejected them. Four notes had made 24 one-off pages, so pages now need two or three sources.
- **Oct 2026:** an audit found 8 nights of phone failures hidden behind "succeeded" runs. I logged every problem before fixing any.
- **Nov 2026:** wrote new rules for filing and notes, and rewrote 119 old notes in one batch.

## Results

<ul class="proj-stats"><li><b>154</b><span>notes from what I saved</span></li><li><b>39 of 40</b><span>test questions find the right note</span></li><li><b>119</b><span>lookups in 7 weeks</span></li></ul>

## Still open

- The first search takes about 7 seconds. My goal is 5.
- 34 items wait for me on the Needs Attention page.
- 4 of the last 20 night runs failed, and there is no alarm for a missed run yet.

## Try it

It is private, because it holds my personal reading. I could share a cleaned guide with the note rules and fake examples. Get in touch if you want one.
