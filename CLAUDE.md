# Portfolio Website — project guide

Aman's personal portfolio. **One Astro app** deployed to GitHub Pages
(`aman-beniwal.github.io`, base `/`) via GitHub Actions on push to `main`.
It serves **two sites from the same build**:

- **`/`** — the **paper** theme. The live site. This is what we actively work on.
- **`/old`** — the **pixel** theme. Archived, kept as a reference for a possible
  future site. Still builds; don't break it, but don't polish it either.
- **`/lab`** — redirects to `/` (the paper site used to live here).

## Where things live

| | Paper (live, `/`) | Pixel (archived, `/old`) | Shared by both |
|---|---|---|---|
| **Code** | `src/paper/**`, `src/pages/index.astro` | `src/components/*.astro`, `src/layouts/BaseLayout.astro`, `src/styles/global.css`, `src/pages/old.astro` | `src/content/**`, `src/pages/work/[...slug].astro`, `src/content.config.ts`, `src/data/` |
| **Served assets** (`public/`) | `public/paper/`, `public/decor/` | `public/hero/`, `public/logos/`, `public/book-covers/` | `public/fonts/`, `public/work/` |

The two themes **share the same project content** (`src/content/projects/*.md`) —
that's intentional, not duplication. The live paper "AI Projects" grid shows 5
of them; the rest exist for later.

## Reference material — DO NOT read unless explicitly asked

These folders are large local-only reference (raw photos, design exports, drafts).
They are **gitignored** (never on GitHub) and **not used by the build**. Do not
grep, read, or load them into context unless the user specifically asks about
them — they will waste the context window otherwise.

- `reference/pixel/` — pixel-era working art, hero visuals, source photos
- `reference/shared-projects/` — project images + content source docs (both themes)
- `reference/design-language/` — general design-language docs & decor
- `Paper/References/` — paper-theme source art (the ~200M originals; web-ready
  copies live in `public/paper/` and `Paper/assets/`)
- `Paper/Fonts/` — raw font originals (web copies in `public/fonts/`)

## Editing AI-project copy

`AI-PROJECTS-CONTENT.md` (repo root) is the single human-editable surface for all
5 AI projects — tile copy + full detail-page content. Aman edits it and shares it
back; sync changes into the matching `src/content/projects/<id>.md` files. Keep
the two in agreement.

## Work done from Claude Duet (cloud), Dec 2026

Some rounds were built in Claude Duet cloud sessions that push straight to
`main`. So **always `git pull` before you start**, and check `git status`
first so local edits aren't lost.

**Skills section** (`src/paper/sections/Skills.astro`, art in
`public/paper/skills-tree/`): one engraved beech tree with five coloured
bunches (strategy blue, AI yellow, curiosity plum, creative terracotta,
leading green). Bunch names, skills, tools and proof are in the `bunches`
array at the top. Settled by Aman on 16 Dec; don't redesign it.

