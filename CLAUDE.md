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
  comes out the same height. Not built yet: a "See all books" page for the
  full list of about 40 books, waiting on Aman's list.
- **Quotes.** `quotes` array: text, author, source, an engraving (`art`) and
  a paper. The five quotes there now are placeholders until Aman sends his
  own. Engravings available (cream and ink versions in `public/paper/beyond/`
  as `e-<name>-cream.webp` / `e-<name>-ink.webp`): tree, sun, globe, compass,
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
renders ~#6a4731). HARD RULE from Aman (17 Dec): the shade must stay the same,
checked by hex, and nothing may turn it yellowish. Rejected so far: warmer /
golden / rust versions, a vibrance boost (pale fibres went yellowish), light
across the sheet (brighter brown reads as tan/yellow), and a grain-only tweak
(too small to see). Options shown 17 Dec, all hue-locked per pixel, waiting on
his pick: 1 fibres catch the light (same hex), 2 deeper colour (#6d452d),
3 both, 4 both stronger (#6f4429). Script: `ai-projects-revamp/site-audit/
brown-options.py`; image `site-audit/shots/hero-brown-options-v4-2026-12-17.jpg`.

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
