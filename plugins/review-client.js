// Review mode client (dev only, injected by plugins/review-mode.mjs).
// Highlight text or click a block -> tag + short note -> saved for Claude.
// All UI lives in a shadow root so it never touches the site's styles.

if (!window.__reviewMode) {
  window.__reviewMode = true;

  const API = '/__review/notes';
  const TAGS = [
    { name: 'Words', color: '#2f6fb0' },
    { name: 'Placement', color: '#8a5a12' },
    { name: 'Cut', color: '#b03a2e' },
    { name: 'Idea', color: '#2e7d4f' },
  ];
  const tagColor = (t) => (TAGS.find((x) => x.name === t) || TAGS[0]).color;

  const KEEP = (k, v) => { try { v === undefined ? (v = sessionStorage.getItem(k)) : sessionStorage.setItem(k, v); } catch {} return v; };
  let on = KEEP('review-on') === '1';
  let notes = [];
  let panelOpen = KEEP('review-panel') === '1';
  let showDone = false;
  let draft = null; // { el, quote, rect }
  let tag = 'Words';

  // ---------- shadow UI ----------
  const host = document.createElement('div');
  host.setAttribute('data-review-ui', '');
  host.style.cssText = 'position:absolute;top:0;left:0;width:0;height:0;z-index:2147483000;';
  document.documentElement.appendChild(host);
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `
  <style>
    :host { all: initial; }
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Inter", sans-serif; }
    .fab { position: fixed; right: 18px; bottom: 18px; display: flex; gap: 8px; align-items: center; z-index: 3; }
    button { cursor: pointer; border: 0; font: inherit; }
    .toggle { background: #1d1d1f; color: #fff; border-radius: 999px; padding: 10px 16px; font-size: 14px; font-weight: 600; box-shadow: 0 4px 14px rgba(0,0,0,.25); }
    .toggle.on { background: #e8590c; }
    .count { background: #fff; color: #1d1d1f; border-radius: 999px; padding: 10px 14px; font-size: 13px; font-weight: 600; box-shadow: 0 4px 14px rgba(0,0,0,.18); }
    .hover { position: fixed; pointer-events: none; border: 2px dashed #e8590c; background: rgba(232,89,12,.06); border-radius: 4px; display: none; z-index: 1; }
    .chosen { position: fixed; pointer-events: none; border: 2px solid #e8590c; background: rgba(232,89,12,.10); border-radius: 4px; display: none; z-index: 1; }
    .pop { position: fixed; width: 320px; background: #fff; color: #1d1d1f; border-radius: 12px; padding: 12px; box-shadow: 0 10px 30px rgba(0,0,0,.28); display: none; z-index: 4; }
    .quote { font-size: 12px; color: #555; border-left: 3px solid #e8590c; padding: 2px 8px; margin-bottom: 8px; max-height: 54px; overflow: hidden; }
    .chips { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
    .chip { padding: 5px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; background: #f1f1f1; color: #333; }
    .chip.sel { color: #fff; }
    textarea { width: 100%; min-height: 64px; resize: vertical; border: 1px solid #ccc; border-radius: 8px; padding: 8px; font-size: 14px; color: #1d1d1f; background: #fff; }
    .row { display: flex; gap: 6px; margin-top: 8px; align-items: center; }
    .row .sp { flex: 1; }
    .save { background: #1d1d1f; color: #fff; padding: 7px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; }
    .ghost { background: #f1f1f1; color: #333; padding: 7px 10px; border-radius: 8px; font-size: 12px; }
    .hint { font-size: 11px; color: #888; }
    .pin { position: absolute; width: 24px; height: 24px; border-radius: 50% 50% 50% 4px; color: #fff; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 6px rgba(0,0,0,.3); cursor: pointer; z-index: 2; }
    .pin.done { opacity: .45; }
    .pin.question { outline: 3px solid #f5b400; }
    .tip { position: absolute; width: 260px; background: #1d1d1f; color: #fff; font-size: 12px; line-height: 1.4; padding: 8px 10px; border-radius: 8px; display: none; z-index: 5; white-space: pre-wrap; }
    .panel { position: fixed; right: 18px; bottom: 70px; width: 340px; max-height: 70vh; overflow: auto; background: #fff; color: #1d1d1f; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,.28); padding: 12px; display: none; z-index: 3; }
    .panel h4 { margin: 0 0 4px; font-size: 14px; }
    .panel .sub { font-size: 12px; color: #777; margin-bottom: 8px; }
    .item { border-top: 1px solid #eee; padding: 8px 0; font-size: 13px; }
    .item .meta { display: flex; gap: 6px; align-items: center; font-size: 11px; color: #777; }
    .item .t { color: #fff; border-radius: 999px; padding: 1px 7px; font-weight: 600; }
    .item .n { margin: 4px 0; cursor: pointer; }
    .item .r { background: #fff6d6; border-radius: 6px; padding: 5px 7px; font-size: 12px; margin-top: 4px; }
    .item .d { background: #e9f6ee; border-radius: 6px; padding: 5px 7px; font-size: 12px; margin-top: 4px; }
    .item .x { background: none; color: #b03a2e; font-size: 11px; padding: 0; margin-left: auto; }
    label { font-size: 12px; color: #555; display: flex; gap: 4px; align-items: center; }
  </style>
  <div class="hover"></div>
  <div class="chosen"></div>
  <div class="pins"></div>
  <div class="tip"></div>
  <div class="pop">
    <div class="quote"></div>
    <div class="chips"></div>
    <textarea placeholder="What should change? (short is fine)"></textarea>
    <div class="row">
      <button class="ghost bigger" title="Select the bigger block around this">Bigger area</button>
      <span class="sp"></span>
      <button class="ghost cancel">Cancel</button>
      <button class="save">Save</button>
    </div>
    <div class="hint">⌘ + Enter to save · Esc to cancel</div>
  </div>
  <div class="panel"></div>
  <div class="fab">
    <button class="count"></button>
    <button class="toggle">Review: off</button>
  </div>`;

  const $ = (s) => root.querySelector(s);
  const hoverBox = $('.hover');
  const chosenBox = $('.chosen');
  const pinsEl = $('.pins');
  const tip = $('.tip');
  const pop = $('.pop');
  const ta = $('textarea');
  const panel = $('.panel');
  const toggleBtn = $('.toggle');
  const countBtn = $('.count');

  const isOurs = (e) => e.composedPath().includes(host);
  const page = () => location.pathname.replace(/\/$/, '') || '/';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  // ---------- helpers ----------
  function selectorFor(el) {
    const parts = [];
    while (el && el.nodeType === 1 && el !== document.body) {
      if (el.id) { parts.unshift('#' + CSS.escape(el.id)); break; }
      let i = 1, s = el;
      while ((s = s.previousElementSibling)) if (s.tagName === el.tagName) i++;
      parts.unshift(el.tagName.toLowerCase() + ':nth-of-type(' + i + ')');
      el = el.parentElement;
    }
    return parts.join(' > ');
  }
  function sectionFor(el) {
    // nearest heading above this element in document order
    const hs = [...document.querySelectorAll('h1,h2,h3')].filter((h) => !host.contains(h));
    let best = '';
    for (const h of hs) {
      const pos = h.compareDocumentPosition(el);
      if (h === el || h.contains(el) || pos & Node.DOCUMENT_POSITION_FOLLOWING) best = h.textContent.trim();
    }
    return best.slice(0, 120);
  }
  function describe(el) {
    const t = (el.innerText || el.getAttribute('alt') || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ');
    const cls = typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    return `<${el.tagName.toLowerCase()}${cls}> ` + t.slice(0, 140);
  }
  function place(box, r) {
    Object.assign(box.style, { display: 'block', left: r.left - 3 + 'px', top: r.top - 3 + 'px', width: r.width + 6 + 'px', height: r.height + 6 + 'px' });
  }

  // ---------- data ----------
  // 18 Dec 2026: if the local site is down, a note is kept in this browser
  // (localStorage) and sent the next time the page loads, so no note is lost.
  const PENDING = 'review-pending-v1';
  const pending = () => { try { return JSON.parse(localStorage.getItem(PENDING) || '[]'); } catch { return []; } };
  const setPending = (a) => { try { localStorage.setItem(PENDING, JSON.stringify(a)); } catch {} };
  async function flushPending() {
    const q = pending(); if (!q.length) return;
    const left = [];
    for (const body of q) {
      try {
        const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        if (!r.ok) throw new Error(r.status);
        notes = (await r.json()).notes || notes;
      } catch { left.push(body); }
    }
    setPending(left);
  }
  async function load() {
    try {
      await flushPending();
      notes = (await (await fetch(API, { cache: 'no-store' })).json()).notes || [];
    } catch { notes = []; }
    render();
  }
  async function post(body) {
    try {
      const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!r.ok) throw new Error(r.status);
      notes = (await r.json()).notes || [];
    } catch {
      setPending([...pending(), body]);
      alert('The local site is not running, so this note was not saved to the file yet. It is kept in this browser and will be saved automatically the next time the page opens with the site running.');
    }
    render();
  }

  // ---------- render ----------
  function pageNotes() { return notes.filter((n) => n.page === page()); }
  // While reviewing, invisible link overlays (e.g. a tile's stretched link) must not
  // swallow selection, and link text should select instead of dragging.
  const pageStyle = document.createElement('style');
  pageStyle.textContent = `
    html[data-review-on] *::before, html[data-review-on] *::after { pointer-events: none !important; }
    html[data-review-on] a, html[data-review-on] button { -webkit-user-drag: none; user-select: text !important; -webkit-user-select: text !important; }
    html[data-review-on] img { -webkit-user-drag: none; }
  `;
  document.head.appendChild(pageStyle);

  function render() {
    document.documentElement.toggleAttribute('data-review-on', on);
    const mine = pageNotes();
    const open = notes.filter((n) => n.status === 'open').length;
    const qs = notes.filter((n) => n.status === 'question').length;
    countBtn.textContent = `Notes ${mine.filter((n) => n.status !== 'done').length} here · ${open} open` + (qs ? ` · ${qs} ?` : '');
    toggleBtn.textContent = on ? 'Review: on' : 'Review: off';
    toggleBtn.classList.toggle('on', on);
    renderPins();
    renderPanel();
  }
  function renderPins() {
    pinsEl.innerHTML = '';
    pageNotes().forEach((n, i) => {
      if (n.status === 'done' && !showDone) return;
      const el = safeQuery(n.selector);
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) return;
      const p = document.createElement('div');
      p.className = 'pin ' + n.status;
      p.style.background = tagColor(n.tag);
      p.style.left = r.left + scrollX - 12 + 'px';
      p.style.top = r.top + scrollY - 12 + 'px';
      p.textContent = i + 1;
      p.addEventListener('mouseenter', () => {
        tip.textContent = `${n.tag}: ${n.note}` + (n.reply ? `\n\nClaude: ${n.reply}` : '') + (n.status === 'done' ? '\n\n✓ done' : '');
        Object.assign(tip.style, { display: 'block', left: r.left + scrollX + 18 + 'px', top: r.top + scrollY - 8 + 'px' });
      });
      p.addEventListener('mouseleave', () => (tip.style.display = 'none'));
      p.addEventListener('click', () => { panelOpen = true; KEEP('review-panel', '1'); renderPanel(); });
      pinsEl.appendChild(p);
    });
  }
  function safeQuery(sel) { try { return sel ? document.querySelector(sel) : null; } catch { return null; } }
  function renderPanel() {
    panel.style.display = panelOpen ? 'block' : 'none';
    if (!panelOpen) return;
    const mine = pageNotes().filter((n) => showDone || n.status !== 'done');
    const others = notes.filter((n) => n.page !== page() && n.status !== 'done');
    const byPage = {};
    others.forEach((n) => (byPage[n.page] = (byPage[n.page] || 0) + 1));
    panel.innerHTML = `
      <h4>Notes on this page</h4>
      <div class="sub">Turn Review on, then highlight text or click any block. When you're done, type "go" in chat.</div>
      <label><input type="checkbox" class="sd" ${showDone ? 'checked' : ''}> Show done</label>
      ${mine.length ? '' : '<div class="item">No notes here yet.</div>'}
      ${mine.map((n) => `
        <div class="item" data-id="${n.id}">
          <div class="meta"><span class="t" style="background:${tagColor(n.tag)}">${esc(n.tag)}</span>
            <span>${pageNotes().indexOf(n) + 1}</span><span>${esc(n.section).slice(0, 40)}</span>
            <button class="x" data-del="${n.id}">delete</button></div>
          <div class="n" data-go="${n.id}">${esc(n.note)}</div>
          ${n.quote ? `<div class="hint">“${esc(n.quote.slice(0, 90))}”</div>` : ''}
          ${n.status === 'question' ? `<div class="r">Claude asks: ${esc(n.reply)}
            <div class="row"><input class="ans" data-ans="${n.id}" placeholder="Your answer, then Enter" style="flex:1;border:1px solid #ddd;border-radius:6px;padding:5px 7px;font-size:12px"></div></div>` : ''}
          ${n.answer && n.status === 'open' ? `<div class="hint">You answered: ${esc(n.answer)}</div>` : ''}
          ${n.status === 'done' ? `<div class="d">✓ ${esc(n.reply || 'Done')}</div>` : ''}
        </div>`).join('')}
      ${Object.keys(byPage).length ? `<h4 style="margin-top:10px">Other pages</h4>` + Object.entries(byPage).map(([p, c]) => `<div class="item"><a href="${esc(p)}">${esc(p)}</a> · ${c} open</div>`).join('') : ''}`;
    panel.querySelector('.sd').addEventListener('change', (e) => { showDone = e.target.checked; render(); });
    panel.querySelectorAll('[data-ans]').forEach((i) => i.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter' && i.value.trim()) post({ action: 'answer', id: i.dataset.ans, answer: i.value.trim() });
    }));
    panel.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => post({ action: 'delete', id: b.dataset.del })));
    panel.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => {
      const n = notes.find((x) => x.id === b.dataset.go);
      const el = n && safeQuery(n.selector);
      if (!el) return;
      const y = el.getBoundingClientRect().top + scrollY - 120;
      if (window.lenis && window.lenis.scrollTo) window.lenis.scrollTo(y); else window.scrollTo({ top: y, behavior: 'smooth' });
    }));
  }

  // ---------- composing a note ----------
  function openPop(el, quote) {
    draft = { el, quote };
    tag = 'Words';
    $('.quote').textContent = quote ? '“' + quote.slice(0, 200) + '”' : describe(el);
    renderChips();
    ta.value = '';
    showChosen();
    const r = el.getBoundingClientRect();
    const sel = quote && getSelection().rangeCount ? getSelection().getRangeAt(0).getBoundingClientRect() : r;
    let left = Math.min(Math.max(8, sel.left), innerWidth - 330);
    let top = sel.bottom + 10;
    if (top + 230 > innerHeight) top = Math.max(8, sel.top - 240);
    Object.assign(pop.style, { display: 'block', left: left + 'px', top: top + 'px' });
    hoverBox.style.display = 'none';
    ta.focus();
    setTimeout(() => ta.focus(), 60);
  }
  function showChosen() { if (draft) place(chosenBox, draft.el.getBoundingClientRect()); }
  function closePop() {
    draft = null; pop.style.display = 'none'; chosenBox.style.display = 'none';
    // clear the page highlight, or the next drag would move the old text instead of selecting
    try { getSelection().removeAllRanges(); } catch {}
  }
  function renderChips() {
    const c = $('.chips');
    c.innerHTML = TAGS.map((t) => `<button class="chip ${t.name === tag ? 'sel' : ''}" style="${t.name === tag ? 'background:' + t.color : ''}" data-t="${t.name}">${t.name}</button>`).join('');
    c.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => { tag = b.dataset.t; renderChips(); ta.focus(); }));
  }
  async function save() {
    if (!draft) return;
    const note = ta.value.trim();
    if (!note && tag !== 'Cut') { ta.focus(); return; }
    const el = draft.el;
    const body = {
      action: 'add',
      note: {
        page: page(), pageTitle: document.title, section: sectionFor(el), tag,
        note: note || 'Cut this', quote: draft.quote || '', target: describe(el), selector: selectorFor(el),
      },
    };
    closePop();
    getSelection().removeAllRanges();
    await post(body);
  }
  $('.save').addEventListener('click', save);
  $('.cancel').addEventListener('click', closePop);
  $('.bigger').addEventListener('click', () => {
    if (!draft || !draft.el.parentElement || draft.el.parentElement === document.body) return;
    draft.el = draft.el.parentElement;
    draft.quote = '';
    $('.quote').textContent = describe(draft.el);
    showChosen();
  });
  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); save(); }
    if (e.key === 'Escape') closePop();
    e.stopPropagation();
  });

  // ---------- page interaction ----------
  toggleBtn.addEventListener('click', () => { on = !on; KEEP('review-on', on ? '1' : '0'); if (!on) { closePop(); hoverBox.style.display = 'none'; } render(); });
  countBtn.addEventListener('click', () => { panelOpen = !panelOpen; KEEP('review-panel', panelOpen ? '1' : '0'); renderPanel(); });

  document.addEventListener('mousemove', (e) => {
    if (!on || draft || isOurs(e)) { if (!draft) hoverBox.style.display = 'none'; return; }
    const el = e.target;
    if (!(el instanceof Element) || el === document.documentElement || el === document.body) return;
    place(hoverBox, el.getBoundingClientRect());
  }, true);

  // Block the page's own clicks (links, buttons) while reviewing.
  ['click', 'auxclick'].forEach((type) => document.addEventListener(type, (e) => {
    if (!on || isOurs(e)) return;
    e.preventDefault();
    e.stopPropagation();
  }, true));

  document.addEventListener('mouseup', (e) => {
    if (!on || isOurs(e) || e.button !== 0) return;
    if (draft) { closePop(); return; }
    setTimeout(() => {
      const s = getSelection();
      const text = s && !s.isCollapsed ? s.toString().trim() : '';
      if (text) {
        let el = s.getRangeAt(0).commonAncestorContainer;
        if (el.nodeType !== 1) el = el.parentElement;
        openPop(el, text);
      } else if (e.target instanceof Element && e.target !== document.body) {
        openPop(e.target, '');
      }
    }, 0);
  }, true);

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && draft) closePop(); });

  let raf = 0;
  const reflow = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { renderPins(); showChosen(); }); };
  addEventListener('resize', reflow);
  addEventListener('scroll', () => { if (draft) showChosen(); hoverBox.style.display = 'none'; }, { passive: true });
  setInterval(() => { renderPins(); }, 1500); // catches late layout shifts (images, fonts)
  setInterval(() => { if (!draft && !(root.activeElement && root.activeElement.classList.contains('ans'))) load(); }, 4000); // picks up Claude's replies
  document.addEventListener('astro:page-load', load);
  load();
}