**Beyond Work** (`src/paper/sections/Beyond.astro`, art in
`public/paper/beyond/`). Three blocks, each with one heading in the
`.beyond-subhead` style (Aman's own wording, keep it):
- **Books.** `books` array at the top. Each book has `title`, `author`,
  `cover` (a file in `public/book-covers/`) and `tags`. The first tag shows on
  the kraft pocket; every tag counts for the category filter. Category names
  and colours are in `cats` (colours picked by colour psychology: blue for
  startups and technology). A category chip only shows once a book carries
  it, so Neuroscience, Technology and Fiction appear on their own later.
  Covers are cropped to a 2:3 shape by CSS, so any new cover (even a wide one)
  comes out the same height. Books marked `home: true` (12 = two rows of 6 on laptops, startup/business
  first; Range and Founder's Office added 18 Dec) show on the homepage; all 34 show on `/books/` (src/pages/books.astro,
  Beyond in mode="books"), linked by "See all 34 books".
- **Quotes.** `quotes` array: text, author, source, an engraving (`art`) and
  a paper. The five quotes there now are placeholders until Aman sends his
  own. Engravings available (cream and ink versions in `public/paper/beyond/`
  as `e-<name>-cream.webp` / `e-<name>-ink.webp`). Mark Twain is first; the
  stamp only starts moving once it is on screen: tree, sun, globe, compass,
  hourglass, watch, balloon, anchor, train. Aman rejected a key and two
  others; don't bring them back. The stamp moves on every 7 seconds and has
  working arrows.
- **Music.** Coverflow from Spotify On Repeat. Since 16 Dec it refreshes itself:
  `scripts/update-on-repeat.mjs` runs in `deploy.yml` before every build, and the
  workflow also runs on the 1st and 15th of each month (08:00 IST). No API key (reads Spotify's public embed
  page + oEmbed); if Spotify fails it keeps the last list in `src/data/on-repeat.json`.
- **Clouds.** `sky` array: engraved cloud groups `sky-g1..3.webp`, tinted in
  different blues, some flipped. They drift left to right on a loop, pause
  when the section is off screen, and stand still for reduced motion.

**Hero paper.** Still today's brown (`terracotta-fibre-terracotta.webp`,
renders ~#6a4731). HARD RULE from Aman (17 Dec): don't change the shade without
showing him hex before/after; nothing may turn it yellowish or textured. Rejected:
warmer/golden/rust, vibrance boost, light across the sheet, fibre relief
textures, grain-only tweak. Key finding (Meli comparison, 17 Dec): a brown looks
rich by being DEEP and rosy (Meli #513a31: lightness 37, hue 42), not by more
colour; ours is mid-tone and orange (43, hue 52), so adding colour or light makes
it tan/yellow. Shown: halfway #5e4033 and Meli's #513a31 on our paper; on 17 Dec
Aman said "let it be as it is", so today's brown stays. Full write-up: `ai-projects-revamp/site-audit/meli-deep-dive-2026-12-17.md`.

## Laptop-size revamp (17 Dec 2026, branch `site-revamp`, not live yet)

Aman found the site too big on a 14" laptop. Sizes now come from fluid tokens
in `src/paper/tokens.css` (`--fs-display`, `--fs-body`, `--space-section`...):
smaller at 1280-1512, close to the old sizes at 1920. Use these tokens, not
fixed px, for new text. The hero card sits beside the hero text, the hero's
"Looking for" line is gone (the card says it), About and Beyond headings are
"A little about me" / "Life outside work". From 1360px the skills tree sits
left with the detail card on its right (Skills.astro); below that it stacks.
Aman REJECTED (don't bring back): facts strip under the hero, italic margin
notes, vertical side tabs, big name wordmark in Contact, closed-by-default
skills card, hiding the Tools block, renaming "AI Projects" or "Contact".
His goal was shorter, more spacious, more premium; not Meli gimmicks. Brown
stays today's; the deeper "halfway"/"cocoa" files are parked in
`ai-projects-revamp/site-audit/brown-options/`. Handwriting: Aman picked Reenie Beanie (17 Dec) for two small notes, the
hero "hi, that's me" by the photo (desktop only) and the skills hint;
backups he liked: Nothing You Could Do, Homemade Apple (`--font-hand` in
tokens.css). Loaded from Google Fonts (one small file).
Life outside work: quotes and songs stay separate blocks (Aman: separate
topics); only the books went to 6 per row on laptops.

## 18 Dec 2026 small settled changes
- Top bar hides while scrolling down, returns on scroll up (script in index.astro).
- About: heading sits in the text column, photo column 300-440px, tape 88px,
  "Now looking for Chief of Staff..." paragraph removed.
- Skills card: pencilled "work in progress" across the examples (.st-wip).

## Phone layout (19 Dec 2026, branch `mobile-revamp`, not live yet)

Aman found the phone site too big and too long (18.5 screens). All phone rules
now live in ONE file, `src/paper/phone.css` (below 768px only; laptop untouched),
imported last in `index.astro`. Phone page is now ~9-10 screens.
- Tap-to-open: a `.ph-box` with a `.ph-toggle` button (script in index.astro).
  Used for Experience points, the skills card, Tools, and "Smaller tools"
  (closed on phones only; on laptops "Smaller tools" stays open per 18 Dec).
- Skills: five name tags sit on the tree (`.st-tag`, short names in `TAG` in
  Skills.astro); the long key list is hidden; the card shows name + summary,
  details on tap. A second tap on phones keeps the bunch selected.
- AI Projects: Aman picked SWIPE (19 Dec): one tile at a time with small
  arrows and a count. All tiles share the tallest one's height, so trim ONLY
  the tallest (Aman: others keep everything). YouTube drops its 3rd point;
  tiles ~538px vs 650px before. Buttons pinned to the bottom.
- Experience/Education/Volunteering headings: short underline, not full width.
  A rule + space separates Volunteering from the generalist intro.
- Quote stamp arrows and project arrows: 30px on phones.
- Books on the homepage: one swipe row; category chips in one swipe row.
- "try it" handwritten notes: ↑ under the second button on phones (homepage),
  centred under the full-width button on project pages.

## 19 Dec 2026 (later) settled changes
- Experience: Vinayak Enterprises (family real estate business), Jaipur, at the top;
  "Present" periods count to the build month. About has a 2026 family-firm line.
- Hero: subtitle is just "Strategy generalist and AI builder."; Excel card has no
  "Best at" row. Line under "AI Projects" removed.
- Breathing pass: `--content-max` now min(1160px, 100% - 220px), headings ~10%
  smaller, more space between sections. Aman did NOT like it on the hero, so
  the hero keeps the old width and sizes (media block in Hero.astro). Books on
  laptops are ~25-30% smaller with wider gaps (Beyond.astro, >=1100px).

## Analytics (GA4, G-Z3P10TX528), 19 Dec 2026
`src/components/GoogleAnalytics.astro` (built site only). Sends page views plus
`site_click` (link_text, link_url, section) and `section_view` (section). Aman's
own browsers opt out by opening any page with `?notrack` (`?track` undoes it);
laptop Chrome already opted out (19 Dec). GA admin: custom dimensions Section,
Click text, Click URL; event data kept 14 months; enhanced measurement on.
stored in localStorage, so each browser/app needs it once. Tile buttons on the
homepage ("Open live", "Get your own") were covered by the whole-tile link until
19 Dec; `.pj-tile > .pj-actions` keeps them on top.

## Review mode (on-page comments, Dec 2026)

In `npm run dev` only, every page has a **Review** button (bottom right). Aman
turns it on, highlights text or clicks a block, tags it (Words / Placement /
Cut / Idea) and writes a short note. Notes save to
`ai-projects-revamp/review-notes.json` (gitignored). Code: `plugins/review-mode.mjs`
(save point + injects the script, dev only) and `plugins/review-client.js` (the UI).
Not in the built site (checked: `dist/` has none of it).

When Aman says **"go"**: read the JSON, handle every `open` note (use `quote`,
`target`, `section`, `page` to find the source; `answer` holds his reply to an
earlier question), then set each note's `status` to `done` with a few-word `reply`,
or to `question` with a one-line question. The page picks replies up within a
few seconds. Don't delete notes; Aman deletes his own.

## Conventions / gotchas

- **Load speed (16 Dec).** The hero paper is preloaded in `index.astro` <head>;
  `--paper-terracotta-tint` must match the paper's real colour (no flash). Far-down
  textures use `data-defer-bg` (a small script adds `.bg-ready` near the screen;
  see Contact and the quote stamp). Below-the-fold `<img>` get `loading="lazy"`.
  First load went from ~2.4 MB / 45 files to ~0.6 MB / 22 files.

- **Deploy:** commit + push to `main` only when asked; it goes live.
- **Verify** desktop changes at 1280px and mobile at 375px (not the ~800px
  preview pane). The paper site uses Lenis smooth-scroll, which desyncs
  programmatic scroll + screenshots — prefer reading the live DOM.
- **Never commit `reference/`** or any raw source art — keep the repo lean.
- Section content width is one knob: `--content-max` in `src/paper/tokens.css`.
- Hero "Excel" card is live HTML: edit the rows in `src/paper/components/SheetCard.astro`.
- Experience points live in the arrays at the top of `src/paper/sections/Education.astro`
  (1-4 plain one-skill points per role; no metrics).
- Share image (LinkedIn/WhatsApp preview) is `public/og/home.jpg`, 1200x630 JPG. Its source
  page is `ai-projects-revamp/site-audit/og-card.html`; re-render with headless Chrome.

## AI Projects revamp (in progress, Nov 2026)

Working notes live in `ai-projects-revamp/` (gitignored, private). Before any
work on the AI Projects section, read `ai-projects-revamp/README.md`, then
`TRACKER.md` and `PLAN.md`; follow `RULES.md`. After every reply, update
`TRACKER.md`, `CONVERSATION-LOG.md` and `DECISIONS.md` there. A
UserPromptSubmit hook (`.claude/settings.json`, local only) auto-saves Aman's
messages to `ai-projects-revamp/log/AMAN-MESSAGES.md`.

## Generalist section (in progress, Dec 2026)

A new scroll-driven, sketched section showing range + deep pockets (was
likely to replace `Skills.astro`; open question since Aman signed off the
Duet skills tree on 16 Dec). Working notes and prototypes live in
`generalist-section/` (gitignored, local only). Read
`generalist-section/README.md` first.

## AI Projects, live 17 Dec 2026

- **Homepage section** (`src/paper/sections/Work.astro`): four equal brown
  spotlights, 2 by 2 (Aman picked this from four mockups). Tile copy is in each
  featured project's frontmatter: `tileLine`, `tilePoints` (3), `tileStats`,
  and `tileArt` (KMS borrows the old `second-brain` art). Below: a small "Also
  built" line (tier `card` projects) and a fold-out list of smaller tools from
  `src/data/small-builds.json`.
- **Project pages** (`src/pages/work/[...slug].astro`), Aman's layout B: short
  title line, then the brown Quick read with the picture, dates, buttons and
  "Jump to" in its right column. Copy rules (from his Daily Cactus notes): plain
  title, Quick read as bullets incl. what is unique, no proof row, a step strip,
  at most 6 history lines, 1-2 minute read.
- 18 Dec: all 7 pages rewritten from verified fact sheets (`ai-projects-revamp/drafts/facts-2026-12-18/`). Rules: no model names ("the AI editor"), sections optional per page, no cost talk on KMS. Review mode now keeps unsaved notes in the browser if the dev server is down.
- Aman has not finished reading the rewritten pages; he reviews them with
  Review mode on `npm run dev` and sends notes. KMS and LinkedIn screenshots
  are still to come from him.
