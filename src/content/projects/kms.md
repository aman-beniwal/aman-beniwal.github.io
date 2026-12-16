---
title: 'A personal library that remembers what I read'
label: 'KMS'
emoji: '📚'
summary: 'I save articles, posts and videos. Each night an AI librarian turns them into short notes in plain files, and any Claude chat can look them up and name its sources. Private, built over 11 weeks with Claude and Codex as a team.'
tier: 'featured'
badges: ['Private']
problem: 'I saved articles, posts and videos for years and could never find the idea again when I needed it.'
built: 'An AI librarian that turns what I save into short notes every night, and any Claude chat can look them up.'
proof: ['154 notes built from what I saved', '39 of 40 test questions find the right note']
versions: 5
span: 'Sep 2026 to now'
links: {}
tags: ['AI', 'Knowledge', 'Agents', 'Automation']
status: 'ongoing'
order: 2
date: 2026-09-06
updated: 2026-11-24
hasTileArt: false
bullets:
  - 'Each night an AI librarian drafts notes from what I saved. A rule checker, not the AI, decides what gets written.'
  - 'I did not write the code. Claude led, Codex built in parallel, and I checked the result by reading it.'
---

## Why I built it

**I saved things for years and could never get back to them, so I wanted a library I could ask, with sources.**

I used Notion for years. I saved articles, posts, videos and podcasts, and then could not find the idea when I needed it. Saving felt like learning. Nothing came back.

I wanted short notes in plain words, the filing done for me, and any Claude chat checking the library before it answers. My rules were no extra monthly cost, plain files that I own, and no failure that hides. In my words, "a whole big knowledge base of mine, which I'll aim to keep, maintain and continue for my whole life".

## What I built

**Each night an AI librarian turns what I saved into short notes, and any Claude chat can look them up and name its sources.**

I save from my phone or my Mac. By the next morning the item is a short note with author, source and date, filed in one of 13 areas, in plain files I open in Obsidian. In any Claude chat, Claude checks the library first and names the notes its answer came from.


Three things set it apart:

- **The AI never writes to the library.** It sends a draft. A rule checker decides. A failed item goes to a "Needs Attention" page, never skipped.
- **My own words stay mine.** Code copies my comments into the note. The AI cannot blur them into the author's voice.
- **Pages are earned.** A topic page appears only after two or three sources point to it.

## How it works

**I save, the AI drafts at night, a checker writes, and any chat can ask.**

```mermaid
flowchart TB
  A[Save from phone or Mac] --> B[Inbox and queue]
  B --> C[Night librarian: Claude drafts]
  C --> D[Rule checker writes the note]
  D --> E[Library of plain files]
  E --> F[Any Claude chat asks, with sources]
  D -.fails.-> G[Needs Attention page]
```

The librarian runs at 9 pm as a scheduled Claude task. It reads web pages I did not write, so it works in a locked folder with a short list of allowed commands. For a big question, a cheaper helper model reads deeper and returns a short cited brief. I also built a hook that adds the top five points to every prompt in chosen folders. It is switched off for now.

## How it evolved

**I built the machine first, rejected the result, and rebuilt it around the reader.**

I did not write the code. Claude led and reviewed. Codex built from written task files, each in its own working copy so tasks did not collide: over 80 task files, 32 copies. My job was to set requirements, say no, and judge.

<ol class="proj-timeline">
  <li><span class="proj-tl-when">Sep 2026</span><strong class="proj-tl-name">v1: Engine first</strong><p>Codex built a queue and search: 115 passing tests. Claude's audit found no phone capture and no AI note writer. <em>What it taught me:</em> green tests are not a working product.</p></li>
  <li><span class="proj-tl-when">Late Sep 2026</span><strong class="proj-tl-name">v2: The AI librarian</strong><p>The librarian drafts, the engine checks the rules and writes. I refused full disk access, so the library left iCloud and an Apple Shortcut bridges the phone. <em>What it taught me:</em> an AI that reads the open web needs a locked room.</p></li>
  <li><span class="proj-tl-when">26 Sep to 6 Oct</span><strong class="proj-tl-name">v3: Linked wiki, then "pages are earned"</strong><p>I opened the notes and rejected them. Topics were copied from my examples, links formed a star, search matched words. Four notes had made 24 one-off pages. <em>What it taught me:</em> an example is not a specification.</p></li>
  <li><span class="proj-tl-when">14 to 29 Oct</span><strong class="proj-tl-name">v4: Audit, then fix</strong><p>A diagnosis only, after 2.5 weeks unattended. It found 8 nights of phone failures behind "succeeded" runs. I added a sealed night runner and a search benchmark. <em>What it taught me:</em> name the problems before solving any.</p></li>
  <li><span class="proj-tl-when">3 to 18 Nov</span><strong class="proj-tl-name">v5: New rules, full rewrite</strong><p>An AI filing 30 real notes with no rules gave 9 clear answers and 17 coin-flips. I wrote filing and note rules, and 119 old notes were rewritten and applied in one batch with an undo folder. <em>What it taught me:</em> test my idea and the AI's default side by side.</p></li>
