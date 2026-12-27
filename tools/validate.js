/* Cross-reference check for the manual data. Run: node tools/validate.js
   Fails (exit 1) on duplicate ids or any reference that does not resolve; reports unused entries. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = Array.from(html.matchAll(/<script src="(js\/data\/[^"]+)"/g)).map((m) => m[1]);
const ctx = { window: {}, console };
ctx.window = ctx; vm.createContext(ctx);
scripts.forEach((s) => vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), ctx, { filename: s }));
const M = ctx.M;

const errors = [], notes = [];
const R = {};
[['chapter', M.chapters], ['doc', M.docs], ['fig', M.figs], ['part', M.parts], ['spec', M.specs], ['tool', M.tools], ['dtc', M.dtcs], ['page', M.pages]].forEach(([type, list]) => list.forEach((e) => {
  if (!/^[a-z0-9-]+$/.test(e.id)) errors.push(`bad id "${e.id}"`);
  if (R[e.id]) errors.push(`duplicate id ${e.id}`);
  R[e.id] = Object.assign({ type }, e);
}));
const RESERVED = ['settings', 'sidebar', 'customize', 'upgrade', 'downloads'];
Object.keys(R).forEach((id) => { if (RESERVED.includes(id) || id.startsWith('comment-')) errors.push(`reserved hash name ${id}`); });

const used = new Set();
const need = (owner, id, type, what) => {
  const e = R[id];
  if (!e) return errors.push(`${owner}: ${what} -> missing "${id}"`);
  if (type && ![].concat(type).includes(e.type)) errors.push(`${owner}: ${what} -> "${id}" is a ${e.type}, expected ${type}`);
  used.add(id);
};
const XREF = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g;
const scanText = (owner, v, key) => {
  if (typeof v === 'string') {
    if (key === 'svg' || key === 'id') return;
    let m; XREF.lastIndex = 0;
    while ((m = XREF.exec(v))) need(owner, m[1], null, 'link');
    if (/\[\[|\]\]/.test(v.replace(XREF, ''))) errors.push(`${owner}: malformed link markup in "${v.slice(0, 60)}"`);
  } else if (Array.isArray(v)) v.forEach((x) => scanText(owner, x, key));
  else if (v && typeof v === 'object') Object.keys(v).forEach((k) => scanText(owner, v[k], k));
};
Object.values(R).forEach((e) => scanText(e.id, e, null));
scanText('about', M.about, null); scanText('scheduleNote', M.scheduleNote, null);

M.docs.forEach((d) => {
  need(d.id, d.ch, 'chapter', 'chapter');
  (d.figs || []).forEach((f) => need(d.id, f, 'fig', 'figure'));
  (d.tools || []).forEach((t) => need(d.id, t, 'tool', 'tool'));
  (d.related || []).forEach((r) => need(d.id, r, null, 'related'));
  if (!d.blocks || !d.blocks.length) errors.push(`${d.id}: no content`);
  d.blocks.forEach((b) => {
    (b.specs || []).forEach((s) => need(d.id, s, 'spec', 'spec block'));
    (b.links || []).forEach((s) => need(d.id, s, null, 'links block'));
    if (b.fig) need(d.id, b.fig, 'fig', 'inline figure');
    (b.steps || []).forEach((s) => { if (s.fig && !(d.figs || []).includes(s.fig)) errors.push(`${d.id}: step uses ${s.fig}, which is not in the page's figs`); });
    if (b.table) b.table.rows.forEach((r) => { if (r.length !== b.table.cols.length) errors.push(`${d.id}: table row has ${r.length} cells, expected ${b.table.cols.length}`); });
  });
});
M.figs.forEach((f) => {
  need(f.id, f.ch, 'chapter', 'chapter');
  const ns = new Set();
  (f.callouts || []).forEach((c) => {
    need(f.id, c.part, 'part', `callout ${c.n}`);
    if (ns.has(c.n)) errors.push(`${f.id}: balloon number ${c.n} used twice`); ns.add(c.n);
    [c.at, c.b].forEach((p) => { if (p[0] < 0 || p[0] > f.w || p[1] < 0 || p[1] > f.h) errors.push(`${f.id}: callout ${c.n} outside the drawing`); });
    if (c.b[0] < 11 || c.b[0] > f.w - 11 || c.b[1] < 11 || c.b[1] > f.h - 11) notes.push(`${f.id}: balloon ${c.n} is clipped by the edge`);
  });
  for (let i = 0; i < (f.callouts || []).length; i++) for (let j = i + 1; j < f.callouts.length; j++) {
    const a = f.callouts[i].b, b = f.callouts[j].b;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 22) notes.push(`${f.id}: balloons ${f.callouts[i].n} and ${f.callouts[j].n} overlap`);
  }
  Array.from(f.svg.matchAll(/data-part="([^"]+)"/g)).forEach((m) => need(f.id, m[1], 'part', 'data-part'));
  (f.modes || []).forEach((m) => { if (!f.svg.includes(m.id)) errors.push(`${f.id}: mode ${m.id} has no elements`); });
  if (/<(script|style|image|foreignObject)/i.test(f.svg)) errors.push(`${f.id}: disallowed element in SVG`);
  const open = (f.svg.match(/<(g|text)[\s>]/g) || []).length, close = (f.svg.match(/<\/(g|text)>/g) || []).length;
  if (open !== close) errors.push(`${f.id}: unbalanced <g>/<text> tags (${open} open, ${close} close)`);
});
M.parts.forEach((p) => { need(p.id, p.ch, 'chapter', 'chapter'); (p.specs || []).forEach((s) => need(p.id, s, 'spec', 'spec')); });
M.specs.forEach((s) => { if (s.ch) need(s.id, s.ch, 'chapter', 'chapter'); if (!M.specGroups[s.grp]) errors.push(`${s.id}: unknown group ${s.grp}`); if (s.v == null && !s.text) errors.push(`${s.id}: no value`); });
M.dtcs.forEach((d) => (d.see || []).forEach((s) => need(d.id, s, null, 'see')));
M.home.tiles.forEach((s) => need('home', s, 'spec', 'tile')); M.home.jobs.forEach((s) => need('home', s, 'doc', 'job')); need('home', M.home.heroFig, 'fig', 'hero');
M.schedule.forEach((s) => { if (s.doc) need('schedule', s.doc, 'doc', s.item); });

const swBuild = require('./build-sw.js');
if (fs.existsSync(swBuild.out) && fs.readFileSync(swBuild.out, 'utf8') !== swBuild.generate()) errors.push('sw.js is out of date: run node tools/build-sw.js');

const unused = (list, label) => { const u = list.filter((e) => !used.has(e.id)).map((e) => e.id); if (u.length) notes.push(`unused ${label}: ${u.join(', ')}`); };
unused(M.figs, 'figures'); unused(M.parts, 'parts'); unused(M.specs, 'specs'); unused(M.tools, 'tools');
const emptyCh = M.chapters.filter((c) => !M.docs.some((d) => d.ch === c.id)).map((c) => c.id);
if (emptyCh.length) notes.push(`groups with no pages: ${emptyCh.join(', ')}`);

console.log(`${M.chapters.length} groups, ${M.docs.length} pages, ${M.figs.length} diagrams (${M.figs.reduce((n, f) => n + (f.callouts || []).length, 0)} callouts), ${M.parts.length} parts, ${M.specs.length} specs (${M.specs.filter((s) => s.conf === 't').length} unverified), ${M.tools.length} tools, ${M.dtcs.length} codes`);
notes.forEach((n) => console.log('note: ' + n));
errors.forEach((e) => console.log('ERROR: ' + e));
console.log(errors.length ? `${errors.length} error(s)` : 'All cross-references resolve.');
process.exit(errors.length ? 1 : 0);
