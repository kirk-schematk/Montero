/* Montero workshop companion: router, cross-reference engine, figure dock and viewer.
   Data lives in js/data/*.js on window.M. Nothing here is specific to one page. */
(function () {
  'use strict';
  const M = window.M;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const store = {
    get(k, d) { try { const v = localStorage.getItem('mm:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('mm:' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
    del(k) { try { localStorage.removeItem('mm:' + k); } catch (e) { /* storage unavailable */ } }
  };

  const state = { q: '', odo: '', odoUnit: 'km', dtc: '', specFilter: 'all', units: store.get('units', 'metric') };

  /* ---------- Icons ---------- */
  const I = {
    home: '<path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z"/>',
    book: '<path d="M4 4h7a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-7a2 2 0 00-2 2v14a2 2 0 012-2h7z"/>',
    fig: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
    spec: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M8 12l2 2M11 9l2 2M14 6l2 2"/>',
    diag: '<path d="M2 12h4l3-7 4 14 3-7h6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    more: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    up: '<path d="M6 15l6-6 6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    go: '<path d="M9 5l7 7-7 7"/>'
  };
  const ic = (n, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

  /* ---------- Registry and cross-reference index ---------- */
  const R = {};
  const TYPES = { chapter: 'Group', doc: 'Page', fig: 'Diagram', part: 'Component', spec: 'Specification', tool: 'Tool', dtc: 'Trouble code' };
  const KIND = { procedure: 'Procedure', article: 'Overview', reference: 'Reference', symptom: 'Diagnosis' };
  [['chapter', M.chapters], ['doc', M.docs], ['fig', M.figs], ['part', M.parts], ['spec', M.specs], ['tool', M.tools], ['dtc', M.dtcs], ['page', M.pages]].forEach(([type, list]) => {
    list.forEach((e) => { e.type = type; R[e.id] = e; });
  });
  const titleOf = (e) => e.title || e.name || e.label || e.code || e.id;
  const XREF = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g;

  const refsTo = {};   // id -> Set of ids that mention it
  const refsFrom = {}; // id -> Set of ids it mentions
  function link(from, to) {
    if (from === to || !R[to]) return;
    (refsTo[to] = refsTo[to] || new Set()).add(from);
    (refsFrom[from] = refsFrom[from] || new Set()).add(to);
  }
  function walk(owner, v, key) {
    if (typeof v === 'string') {
      if (key === 'id' || key === 'svg' || key === 'type') return;
      if (R[v]) link(owner, v);
      let m; XREF.lastIndex = 0;
      while ((m = XREF.exec(v))) link(owner, m[1]);
    } else if (Array.isArray(v)) v.forEach((x) => walk(owner, x, key));
    else if (v && typeof v === 'object') Object.keys(v).forEach((k) => walk(owner, v[k], k));
  }
  Object.values(R).forEach((e) => walk(e.id, e, null));

  // Balloon number of every part on every figure.
  const figNums = {};
  M.figs.forEach((f) => { figNums[f.id] = {}; (f.callouts || []).forEach((c) => { figNums[f.id][c.part] = c.n; }); });
  const figsOfPart = (pid) => M.figs.filter((f) => figNums[f.id][pid]);

  /* ---------- Units ---------- */
  const UNAME = { Nm: 'N·m', L: 'L', mm: 'mm', kPa: 'kPa', C: '°C', kg: 'kg', psi: 'psi', km: 'km', MPa: 'MPa' };
  const num = (n) => {
    const s = String(Math.round(n * 10000) / 10000);
    return Math.abs(n) >= 10000 ? Number(s).toLocaleString('en-US') : s;
  };
  function conv(v, u, isTol) {
    switch (u) {
      case 'Nm': return v < 12 && !isTol ? [Math.round(v * 8.8507), 'in·lb'] : [Math.round(v * 0.73756 * (v < 3 ? 10 : 1)) / (v < 3 ? 10 : 1), 'ft·lb'];
      case 'L': return v < 0.2 ? [Math.round(v * 338.14) / 10, 'fl oz'] : [Math.round(v * 10.5669) / 10, 'US qt'];
      case 'mm': return [v < 1 ? Math.round(v / 25.4 * 10000) / 10000 : v < 30 ? Math.round(v / 25.4 * 1000) / 1000 : Math.round(v / 25.4 * 10) / 10, 'in'];
      case 'kPa': return [Math.round(v * 0.145038), 'psi'];
      case 'MPa': return [Math.round(v * 145.038 / 5) * 5, 'psi'];
      case 'C': return [Math.round(isTol ? v * 1.8 : v * 1.8 + 32), '°F'];
      case 'kg': return [Math.round(v * 2.20462 / 5) * 5, 'lb'];
      case 'km': return [Math.round(v * 0.621371 / 100) * 100, 'mi'];
      case 'psi': return [Math.round(v * 6.89476 / 5) * 5, 'kPa'];
      default: return null;
    }
  }
  function side(s, convert) {
    const one = (x, isTol) => { if (!convert) return [x, UNAME[s.u] || s.u || '']; return conv(x, s.u, isTol); };
    let txt, unit;
    if (Array.isArray(s.v)) {
      const a = one(s.v[0]), b = one(s.v[1]);
      // Small torque ranges must share one unit.
      if (convert && s.u === 'Nm' && a[1] !== b[1]) { a[0] = Math.round(s.v[0] * 8.8507); a[1] = 'in·lb'; b[0] = Math.round(s.v[1] * 8.8507); b[1] = 'in·lb'; }
      txt = num(a[0]) + '–' + num(b[0]); unit = b[1];
    } else {
      const a = one(s.v); txt = num(a[0]); unit = a[1];
      if (s.tol != null) {
        let t;
        if (!convert) t = s.tol;
        else if (s.u === 'Nm' && unit === 'in·lb') t = Math.round(s.tol * 8.8507);
        else t = Math.max(conv(s.tol, s.u, true)[0], s.u === 'Nm' ? 1 : 0);
        txt += ' ±' + num(t);
      }
    }
    return txt + (unit ? ' ' + unit : '');
  }
  function valParts(s) {
    if (s.text) return [s.text, ''];
    const native = (s.pre ? s.pre + ' ' : '') + side(s, false) + (s.post ? ' ' + s.post : '');
    const other = conv(Array.isArray(s.v) ? s.v[0] : s.v, s.u) ? side(s, true) : '';
    if (!other) return [native, ''];
    const nativeFirst = state.units === 'metric' || s.u === 'psi';
    return nativeFirst ? [native, other] : [(s.pre ? s.pre + ' ' : '') + other + (s.post ? ' ' + s.post : ''), side(s, false)];
  }
  const valHTML = (s) => { const [a, b] = valParts(s); return `<span class="v1">${esc(a)}</span>${b ? ` <span class="v2">(${esc(b)})</span>` : ''}`; };
  const valText = (s) => { const [a, b] = valParts(s); return a + (b ? ' (' + b + ')' : ''); };

  /* ---------- Inline markup ---------- */
  function chip(id, label, ctx) {
    const e = R[id];
    if (!e) return `<span class="x x-bad">${esc(label || id)}</span>`;
    const t = esc(label || titleOf(e));
    switch (e.type) {
      case 'part': {
        let fig = '', n = '';
        const order = ctx ? [ctx.fig].concat(ctx.figs || []) : [];
        for (const f of order) { if (f && figNums[f] && figNums[f][id]) { fig = f; n = figNums[f][id]; break; } }
        return `<button type="button" class="x x-part" data-part="${id}"${fig ? ` data-fig="${fig}"` : ''}>${t}${n ? `<b>${n}</b>` : ''}</button>`;
      }
      case 'spec': return `<button type="button" class="x x-spec${e.conf === 't' ? ' unv' : ''}" data-open="${id}">${label ? esc(label) + ' ' : ''}${valHTML(e)}</button>`;
      case 'tool': return `<button type="button" class="x x-tool" data-open="${id}">${t}</button>`;
      case 'fig': return `<a class="x x-fig" href="#${id}" data-fig="${id}">${ic('fig')}${t}</a>`;
      case 'dtc': return `<a class="x x-dtc" href="#${id}">${esc(label || e.code)}</a>`;
      default: return `<a class="x x-doc" href="#${id}">${t}</a>`;
    }
  }
  function rich(t, ctx) {
    return esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(XREF, (m, id, label) => chip(id, label, ctx));
  }
  const plain = (t) => String(t).replace(XREF, (m, id, label) => label || (R[id] ? (R[id].type === 'spec' ? valText(R[id]) : titleOf(R[id])) : id)).replace(/\*\*/g, '');

  /* ---------- Figures ---------- */
  function figSVG(f, opts) {
    opts = opts || {};
    const cos = opts.bare ? '' : (f.callouts || []).map((c) => {
      const p = R[c.part];
      return `<g class="co" data-part="${c.part}" data-n="${c.n}" tabindex="0" role="button" aria-label="${c.n}: ${esc(p ? p.name : c.part)}">` +
        `<line class="co-l" x1="${c.at[0]}" y1="${c.at[1]}" x2="${c.b[0]}" y2="${c.b[1]}"/><circle class="co-d" cx="${c.at[0]}" cy="${c.at[1]}" r="2.6"/>` +
        `<circle class="co-hit" cx="${c.b[0]}" cy="${c.b[1]}" r="19"/><circle class="co-b" cx="${c.b[0]}" cy="${c.b[1]}" r="10.5"/>` +
        `<text class="co-t" x="${c.b[0]}" y="${c.b[1] + 3.8}">${c.n}</text></g>`;
    }).join('');
    return `<svg class="fig-svg${f.modes ? ' modal' : ''}" viewBox="0 0 ${f.w} ${f.h}" data-fig="${f.id}" role="img" aria-label="${esc(f.title)}" preserveAspectRatio="xMidYMid meet">` +
      `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>` +
      `<g class="art">${f.svg}</g><g class="callouts">${cos}</g></svg>`;
  }
  function setMode(root, f, modeId) {
    const mode = f.modes.find((m) => m.id === modeId) || f.modes[0];
    $$('.fig-svg[data-fig="' + f.id + '"] [data-on]', root).forEach((el) => el.classList.toggle('on', el.getAttribute('data-on').split(' ').includes(mode.id)));
    $$('.modes[data-fig="' + f.id + '"] button', root).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode.id)));
    const note = $('.modenote[data-fig="' + f.id + '"]', root);
    if (note) note.innerHTML = rich(mode.note || '', { fig: f.id });
    root.dataset.mode = mode.id;
  }
  const modesHTML = (f) => f.modes ? `<div class="modes" data-fig="${f.id}" role="group" aria-label="Mode">${f.modes.map((m) => `<button type="button" data-act="mode" data-fig="${f.id}" data-mode="${m.id}" aria-pressed="false">${esc(m.label)}</button>`).join('')}</div><div class="modenote" data-fig="${f.id}"></div>` : '';
  function figBox(f, o) {
    o = o || {};
    return `<div class="figbox" data-figbox="${f.id}"><div class="figstage">${figSVG(f)}</div>${modesHTML(f)}` +
      `<div class="figbar"><div class="ft"><b>${esc(f.title)}</b><small>${esc(f.view || '')}</small></div>` +
      (o.link ? `<a class="x" href="#${f.id}" style="display:grid;place-items:center;min-width:44px;border-left:1px solid var(--rule)" aria-label="Open diagram page">${ic('go')}</a>` : '') +
      `<button type="button" data-act="viewer" data-fig="${f.id}" aria-label="Zoom diagram">${ic('expand')}</button></div></div>`;
  }
  function hlPart(root, pid) {
    $$('.co.hl, [data-part].hl', root).forEach((el) => el.classList.remove('hl'));
    if (!pid) return;
    $$('[data-part="' + pid + '"]', root).forEach((el) => {
      el.classList.add('hl');
      if (el.classList.contains('co')) el.parentNode.appendChild(el); // draw on top
    });
  }

  /* ---------- Generic rows ---------- */
  function rowFor(id, o) {
    o = o || {};
    const e = R[id]; if (!e) return '';
    const sub = o.sub != null ? o.sub : (e.type === 'doc' ? (KIND[e.kind] || '') + (e.time ? ' · ' + e.time : '') : e.type === 'fig' ? 'Diagram · ' + (e.view || '') : e.type === 'part' ? (e.loc || 'Component') : e.type === 'tool' ? 'Tool' : e.type === 'dtc' ? e.sys : e.type === 'chapter' ? 'Group ' + e.no : e.type === 'page' ? (e.sub || '') : '');
    const lead = o.lead || (e.type === 'dtc' ? `<span class="tag">${e.code}</span>` : e.type === 'doc' || e.type === 'chapter' ? `<span class="tag">${esc(e.type === 'chapter' ? e.no : (R[e.ch] ? R[e.ch].no : ''))}</span>` : e.type === 'fig' ? `<span class="tag">Fig</span>` : '');
    const inner = `${lead}<span class="rt"><b>${esc(o.title || (e.type === 'dtc' ? e.title : titleOf(e)))}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span>`;
    if (e.type === 'spec') return `<button type="button" class="row" data-open="${id}"><span class="dot ${e.conf === 't' ? 't' : ''}" title="${e.conf === 't' ? 'Not verified' : 'Service manual'}"></span><span class="rt"><b>${esc(e.label)}</b></span><span class="rv">${valHTML(e)}</span></button>`;
    if (e.type === 'part' || e.type === 'tool') return `<button type="button" class="row" data-open="${id}">${inner}${ic('go', 'go')}</button>`;
    return `<a class="row" href="#${id}">${inner}${ic('go', 'go')}</a>`;
  }
  const rows = (ids, o) => ids.length ? `<div class="rows">${ids.map((id) => rowFor(id, o)).join('')}</div>` : '';
  const secH = (t, extra) => `<div class="sec-h"><h2>${esc(t)}</h2>${extra || ''}</div>`;
  const tblock = (cells) => `<dl class="tblock">${cells.filter(Boolean).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const pips = (n) => `<span class="pips" aria-label="Difficulty ${n} of 4">${[1, 2, 3, 4].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;

  function backlinks(id, exclude) {
    const set = refsTo[id] ? Array.from(refsTo[id]) : [];
    const order = { doc: 0, fig: 1, part: 2, dtc: 3, spec: 4, tool: 5, chapter: 6, page: 7 };
    return set.filter((x) => R[x] && !(exclude || []).includes(x) && R[x].type !== 'chapter').sort((a, b) => order[R[a].type] - order[R[b].type] || titleOf(R[a]).localeCompare(titleOf(R[b])));
  }

  /* ---------- Entity cards (used in sheets and as pages) ---------- */
  function card(id) {
    const e = R[id];
    const back = backlinks(id);
    const used = back.length ? secH('Referenced in') + rows(back) : '';
    if (e.type === 'spec') {
      const [a, b] = valParts(e);
      return `<div class="card"><span class="eyebrow">Specification · ${esc(M.specGroups[e.grp] || '')}</span><h1>${esc(e.label)}</h1>` +
        `<div class="bigval">${esc(a)}${b ? `<span class="v2">${esc(b)}</span>` : ''}</div>` +
        (e.note ? `<p>${rich(e.note)}</p>` : '') +
        `<div class="conf"><span class="dot ${e.conf === 't' ? 't' : ''}"></span><span>${e.conf === 't' ? 'Not confirmed against the factory service manual. ' + esc(e.src || 'Check the vehicle placard or owner’s manual before relying on it.') : 'From the 2003 Montero factory service manual' + (e.src ? ', ' + esc(e.src) : '') + '.'}</span></div>${used}</div>`;
    }
    if (e.type === 'part') {
      const figs = figsOfPart(id);
      const specs = (e.specs || []).filter((s) => R[s]);
      return `<div class="card"><span class="eyebrow">Component${R[e.ch] ? ' · Group ' + R[e.ch].no + ' ' + esc(R[e.ch].title) : ''}</span><h1>${esc(e.name)}</h1>` +
        (e.aka ? `<p class="lede">Also called: ${esc(e.aka)}</p>` : '') + (e.desc ? `<p>${rich(e.desc)}</p>` : '') +
        (e.loc ? `<p><strong>Where:</strong> ${rich(e.loc)}</p>` : '') +
        (specs.length ? secH('Specifications') + rows(specs) : '') +
        (figs.length ? secH('Shown in') + `<div class="rows">${figs.map((f) => `<a class="row" href="#${f.id}" data-figjump="${f.id}" data-part="${id}"><span class="bn">${figNums[f.id][id]}</span><span class="rt"><b>${esc(f.title)}</b><small>${esc(f.view || '')}</small></span>${ic('go', 'go')}</a>`).join('')}</div>` : '') +
        (back.filter((x) => R[x].type !== 'fig').length ? secH('Referenced in') + rows(back.filter((x) => R[x].type !== 'fig')) : '') + `</div>`;
    }
    if (e.type === 'tool') {
      return `<div class="card"><span class="eyebrow">Tool${e.no ? ' · ' + esc(e.no) : ''}</span><h1>${esc(e.name)}</h1>${e.desc ? `<p>${rich(e.desc)}</p>` : ''}${e.alt ? `<p><strong>Substitute:</strong> ${rich(e.alt)}</p>` : ''}${used}</div>`;
    }
    if (e.type === 'dtc') {
      return `<div class="card"><span class="eyebrow">Trouble code · ${esc(e.sys)}</span><div class="dtc-code">${e.code}</div><h1>${esc(e.title)}</h1>` +
        (e.note ? `<p>${rich(e.note)}</p>` : '') +
        (e.causes ? secH('Check first') + `<ul>${e.causes.map((c) => `<li>${rich(c)}</li>`).join('')}</ul>` : '') +
        (e.see && e.see.length ? secH('Related') + rows(e.see) : '') +
        (back.filter((x) => !(e.see || []).includes(x)).length ? secH('Referenced in') + rows(back.filter((x) => !(e.see || []).includes(x))) : '') + `</div>`;
    }
    return '';
  }

  /* ---------- Sheet, peek, toast ---------- */
  const sheet = $('#sheet'), sheetBody = $('#sheet-body'), peek = $('#peek'), toastEl = $('#toast');
  function openSheet(html) { sheetBody.innerHTML = html; sheet.hidden = false; $('.sheet-box').scrollTop = 0; hidePeek(); }
  function closeSheet() { sheet.hidden = true; sheetBody.innerHTML = ''; }
  let peekState = null;
  function showPeek(pid, figId) {
    const p = R[pid]; if (!p) return;
    const n = figId && figNums[figId] ? figNums[figId][pid] : '';
    const mentions = $$('#view .x-part[data-part="' + pid + '"]');
    peekState = { pid, i: -1 };
    peek.innerHTML = `${n ? `<span class="bn">${n}</span>` : ''}<span class="pt"><b>${esc(p.name)}</b><small>${mentions.length ? mentions.length + (mentions.length > 1 ? ' mentions' : ' mention') + ' here' : 'Component'}</small></span>` +
      (mentions.length ? `<button type="button" data-act="peek-next" aria-label="Next mention">${ic('down')}</button>` : '') +
      `<button type="button" data-open="${pid}">Details</button><button type="button" class="q" data-act="peek-close" aria-label="Dismiss">${ic('x')}</button>`;
    peek.hidden = false;
  }
  function hidePeek() { peek.hidden = true; peekState = null; }
  let toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 2600); }

  /* ---------- Viewer (pan and zoom) ---------- */
  const viewer = $('#viewer');
  let V = null;
  function openViewer(figId, pid) {
    const f = R[figId]; if (!f) return;
    viewer.innerHTML = `<div class="vh"><b>${esc(f.title)}</b><button type="button" data-act="vz" data-z="1.5" aria-label="Zoom in">+</button><button type="button" data-act="vz" data-z="0.667" aria-label="Zoom out">−</button><button type="button" data-act="vz" data-z="0" aria-label="Reset view">1:1</button><button type="button" data-act="viewer-close" aria-label="Close diagram">${ic('x')}</button></div>` +
      `<div class="vstage figstage">${figSVG(f)}</div>${modesHTML(f)}` +
      `<div class="vleg">${(f.callouts || []).map((c) => `<button type="button" data-act="vleg" data-part="${c.part}"><span class="bn">${c.n}</span><span>${esc(R[c.part] ? R[c.part].name : c.part)}</span></button>`).join('')}</div>`;
    viewer.hidden = false;
    hidePeek();
    const svg = $('.fig-svg', viewer);
    V = { f, svg, vb: [0, 0, f.w, f.h], pts: new Map(), moved: 0, pinch: 0 };
    if (f.modes) setMode(viewer, f, $('#view').dataset.mode || f.modes[0].id);
    if (pid) viewerFocus(pid);
  }
  function closeViewer() { viewer.hidden = true; viewer.innerHTML = ''; V = null; }
  function vApply() { V.svg.setAttribute('viewBox', V.vb.map((n) => Math.round(n * 100) / 100).join(' ')); }
  function vGeom() {
    const r = V.svg.getBoundingClientRect();
    const s = Math.min(r.width / V.vb[2], r.height / V.vb[3]);
    return { r, s, ox: r.left + (r.width - V.vb[2] * s) / 2, oy: r.top + (r.height - V.vb[3] * s) / 2 };
  }
  function vZoom(k, cx, cy) {
    if (!k) { V.vb = [0, 0, V.f.w, V.f.h]; return vApply(); }
    const g = vGeom();
    const px = cx == null ? V.vb[0] + V.vb[2] / 2 : V.vb[0] + (cx - g.ox) / g.s;
    const py = cy == null ? V.vb[1] + V.vb[3] / 2 : V.vb[1] + (cy - g.oy) / g.s;
    const w = Math.min(V.f.w * 1.2, Math.max(V.f.w / 8, V.vb[2] / k)), h = w * V.f.h / V.f.w;
    const fx = (px - V.vb[0]) / V.vb[2], fy = (py - V.vb[1]) / V.vb[3];
    V.vb = [px - fx * w, py - fy * h, w, h]; vApply();
  }
  function viewerFocus(pid) {
    hlPart(viewer, pid);
    $$('.vleg button', viewer).forEach((b) => b.classList.toggle('hl', b.dataset.part === pid));
    const b = $('.vleg button.hl', viewer); if (b) b.scrollIntoView({ block: 'nearest', inline: 'center' });
    const c = (V.f.callouts || []).find((x) => x.part === pid);
    if (c && V.vb[2] < V.f.w * 0.98) { V.vb[0] = (c.at[0] + c.b[0]) / 2 - V.vb[2] / 2; V.vb[1] = (c.at[1] + c.b[1]) / 2 - V.vb[3] / 2; vApply(); }
  }
  viewer.addEventListener('pointerdown', (e) => {
    if (!V || !e.target.closest('.vstage')) return;
    V.pts.set(e.pointerId, [e.clientX, e.clientY]); V.moved = 0; V.downTarget = e.target;
    if (V.pts.size === 2) { const p = Array.from(V.pts.values()); V.pinch = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]); }
  });
  window.addEventListener('pointermove', (e) => {
    if (!V || !V.pts.has(e.pointerId)) return;
    const prev = V.pts.get(e.pointerId); V.pts.set(e.pointerId, [e.clientX, e.clientY]);
    const g = vGeom();
    if (V.pts.size === 1) {
      const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; V.moved += Math.abs(dx) + Math.abs(dy);
      V.vb[0] -= dx / g.s; V.vb[1] -= dy / g.s; vApply();
    } else if (V.pts.size === 2) {
      const p = Array.from(V.pts.values()); const d = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]);
      if (V.pinch) vZoom(d / V.pinch, (p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2);
      V.pinch = d; V.moved += 10;
    }
  });
  const vUp = (e) => {
    if (!V || !V.pts.has(e.pointerId)) return;
    V.pts.delete(e.pointerId); V.pinch = 0;
    if (V.moved < 7 && V.downTarget) { const co = V.downTarget.closest && V.downTarget.closest('.co'); if (co) viewerFocus(co.dataset.part); }
  };
  window.addEventListener('pointerup', vUp); window.addEventListener('pointercancel', vUp);
  viewer.addEventListener('wheel', (e) => { if (!V || !e.target.closest('.vstage')) return; e.preventDefault(); vZoom(e.deltaY < 0 ? 1.2 : 0.83, e.clientX, e.clientY); }, { passive: false });

  /* ---------- Document pages ---------- */
  function blockHTML(b, ctx) {
    if (b.h) return `<h2>${esc(b.h)}</h2>`;
    if (b.h3) return `<h3>${esc(b.h3)}</h3>`;
    if (b.p) return `<p>${rich(b.p, ctx)}</p>`;
    if (b.warn) return `<div class="callout warn"><strong class="k">Warning</strong><span>${rich(b.warn, ctx)}</span></div>`;
    if (b.caution) return `<div class="callout caut"><strong class="k">Caution</strong><span>${rich(b.caution, ctx)}</span></div>`;
    if (b.note) return `<div class="callout note"><strong class="k">Note</strong><span>${rich(b.note, ctx)}</span></div>`;
    if (b.ul) return `<ul>${b.ul.map((x) => `<li>${rich(x, ctx)}</li>`).join('')}</ul>`;
    if (b.table) return `<div class="tablewrap"><table><thead><tr>${b.table.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map((r) => `<tr>${r.map((c) => `<td>${rich(c, ctx)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (b.specs) return rows(b.specs);
    if (b.links) return rows(b.links);
    if (b.fig && R[b.fig]) return `<figure>${figBox(R[b.fig], { link: true })}<figcaption>${rich(R[b.fig].caption || '', { fig: b.fig })}</figcaption></figure>`;
    if (b.steps) {
      return `<ol class="steps">${b.steps.map((s) => {
        const st = typeof s === 'string' ? { t: s } : s;
        const sctx = { fig: st.fig || ctx.fig, figs: ctx.figs };
        const i = ctx.n++;
        return `<li data-step="${i}"><button type="button" class="chk" data-act="chk" aria-label="Step ${i + 1} done"><span>${i + 1}</span></button><div class="st"><div>${rich(st.t, sctx)}</div>` +
          (st.sub ? `<ul>${st.sub.map((x) => `<li>${rich(x, sctx)}</li>`).join('')}</ul>` : '') +
          (st.warn ? `<div class="callout warn"><strong class="k">Warning</strong><span>${rich(st.warn, sctx)}</span></div>` : '') +
          (st.caution ? `<div class="callout caut"><strong class="k">Caution</strong><span>${rich(st.caution, sctx)}</span></div>` : '') +
          (st.note ? `<div class="callout note"><strong class="k">Note</strong><span>${rich(st.note, sctx)}</span></div>` : '') +
          (st.fig && ctx.figs.length > 1 ? `<button type="button" class="figbtn" data-act="dock" data-fig="${st.fig}">${ic('fig')}${esc(R[st.fig] ? R[st.fig].title : '')}</button>` : '') +
          `</div></li>`;
      }).join('')}</ol>`;
    }
    return '';
  }
  function dockHTML(d) {
    const figs = d.figs.map((id) => R[id]).filter(Boolean);
    if (!figs.length) return '';
    return `<div class="dock" id="dock"><div class="figbox">` +
      (figs.length > 1 ? `<div class="figtabs">${figs.map((f, i) => `<button type="button" data-act="dock" data-fig="${f.id}" aria-pressed="${i === 0}">${esc(f.short || f.title)}</button>`).join('')}</div>` : '') +
      `<div class="figstage" id="dock-stage"></div><div id="dock-modes"></div>` +
      `<div class="figbar"><div class="ft"><b id="dock-title"></b><small id="dock-view"></small></div>` +
      `<button type="button" data-act="viewer" id="dock-zoom" aria-label="Zoom diagram">${ic('expand')}</button>` +
      `<button type="button" data-act="dock-toggle" aria-label="Hide or show diagram" id="dock-tg">${ic('up')}</button></div></div></div>`;
  }
  function dockFig(figId, pid) {
    const f = R[figId], dock = $('#dock'); if (!f || !dock) return false;
    if (dock.dataset.fig !== figId) {
      dock.dataset.fig = figId;
      $('#dock-stage').innerHTML = figSVG(f);
      $('#dock-modes').innerHTML = modesHTML(f);
      $('#dock-title').textContent = f.title; $('#dock-view').textContent = f.view || '';
      $('#dock-zoom').dataset.fig = figId;
      $$('.figtabs button', dock).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.fig === figId)));
      if (f.modes) setMode($('#view'), f, $('#view').dataset.mode || f.modes[0].id);
    }
    if (dock.classList.contains('shut')) { dock.classList.remove('shut'); $('#dock-tg').innerHTML = ic('up'); }
    if (pid) hlPart(dock, pid);
    return true;
  }
  function highlightPart(pid, figId) {
    $$('#view .x-part.hl, #view .row.hl').forEach((el) => el.classList.remove('hl'));
    $$('#view .x-part[data-part="' + pid + '"], #view .row[data-part="' + pid + '"]').forEach((el) => el.classList.add('hl'));
    $$('#view .figbox, #view .dock').forEach((box) => hlPart(box, pid));
    showPeek(pid, figId);
  }
  function progress(d) {
    const done = store.get('chk:' + d.id, []);
    $$('#view ol.steps > li').forEach((li) => li.classList.toggle('done', done.includes(+li.dataset.step)));
    const total = $$('#view ol.steps > li').length, bar = $('#prog');
    if (bar && total) { $('i', bar).style.width = (100 * done.length / total) + '%'; $('#prog-n').textContent = done.length + ' / ' + total + ' steps'; }
  }
  function pageDoc(d) {
    const ch = R[d.ch];
    const ctx = { fig: (d.figs || [])[0], figs: d.figs || [], n: 0 };
    const body = d.blocks.map((b) => blockHTML(b, ctx)).join('');
    const hasSteps = ctx.n > 0;
    const tools = (d.tools || []).filter((t) => R[t]);
    const kit = (tools.length || d.supplies) ? `<div class="kit">${tools.length ? `<section><h3>Tools</h3><ul>${tools.map((t) => `<li>${chip(t)}</li>`).join('')}</ul></section>` : ''}${d.supplies ? `<section><h3>Parts and supplies</h3><ul>${d.supplies.map((s) => `<li>${rich(s)}</li>`).join('')}</ul></section>` : ''}</div>` : '';
    const mentioned = refsFrom[d.id] ? Array.from(refsFrom[d.id]) : [];
    const related = (d.related || []).filter((x) => R[x]);
    const back = backlinks(d.id, related);
    const specsUsed = mentioned.filter((x) => R[x].type === 'spec');
    return `<article class="doc${(d.figs || []).length ? ' has-dock' : ''}"><div class="doc-head">` +
      tblock([['Group', ch ? `<a href="#${ch.id}">${ch.no} ${esc(ch.title)}</a>` : '—'], ['Type', KIND[d.kind] || 'Page'], d.level ? ['Difficulty', pips(d.level)] : null, d.time ? ['Time', esc(d.time)] : null, d.fsm ? ['Factory manual', esc(d.fsm)] : null]) +
      `<h1>${esc(d.title)}</h1>${d.summary ? `<p class="lede">${rich(d.summary)}</p>` : ''}${kit}` +
      (hasSteps ? `<div class="progress" id="prog"><span id="prog-n"></span><span class="track"><i></i></span><button type="button" data-act="chk-reset">Reset</button></div>` : '') +
      `</div>${dockHTML(d)}<div class="doc-body">${body}` +
      (specsUsed.length ? `<h2>Specifications used here</h2>${rows(specsUsed)}` : '') +
      (related.length ? `<h2>See also</h2>${rows(related)}` : '') +
      (back.length ? `<h2>Referenced by</h2>${rows(back)}` : '') +
      `</div></article>`;
  }
  function pageFig(f) {
    const ch = R[f.ch];
    const used = backlinks(f.id).filter((x) => R[x].type === 'doc');
    return `<div class="stack narrow">${tblock([['Group', ch ? `<a href="#${ch.id}">${ch.no} ${esc(ch.title)}</a>` : '—'], ['Type', 'Diagram'], ['View', esc(f.view || '—')]])}<h1>${esc(f.title)}</h1>` +
      `<figure>${figBox(f)}<figcaption>${rich(f.caption || '', { fig: f.id })}</figcaption></figure>` +
      ((f.callouts || []).length ? secH('Key') + `<div class="rows">${f.callouts.map((c) => { const p = R[c.part]; return `<button type="button" class="row" data-act="legend" data-part="${c.part}" data-fig="${f.id}"><span class="bn">${c.n}</span><span class="rt"><b>${esc(p ? p.name : c.part)}</b>${p && p.desc ? `<small>${esc(plain(p.desc)).slice(0, 110)}</small>` : ''}</span>${ic('go', 'go')}</button>`; }).join('')}</div>` : '') +
      (used.length ? secH('Used in') + rows(used) : '') + `</div>`;
  }
  function pageChapter(c) {
    const docs = M.docs.filter((d) => d.ch === c.id), figs = M.figs.filter((f) => f.ch === c.id), specs = M.specs.filter((s) => s.ch === c.id);
    return `<div class="stack narrow">${tblock([['Factory manual group', c.no], ['Pages', String(docs.length)], ['Diagrams', String(figs.length)]])}<h1>${esc(c.title)}</h1>${c.intro ? `<p class="lede">${rich(c.intro)}</p>` : ''}` +
      (docs.length ? rows(docs.map((d) => d.id)) : '') +
      (figs.length ? secH('Diagrams') + gallery(figs) : '') +
      (specs.length ? secH('Specifications') + rows(specs.map((s) => s.id)) : '') + `</div>`;
  }
  const gallery = (figs) => `<div class="gallery">${figs.map((f) => `<a class="gcard" href="#${f.id}"><div class="figstage">${figSVG(f, { bare: true })}</div><div class="gt"><b>${esc(f.title)}</b><small>${R[f.ch] ? 'Group ' + R[f.ch].no + ' · ' : ''}${(f.callouts || []).length} callouts</small></div></a>`).join('')}</div>`;

  /* ---------- Static pages ---------- */
  function pageHome() {
    const v = M.vehicle, hero = R[M.home.heroFig];
    const recent = store.get('recent', []).filter((id) => R[id]).slice(0, 4);
    const inprog = M.docs.filter((d) => store.get('chk:' + d.id, []).length).map((d) => d.id).slice(0, 3);
    return `<div class="stack narrow"><div class="hero stack-s"><h1><span>${esc(v.year + ' · ' + v.engine)}</span>Montero</h1>` +
      tblock([['Model', esc(v.model)], ['Engine', esc(v.engineCode)], ['Transmission', esc(v.trans)], ['4WD system', esc(v.fourwd)]]).replace('class="tblock"', 'class="tblock two"') +
      `<p class="lede">${esc(v.blurb)}</p></div>` +
      (inprog.length ? secH('Jobs in progress') + rows(inprog) : '') +
      (hero ? `<figure>${figBox(hero, { link: true })}<figcaption>${rich(hero.caption || '')}</figcaption></figure>` : '') +
      secH('At a glance', `<a href="#specs">All specs</a>`) + `<div class="tiles">${M.home.tiles.map((id) => { const s = R[id]; const [a, b] = valParts(s); return `<button type="button" class="tile" data-open="${id}"><small>${esc(s.short || s.label)}</small><b>${esc(a)}${b ? `<span class="v2">${esc(b)}</span>` : ''}</b></button>`; }).join('')}</div>` +
      secH('Common jobs', `<a href="#contents">All pages</a>`) + rows(M.home.jobs) +
      (recent.length ? secH('Recently opened') + rows(recent) : '') +
      secH('Manual groups') + `<div class="groups">${M.chapters.map((c) => `<a class="group" href="#${c.id}"><span class="gn">${c.no}</span><b>${esc(c.title)}</b><small>${M.docs.filter((d) => d.ch === c.id).length} pages · ${M.figs.filter((f) => f.ch === c.id).length} fig.</small></a>`).join('')}</div>` +
      `<p class="lede" style="font-size:14px">An independent owner’s companion, not a Mitsubishi publication. <a href="#about">How the numbers were checked</a>.</p></div>`;
  }
  function pageContents() {
    return `<div class="stack narrow"><h1>Manual</h1><p class="lede">Organised by the factory service manual’s group numbers, so every page here points you to the matching section of the full manual.</p>` +
      M.chapters.map((c) => { const docs = M.docs.filter((d) => d.ch === c.id); return docs.length ? secH(c.no + ' · ' + c.title, `<a href="#${c.id}">Group page</a>`) + rows(docs.map((d) => d.id), { lead: ' ' }) : ''; }).join('') + `</div>`;
  }
  function pageDiagrams() {
    return `<div class="stack narrow"><h1>Diagrams</h1><p class="lede">Every numbered balloon is a link. Tap one to see what it is, its specifications and every procedure that touches it.</p>${gallery(M.figs)}</div>`;
  }
  function pageSpecs() {
    const groups = Object.keys(M.specGroups);
    const f = state.specFilter;
    return `<div class="stack narrow"><h1>Specifications</h1><div class="chips" role="group" aria-label="Filter">${[['all', 'All']].concat(groups.map((g) => [g, M.specGroups[g]])).map(([g, l]) => `<button type="button" data-act="specfilter" data-g="${g}" aria-pressed="${f === g}">${esc(l)}</button>`).join('')}</div>` +
      `<p class="lede" style="font-size:14px"><span class="dot" style="display:inline-block"></span> factory service manual &nbsp; <span class="dot t" style="display:inline-block"></span> not verified, check before relying on it</p>` +
      groups.filter((g) => f === 'all' || f === g).map((g) => secH(M.specGroups[g]) + rows(M.specs.filter((s) => s.grp === g).map((s) => s.id))).join('') + `</div>`;
  }
  function dtcResults(q) {
    q = q.trim().toUpperCase().replace(/\s+/g, '');
    if (!q) return '';
    const hits = M.dtcs.filter((d) => d.code.includes(q)).slice(0, 12);
    return hits.length ? rows(hits.map((d) => d.id)) : `<p class="empty">No stored page for “${esc(q)}”. Codes starting P0 are generic OBD-II and any code reader’s description applies; the list below covers the codes this truck’s engine computer sets.</p>`;
  }
  function pageDiagnose() {
    const syms = M.docs.filter((d) => d.kind === 'symptom');
    const sys = {}; M.dtcs.forEach((d) => { (sys[d.sys] = sys[d.sys] || []).push(d.id); });
    return `<div class="stack narrow"><h1>Diagnose</h1><label class="field" for="dtc-q">${ic('diag')}<input id="dtc-q" type="search" inputmode="text" autocomplete="off" autocapitalize="characters" placeholder="Enter a code, e.g. P0301" value="${esc(state.dtc)}"></label><div id="dtc-out">${dtcResults(state.dtc)}</div>` +
      secH('By symptom') + rows(syms.map((d) => d.id), { lead: ' ' }) +
      Object.keys(sys).map((s) => secH('Codes · ' + s) + rows(sys[s])).join('') + `</div>`;
  }
  function searchResults(q) {
    const toks = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!toks.length) return `<p class="empty">Search parts, procedures, torque values, fluids, tools and trouble codes.</p>`;
    const out = [];
    INDEX.forEach((it) => {
      let score = 0;
      for (const t of toks) {
        let s = 0;
        if (it.t.startsWith(t)) s = 12; else if ((' ' + it.t).includes(' ' + t)) s = 9; else if (it.t.includes(t)) s = 6; else if (it.k.includes(t)) s = 4; else if (it.b.includes(t)) s = 1;
        if (!s) { score = 0; break; }
        score += s;
      }
      if (score) out.push([score + it.w, it.id]);
    });
    out.sort((a, b) => b[0] - a[0]);
    return out.length ? rows(out.slice(0, 40).map((x) => x[1])) : `<p class="empty">Nothing found for “${esc(q)}”. Try a part name, a system, or a code such as P0171.</p>`;
  }
  function pageSearch() {
    return `<div class="stack narrow"><h1>Search</h1><label class="field" for="q">${ic('search')}<input id="q" type="search" autocomplete="off" placeholder="oil filter, lug nut, 4WD light…" value="${esc(state.q)}"></label><div id="q-out">${searchResults(state.q)}</div></div>`;
  }
  function scheduleRows() {
    const odo = parseFloat(state.odo), unit = state.odoUnit;
    const mi = isNaN(odo) ? null : (unit === 'km' ? odo * 0.621371 : odo);
    const items = M.schedule.map((s) => {
      let next = null, dist = null;
      if (mi != null && s.mi) { next = Math.ceil((mi + 1) / s.mi) * s.mi; if (s.once && mi >= s.mi) next = null; dist = next == null ? null : next - mi; }
      return { s, next, dist };
    });
    if (mi != null) items.sort((a, b) => (a.dist == null ? 1e9 : a.dist) - (b.dist == null ? 1e9 : b.dist));
    const f = (m) => unit === 'km' ? num(Math.round(m * 1.609344 / 100) * 100) + ' km' : num(Math.round(m)) + ' mi';
    return `<div class="rows">${items.map(({ s, next, dist }) => {
      const iv = s.mi ? 'Every ' + num(s.mi) + ' mi (' + num(Math.round(s.mi * 1.609344 / 1000) * 1000) + ' km)' + (s.mo ? ' or ' + s.mo + ' months' : '') : s.when;
      const due = dist != null ? `<span class="rv">${f(next)}<span class="v2">in ${f(dist)}</span></span>` : '';
      const inner = `<span class="tag">${esc(s.act)}</span><span class="rt"><b>${esc(s.item)}</b><small>${esc(s.when && s.mi ? s.when : iv)}${s.severe ? ' · Severe use: ' + esc(s.severe) : ''}</small></span>${due}`;
      return s.doc && R[s.doc] ? `<a class="row" href="#${s.doc}">${inner}</a>` : `<div class="row" style="cursor:default">${inner}</div>`;
    }).join('')}</div>`;
  }
  function pageSchedule() {
    return `<div class="stack narrow">${tblock([['Group', '00 General'], ['Type', 'Reference'], ['Factory manual', '00-34 to 00-36']])}<h1>Maintenance schedule</h1><p class="lede">Intervals from the 2003 factory schedule. Enter the odometer reading to see what comes due next.</p>` +
      `<div class="field"><label for="odo" style="font:600 12px var(--mono);text-transform:uppercase;letter-spacing:.06em;color:var(--ink2)">Odometer</label><input id="odo" type="number" inputmode="numeric" min="0" placeholder="e.g. 210000" value="${esc(state.odo)}"><select id="odo-unit" aria-label="Odometer unit"><option value="km"${state.odoUnit === 'km' ? ' selected' : ''}>km</option><option value="mi"${state.odoUnit === 'mi' ? ' selected' : ''}>mi</option></select></div>` +
      `<div id="sched-out">${scheduleRows()}</div>` +
      `<div class="callout note"><strong class="k">Severe use</strong><span>${rich(M.scheduleNote)}</span></div></div>`;
  }
  function pageAbout() {
    return `<div class="stack narrow"><h1>About this manual</h1>${M.about.map((b) => blockHTML(b, { figs: [], n: 0 })).join('')}` +
      secH('Preferences') + menuHTML() + `</div>`;
  }
  function offlineHTML() {
    const o = window.MMOffline; if (!o) return '';
    const v = o.version ? ' Version ' + o.version + '.' : '';
    const msg = {
      ready: 'Saved on this device: the manual opens with no signal.' + v + ' On a phone, add it to the home screen so the copy is kept.',
      saving: 'Saving a copy to this device…',
      updated: 'A newer version is saved.' + v,
      failed: 'An offline copy could not be saved. It will try again the next time you open the manual with a connection.',
      unsupported: 'This browser cannot keep an offline copy.'
    }[o.state];
    return `<div id="offl"><span class="eyebrow">Offline use</span><p class="offl">${msg}</p>${o.state === 'updated' ? '<button type="button" class="btn" data-act="reload">Reload to use it</button>' : ''}</div>`;
  }
  function menuHTML() {
    return `<div class="menu"><div><span class="eyebrow">Units shown first</span><div class="seg"><button type="button" data-act="units" data-u="metric" aria-pressed="${state.units === 'metric'}">Metric (N·m, L)</button><button type="button" data-act="units" data-u="us" aria-pressed="${state.units === 'us'}">US (ft·lb, qt)</button></div></div>` +
      `<button type="button" class="btn" data-act="wake">Keep the screen on while I work</button><button type="button" class="btn" data-act="reset-all">Clear all step checkmarks</button>${offlineHTML()}</div>`;
  }
  const STATIC = { home: pageHome, contents: pageContents, diagrams: pageDiagrams, specs: pageSpecs, diagnose: pageDiagnose, search: pageSearch, schedule: pageSchedule, about: pageAbout };
  const TAB_OF = (id) => {
    if (STATIC[id]) return id === 'schedule' || id === 'about' ? 'contents' : id === 'search' ? '' : id;
    const e = R[id]; if (!e) return '';
    if (e.type === 'fig') return 'diagrams';
    if (e.type === 'spec') return 'specs';
    if (e.type === 'dtc' || (e.type === 'doc' && e.kind === 'symptom')) return 'diagnose';
    return 'contents';
  };

  /* ---------- Search index ---------- */
  const INDEX = Object.values(R).map((e) => {
    const texts = [];
    (function grab(v, k) { if (typeof v === 'string') { if (k !== 'svg' && k !== 'id' && k !== 'type') texts.push(plain(v)); } else if (Array.isArray(v)) v.forEach((x) => grab(x, k)); else if (v && typeof v === 'object') Object.keys(v).forEach((kk) => grab(v[kk], kk)); })(e, null);
    const w = { doc: 3, fig: 2.5, part: 2, spec: 2, dtc: 1.5, tool: 1, chapter: 1, page: 1 }[e.type];
    return { id: e.id, t: (titleOf(e) + (e.code ? ' ' + e.code : '')).toLowerCase(), k: ((e.kw || '') + ' ' + (e.aka || '')).toLowerCase(), b: texts.join(' ').toLowerCase(), w };
  });

  /* ---------- Router ---------- */
  const view = $('#view');
  const hist = []; const scrolls = {};
  let current = null;
  function render(keepScroll) {
    const id = (location.hash || '#home').slice(1) || 'home';
    const prev = current; current = id;
    if (prev && prev !== id) scrolls[prev] = window.scrollY;
    let isBack = false;
    if (!keepScroll && prev !== id) { if (hist.length > 1 && hist[hist.length - 2] === id) { hist.pop(); isBack = true; } else hist.push(id); }
    closeSheet(); if (!viewer.hidden) closeViewer(); hidePeek();
    const e = R[id];
    let html, title = 'Montero';
    if (STATIC[id]) html = STATIC[id]();
    else if (!e) html = `<div class="stack narrow"><h1>Page not found</h1><p class="lede">Nothing in this manual is called “${esc(id)}”.</p><a class="btn" href="#search">Search the manual</a></div>`;
    else if (e.type === 'doc') { html = pageDoc(e); title = e.title; }
    else if (e.type === 'fig') { html = pageFig(e); title = e.title; }
    else if (e.type === 'chapter') { html = pageChapter(e); title = e.title; }
    else { html = `<div class="narrow">${card(id)}</div>`; title = titleOf(e); }
    view.innerHTML = html;
    view.dataset.page = id;
    $('#bar-back').hidden = id === 'home';
    $('#bar-sub').textContent = id === 'home' ? 'Workshop companion' : title;
    const tab = TAB_OF(id);
    $$('#tabs a').forEach((a) => { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (e && e.type === 'doc') { if ((e.figs || []).length) { delete view.dataset.mode; dockFig(e.figs[0]); } progress(e); }
    $$('.figbox[data-figbox]', view).forEach((box) => { const f = R[box.dataset.figbox]; if (f.modes) setMode(box, f, f.modes[0].id); });
    if (e && (e.type === 'doc' || e.type === 'fig')) { const r = [id].concat(store.get('recent', []).filter((x) => x !== id)).slice(0, 8); store.set('recent', r); }
    if (!keepScroll) window.scrollTo(0, isBack ? (scrolls[id] || 0) : 0);
    if (id === 'search') { const q = $('#q'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }
  }
  window.addEventListener('hashchange', () => render(false));

  /* ---------- Events ---------- */
  let wake = null;
  document.addEventListener('click', (ev) => {
    const t = ev.target;
    const act = t.closest('[data-act]');
    const page = R[current];
    // Balloons in the dock and in inline figures
    const co = t.closest('.co');
    if (co && !t.closest('#viewer')) { highlightPart(co.dataset.part, co.closest('.fig-svg').dataset.fig); return; }
    // Part chips in text
    const pc = t.closest('.x-part');
    if (pc) {
      const pid = pc.dataset.part, fig = pc.dataset.fig;
      if (fig && $('#dock')) { dockFig(fig, pid); highlightPart(pid, fig); }
      else if (fig) highlightPart(pid, fig);
      else openSheet(card(pid));
      return;
    }
    const fj = t.closest('[data-figjump]');
    if (fj) { ev.preventDefault(); closeSheet(); openViewer(fj.dataset.figjump, fj.dataset.part); return; }
    const fl = t.closest('a.x-fig');
    if (fl && page && page.type === 'doc' && (page.figs || []).includes(fl.dataset.fig) && !t.closest('#sheet')) { ev.preventDefault(); dockFig(fl.dataset.fig); $('#dock').scrollIntoView({ block: 'nearest' }); return; }
    const op = t.closest('[data-open]');
    if (op) { openSheet(card(op.dataset.open)); return; }
    if (!act) return;
    const a = act.dataset.act;
    if (a === 'back') { if (hist.length > 1) history.back(); else location.hash = '#home'; }
    else if (a === 'close-sheet') closeSheet();
    else if (a === 'menu') openSheet(`<div class="card"><h1>Preferences</h1>${menuHTML()}<a class="btn" href="#about">About and sources</a><a class="btn" href="#schedule">Maintenance schedule</a></div>`);
    else if (a === 'units') { state.units = act.dataset.u; store.set('units', state.units); closeSheet(); render(true); toast(state.units === 'us' ? 'Showing ft·lb and quarts first' : 'Showing N·m and litres first'); }
    else if (a === 'wake') {
      if (wake) { wake.release(); wake = null; toast('Screen can sleep again'); }
      else if (navigator.wakeLock) navigator.wakeLock.request('screen').then((w) => { wake = w; toast('Screen will stay on'); }).catch(() => toast('This viewer does not allow keeping the screen on'));
      else toast('This browser cannot keep the screen on');
    }
    else if (a === 'reload') location.reload();
    else if (a === 'reset-all') { M.docs.forEach((d) => store.del('chk:' + d.id)); closeSheet(); render(true); toast('All checkmarks cleared'); }
    else if (a === 'chk') { const li = act.closest('li'); const i = +li.dataset.step; let done = store.get('chk:' + current, []); done = done.includes(i) ? done.filter((x) => x !== i) : done.concat(i); store.set('chk:' + current, done); progress(page); }
    else if (a === 'chk-reset') { store.del('chk:' + current); progress(page); }
    else if (a === 'dock') { dockFig(act.dataset.fig); }
    else if (a === 'dock-toggle') { const d = $('#dock'); d.classList.toggle('shut'); act.innerHTML = ic(d.classList.contains('shut') ? 'down' : 'up'); }
    else if (a === 'viewer') openViewer(act.dataset.fig, peekState && peekState.pid);
    else if (a === 'viewer-close') closeViewer();
    else if (a === 'vz') vZoom(parseFloat(act.dataset.z));
    else if (a === 'vleg') viewerFocus(act.dataset.part);
    else if (a === 'mode') { const root = act.closest('#viewer') || act.closest('.figbox') || view; setMode(root, R[act.dataset.fig], act.dataset.mode); if (root !== viewer) view.dataset.mode = act.dataset.mode; }
    else if (a === 'legend') { highlightPart(act.dataset.part, act.dataset.fig); $('.figbox', view).scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    else if (a === 'peek-close') { hidePeek(); $$('#view .hl').forEach((el) => el.classList.remove('hl')); }
    else if (a === 'peek-next') { const ms = $$('#view .x-part[data-part="' + peekState.pid + '"]'); if (ms.length) { peekState.i = (peekState.i + 1) % ms.length; ms[peekState.i].scrollIntoView({ block: 'center', behavior: 'smooth' }); } }
    else if (a === 'specfilter') { state.specFilter = act.dataset.g; render(true); }
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') { if (!sheet.hidden) closeSheet(); else if (!viewer.hidden) closeViewer(); else hidePeek(); }
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList && ev.target.classList.contains('co')) { ev.preventDefault(); ev.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });
  document.addEventListener('input', (ev) => {
    const el = ev.target;
    if (el.id === 'q') { state.q = el.value; $('#q-out').innerHTML = searchResults(state.q); }
    else if (el.id === 'dtc-q') { state.dtc = el.value; $('#dtc-out').innerHTML = dtcResults(state.dtc); }
    else if (el.id === 'odo') { state.odo = el.value; store.set('odo', state.odo); $('#sched-out').innerHTML = scheduleRows(); }
    else if (el.id === 'odo-unit') { state.odoUnit = el.value; store.set('odoUnit', state.odoUnit); $('#sched-out').innerHTML = scheduleRows(); }
  });
  document.addEventListener('submit', (ev) => ev.preventDefault());

  /* ---------- Boot ---------- */
  function start(saved) {
    saved = saved || {};
    state.q = saved.q || ''; state.dtc = saved.dtc || '';
    state.odo = saved.odo != null ? saved.odo : store.get('odo', '');
    state.odoUnit = saved.odoUnit || store.get('odoUnit', 'km');
    render(false);
  }
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ q: state.q, dtc: state.dtc, odo: state.odo, odoUnit: state.odoUnit }));
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});

  document.addEventListener('mm:offline', () => { const el = document.getElementById('offl'); if (el) el.outerHTML = offlineHTML(); });
  window.MM = { R, refsTo, refsFrom, valText, toast };
})();
