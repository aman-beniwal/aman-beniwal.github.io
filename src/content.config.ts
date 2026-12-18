import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// "Easy to edit later" core (BUILD-SPEC.md §1, §4): adding a project later is
// just dropping a new .md file into src/content/projects/.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    emoji: z.string(), // e.g. "🌵" — tile marker until custom pixel icons exist
    summary: z.string(), // one-line for the tile
    // 20 Aug 2026 (queue r3): two bullet points for the tile, replacing the
    // one-line summary there (summary is still used on the project page).
    bullets: z.array(z.string()).optional(),
    tags: z.array(z.string()), // e.g. ["AI", "Automation", "Product"]
    status: z.enum(['live', 'ongoing', 'archived', 'case-study']),
    order: z.number(), // controls tile ordering
    date: z.coerce.date(),
    cover: z.string().optional(), // optional image path
    images: z.array(z.string()).optional(), // in-page screenshots (public/work/…)
    // 1 Sep 2026: false = no tile art yet (renders a paper placeholder slot in
    // the AI Projects grid). Omit / true once a paper/objects/<id>.webp exists.
    hasTileArt: z.boolean().optional(),

    // 24 Nov 2026 (AI Projects revamp): optional fields for the new tile +
    // "Quick read" box. All optional so older project files (and /old) keep
    // working untouched. Contract: ai-projects-revamp/briefs/SHARED-BRIEF.md.
    label: z.string().optional(), // brand name, shown small above the plain title
    // featured = big tile on the homepage; card = small card. No tier = not in the grid.
    tier: z.enum(['featured', 'card']).optional(),
    badges: z.array(z.enum(['Live', 'Open source', 'Private', 'In progress'])).optional(),
    problem: z.string().optional(), // tile + quick-read line (max ~18 words)
    built: z.string().optional(), // tile + quick-read line (max ~18 words)
    proof: z.array(z.string()).optional(), // 1-2 short proof items
    // 17 Dec 2026 (Aman's review): Quick read as short bullets. When set,
    // these replace the one-line problem/built in the Quick read box (the
    // one-liners still feed the homepage tile).
    problemPoints: z.array(z.string()).optional(),
    builtPoints: z.array(z.string()).optional(),
    techPoints: z.array(z.string()).optional(),
    // 17 Dec 2026: homepage spotlight tile. tileArt = file name in
    // public/paper/objects/ when it differs from the project id.
    tileArt: z.string().optional(),
    tileLine: z.string().optional(),
    tilePoints: z.array(z.string()).optional(),
    tileStats: z.array(z.tuple([z.string(), z.string()])).optional(),
    // 18 Dec 2026: short handwritten nudge beside the live/try button.
    tryNote: z.string().optional(),
    versions: z.number().optional(),
    span: z.string().optional(), // e.g. 'Jun 2026 to now'
    links: z
      .object({
        live: z.string().optional(),
        code: z.string().optional(),
        template: z.string().optional(),
      })
      .optional(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { projects };
