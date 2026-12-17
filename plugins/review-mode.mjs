/**
 * Review mode: a dev-only comment layer for reviewing pages in place.
 *
 * Aman highlights text or clicks a block on any page, tags it
 * (Words / Placement / Cut / Idea) and types a short note. Notes are saved to
 * ai-projects-revamp/review-notes.json (gitignored). Claude reads that file,
 * makes the edits, and marks each note done or replies with a question.
 *
 * Only active under `astro dev`: the integration returns early for build and
 * preview, so nothing here ships in dist/.
 *
 * Endpoints:
 *   GET  /__review/notes            -> all notes
 *   POST /__review/notes {action:'add', note}
 *   POST /__review/notes {action:'answer', id, answer}  (reply to Claude's question)
 *   POST /__review/notes {action:'delete', id}
 */

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const NOTES_FILE = path.join(ROOT, 'ai-projects-revamp', 'review-notes.json');

async function readNotes() {
  try {
    return JSON.parse(await fs.readFile(NOTES_FILE, 'utf8'));
  } catch {
    return { notes: [] };
  }
}

async function writeNotes(data) {
  await fs.mkdir(path.dirname(NOTES_FILE), { recursive: true });
  await fs.writeFile(NOTES_FILE, JSON.stringify(data, null, 2) + '\n');
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function notesMiddleware() {
  return {
    name: 'review-notes',
    configureServer(server) {
      server.middlewares.use('/__review/notes', async (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');
        try {
          if (req.method === 'GET') {
            res.end(JSON.stringify(await readNotes()));
            return;
          }
          if (req.method === 'POST') {
            const msg = JSON.parse(await readBody(req));
            const data = await readNotes();
            if (msg.action === 'add' && msg.note) {
              const n = msg.note;
              data.notes.push({
                id: 'n' + Date.now().toString(36),
                created: new Date().toISOString(),
                page: String(n.page || ''),
                pageTitle: String(n.pageTitle || ''),
                section: String(n.section || ''),
                tag: String(n.tag || 'Words'),
                note: String(n.note || ''),
                quote: String(n.quote || ''),
                target: String(n.target || ''),
                selector: String(n.selector || ''),
                status: 'open',
                reply: '',
              });
            } else if (msg.action === 'answer' && msg.id) {
              const n = data.notes.find((x) => x.id === msg.id);
              if (n) {
                n.answer = String(msg.answer || '');
                n.status = 'open';
              }
            } else if (msg.action === 'delete' && msg.id) {
              data.notes = data.notes.filter((x) => x.id !== msg.id);
            } else {
              res.statusCode = 400;
              res.end('{"error":"bad request"}');
              return;
            }
            await writeNotes(data);
            res.end(JSON.stringify(data));
            return;
          }
          res.statusCode = 405;
          res.end('{"error":"method"}');
        } catch (e) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: String(e) }));
        }
      });
    },
  };
}

export default function reviewMode() {
  return {
    name: 'review-mode',
    hooks: {
      'astro:config:setup': ({ command, injectScript, updateConfig }) => {
        if (command !== 'dev') return;
        injectScript('page', 'import "/plugins/review-client.js";');
        updateConfig({ vite: { plugins: [notesMiddleware()] } });
      },
    },
  };
}