</ol>

## How I keep it good

**I check the work by reading it, because green tests and "succeeded" reports both hid real failures.**

- **Read the transcripts.** On 14 Oct, all 24 night-run transcripts were analysed by script, and 7 helpers compared all 61 notes with their sources. Every major bug had passed the tests.
- **One list of problems.** I logged 92 problems before fixing any. A critic, not shown the list, found 15 more. The register now has 159 entries.
- **A benchmark.** 49 fixed questions, some reworded, some with no answer in the library, rerun after search changes.
- **Read a real note.** All 582 tests passed while my own words would have read as the speaker's in Obsidian. Only reading a finished note found it.

## Results

**It holds 154 notes, hands back about 1,000 tokens per lookup, and finds the right note for 39 of 40 test questions.**

<ul class="proj-stats"><li><b>154</b><span>source notes</span></li><li><b>39 of 40</b><span>test questions found</span></li><li><b>16 of 20</b><span>nights ran since 4 Nov</span></li><li><b>683</b><span>tests passing</span></li></ul>

<figure class="proj-chart">
  <figcaption>The first search took about 20 seconds. After fixes it takes about 7, and a repeat takes a quarter of a second.</figcaption>
  <div class="proj-bars">
    <div class="proj-bar" style="--v:100"><span class="proj-bar-label">27 Oct, first try</span><span class="proj-bar-value">19.7 s</span></div>
    <div class="proj-bar" style="--v:36"><span class="proj-bar-label">18 Nov, first try</span><span class="proj-bar-value">7.1 s</span></div>
    <div class="proj-bar" style="--v:1"><span class="proj-bar-label">18 Nov, repeat</span><span class="proj-bar-value">0.25 s</span></div>
  </div>
  <p class="proj-chart-note">Source: search benchmark runs of 27 Oct and 18 Nov, median per question. My goal for the first try is 5 seconds.</p>
</figure>

I have not measured time saved, so I do not claim it. These counts I trust:

- **Size.** 154 notes in 8 weeks: 62 X posts, 37 YouTube videos, 19 Instagram posts, 4 books and about 30 web pages, plus 65 concept and 103 people pages.
- **Use.** 119 lookups in 7 weeks, about 80 percent run by Claude or its helper. Some are tests. About 75 came from chats in other work I do.
- **Context added.** A lookup returns a median of 3 cited points from 3 notes, about 1,000 tokens, before Claude answers.
- **Search quality.** On 27 Oct, 5 questions wrongly got "nothing found". On 18 Nov, none did. Top-five hits rose from 92.5 to 97.5 percent.
- **Reliability.** 19 of 23 scheduled night runs finished. Three failures were Claude errors, one a usage limit.

Where it changed an answer:

- A question about a thinker I had saved returned "nothing", because a word filter threw away the right note. Reading real lookups found it. It is fixed.
- A long research project of mine pulled a brief from the library before searching the web, then saved its conclusions back for later chats.
- 17 of 119 lookups found nothing, and it says so. That list shows what to save next.

## Still open

**It is not finished: the first search is slow, 34 items wait for me, and I have not signed off the library.**

- Search takes 7 seconds on the first try. My goal is 5.
- 34 items wait on a Needs Attention page. Not zero.
- Four nights failed. The next run catches up by design, but no missed-run alarm is set.
- Nothing has my formal sign-off beyond sampled reading.
- Some fixes sit in my working copy and are not yet live.

## Try it

**It is private, so there is nothing to install yet.**

The library holds my personal reading and the code holds my notes and file paths, so I will not publish it. It also needs a Mac, Obsidian and a scheduled Claude task, so it is not a one-paste kit.

I could share a cleaned design guide: the note rules, filing rules and librarian instructions, with fake examples. If you want that, or a library of your own, get in touch.
