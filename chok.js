// חק לישראל with the Yiddish translation: a reader of its own, brought out by its switch in the settings.
// One file for each parsha (data/chok/N.json, N = place of the parsha, Bereishis is 0), taken down when it is opened and then kept on the phone.
// HAVE lists the parshas that are ready: [a number to raise when the text is corrected or days are added, the days].
window.Chok = (() => {
  const HAVE = { 12: [1, '1234567'], 13: [1, '1'] }, KEY = 'my-chok', BOX = 'chok-texts';
  const SEC = { torah: 'תורה', haftora: 'הפטרה', neviim: 'נביאים', ksuvim: 'כתובים', mishna: 'משנה', gemara: 'גמרא', zohar: 'זוהר', halacha: 'הלכה', mussar: 'מוסר', shabbos: 'כבוד שבת', orach: 'אור החיים' };
  const DAY = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ליל ו', 'ו'], LONG = ['', 'יום ראשון', 'יום שני', 'יום שלישי', 'יום רביעי', 'יום חמישי', 'ליל ששי', 'יום ששי'];
  const $ = id => document.getElementById(id), T = {};
  let A, me = { yi: false, rs: true, done: {} }, at = null, cur = null;
  try { me = { ...me, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(me)); } catch (e) {} };
  const css = `#chok{display:flex;flex-direction:column;background:var(--bg);padding-top:env(safe-area-inset-top);font-family:"Noto Serif Hebrew",serif;--f:var(--cfs,24px)}
#chok .cb{display:flex;align-items:center;min-height:54px;border-bottom:1px solid var(--line);flex:none;padding:0 4px}#chok .cb>button{width:48px;height:48px;display:grid;place-items:center;color:var(--rub);flex:none}#chok .cb .nm{flex:1;width:auto;display:block;text-align:center;color:var(--ink);font:700 17px/1.25 "Noto Sans Hebrew",sans-serif;height:auto;padding:5px 0}#chok .cb small{display:block;font-weight:400;font-size:13px;color:var(--soft)}#chok .cb .nm::after{content:none}
#chok .cd{display:flex;gap:6px;padding:10px 14px 2px;flex:none}#chok .cd button{flex:1;min-height:40px;text-align:center;border-radius:12px;background:var(--card);font:400 15px/1 "Noto Sans Hebrew",sans-serif;white-space:nowrap}#chok .cd .on{background:var(--cover);color:#fff;font-weight:700}#chok .cd .no{opacity:.4}#chok .cd i{font-style:normal;font-size:12px}
#chok .cp{display:flex;gap:4px;padding:0 10px;border-bottom:1px solid var(--line);overflow-x:auto;overscroll-behavior-x:contain;touch-action:pan-x;scrollbar-width:none;flex:none}#chok .cp::-webkit-scrollbar{display:none}#chok .cp button{flex:none;min-height:44px;padding:0 8px;font:400 16px/1 "Noto Sans Hebrew",sans-serif;color:var(--soft);border-bottom:3px solid transparent}#chok .cp .on{color:var(--rub);font-weight:700;border-color:var(--rub)}#chok .cp i{font-style:normal;color:light-dark(#2f7d55,#7fd0a5);font-size:13px}
#chok .ct{flex:1;overflow-x:hidden;overflow-y:auto;overscroll-behavior:none;touch-action:pan-y;padding:14px 20px 40px;font-size:var(--f);line-height:1.62}
#chok h3{font:700 calc(var(--f)*.92)/1.4 "Noto Serif Hebrew",serif;color:var(--rub);text-align:center;margin:0 0 4px}#chok h3 small{font-weight:400;font-size:.68em;color:var(--soft)}
#chok .kv{font-size:max(13px,calc(var(--f)*.55));line-height:1.55;color:var(--soft);text-align:center;margin:0 0 12px;text-wrap:balance}
#chok .u{margin:0 0 16px}#chok p{margin:0;overflow-wrap:break-word}#chok .hh sup{font-size:.6em;color:var(--rub);vertical-align:baseline;margin-inline-end:.35em;line-height:1}#chok .hh{text-align:justify}#chok small{font-size:.66em;color:var(--soft)}
#chok .g{font-size:.7em;line-height:1.6;color:var(--soft);margin:2px 0 0}
#chok .bt{display:flex;gap:8px;margin:7px 0 0}#chok .bt button{min-height:38px;padding:0 18px;border:1px solid var(--line);border-radius:19px;font:700 14px/1 "Noto Sans Hebrew",sans-serif;color:var(--rub)}#chok .bt [aria-pressed=true]{background:var(--cover);border-color:var(--cover);color:#fff}
#chok .y{background:var(--card);border-inline-start:3px solid var(--rub);border-radius:4px 12px 12px 4px;padding:10px 14px;margin:10px 0 0;font-size:.76em;line-height:1.66}#chok .y b{color:var(--rub)}#chok .y p+p{margin-top:.45em}#chok .y em,#chok .r em{display:block;font:700 12px/1.4 "Noto Sans Hebrew",sans-serif;color:var(--soft);margin-bottom:3px}#chok .y small{font-size:.82em}
#chok .r{font-family:Rashi,"Noto Serif Hebrew",serif;font-size:.8em;line-height:1.7;margin:10px 2px 0}#chok .r b{font-family:"Noto Serif Hebrew",serif;font-size:.95em}#chok .r small{font-family:"Noto Serif Hebrew",serif;font-size:.74em}
#chok .ce{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:none;border-top:1px solid var(--line);padding:9px 16px calc(env(safe-area-inset-bottom) + 9px);font:400 15px/1.2 "Noto Sans Hebrew",sans-serif}#chok .ce .al{display:flex;align-items:center;gap:10px;min-height:44px;color:var(--soft)}#chok .ce .al i{width:44px;height:26px;border-radius:13px;background:light-dark(#cfc4c9,#56444d);position:relative;flex:none}#chok .ce .al i::after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:inset-inline-start .15s}#chok .ce .al[aria-checked=true] i{background:var(--cover)}#chok .ce .al[aria-checked=true] i::after{inset-inline-start:21px}
#chok .ce .nx{background:var(--cover);color:#fff;border-radius:22px;min-height:44px;padding:0 22px;font-weight:700}#chok button:active{opacity:.55}
#chok .ms{text-align:center;padding:60px 20px;color:var(--soft);font-size:18px}#chok .ms button{display:block;margin:18px auto 0;min-height:46px;padding:0 24px;border-radius:23px;background:var(--cover);color:#fff;font-weight:700}
#chok.wide .ct{padding:0;background:linear-gradient(to left,var(--bg) 52%,var(--line) 52%,var(--line) calc(52% + 1px),var(--card) calc(52% + 1px)) local}#chok.wide .rw{display:grid;grid-template-columns:52% 48%}#chok.wide .rw>div{padding:0 26px 20px}#chok.wide .rw:first-child>div{padding-top:14px}#chok.wide .rw:last-child>div{padding-bottom:50px}#chok.wide .y{background:none;border:0;border-radius:0;padding:0;margin:0 0 10px;font-size:.8em}#chok.wide .bt{display:none}#chok.wide .u{margin:0}#chok.wide .one{display:block}#chok.wide .one>div{max-width:none}#chok.wide .solo{background:var(--bg)}#chok.wide .solo .rw{display:block;max-width:760px;margin:auto}
#chokgo{display:flex;align-items:center;gap:14px;width:100%;margin-top:10px;background:var(--card);border-radius:14px;padding:12px 18px;min-height:64px}#chokgo:active{opacity:.45}#chokgo b{font:700 23px/1.1 "Noto Serif Hebrew",serif}#chokgo span{flex:1;font-size:14px;line-height:1.35;color:var(--soft)}#chokgo strong{font-size:20px;color:var(--rub);line-height:1;direction:ltr;unicode-bidi:isolate}`;
  // what is learned now: [parsha, day]. Night belongs to the next day; from Motzei Shabbos it is the next parsha.
  function today() {
    const C = A.clock(), n = C.heb, w = n % 7, i = Day.leyn(w === 6 ? n : n + 6 - w, C.il);
    return [i, w === 6 ? 7 : w === 5 ? C.heb !== C.n ? 6 : 7 : w + 1];
  }
  const sec = (p = at.p, d = at.d) => T[p]?.days[d];
  const ticks = (p, d) => me.done[p + '/' + d] || [];
  async function load(p) {
    if (T[p]) return T[p];
    const u = `data/chok/${p}.json?v=${HAVE[p][0]}`, c = await window.caches?.open(BOX).catch(() => null);
    let r = await c?.match(u);
    if (!r) { r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw r.status; if (c) { for (const k of await c.keys()) if (k.url.includes(`/chok/${p}.json`)) await c.delete(k); await c.put(u, r.clone()); } }
    return T[p] = await r.json();
  }
  async function font() { // the Rashi letters come along the first time, and stay
    if (font.on) return; font.on = 1;
    try { const u = 'fonts/rashi-400.woff2', c = await window.caches?.open(BOX).catch(() => null); let r = await c?.match(u); if (!r) { r = await fetch(u); if (!r.ok) throw 0; await c?.put(u, r.clone()); } document.fonts.add(await new FontFace('Rashi', await r.arrayBuffer()).load()); } catch (e) { font.on = 0; }
  }
  const par = s => s.split('\n').map(x => `<p>${x}</p>`).join('');
  const clean = s => s.replace(/\u05c7/g, '\u05b8');
  const isWide = () => innerWidth >= 820;
  const tab = { torah: 'ביאור מקרא', haftora: 'ביאור מקרא', neviim: 'ביאור מקרא', ksuvim: 'ביאור מקרא', mishna: 'ביאור משנה', gemara: 'ביאור גמרא', zohar: 'ביאור זוהר', halacha: 'ביאור הלכה', mussar: 'ביאור מוסר', orach: 'ביאור אור החיים' };
  function card() {
    const b = $('chokgo'); b.hidden = !A.st.chok; if (b.hidden) return;
    const [i, d] = today(), ok = HAVE[i]?.[1].includes(d), n = ok && T[i]?.days[d]?.length;
    b.innerHTML = `<b>חק לישראל</b><span>${i < 0 ? '' : 'פרשת ' + Day.sedra(i)}<br>${LONG[d]}${ok ? '' : ' · קומט נאך'}</span>${ok ? `<strong>${ticks(i, d).length ? (n ? `${ticks(i, d).length}/${n}` : ticks(i, d).length + ' ✓') : '‹'}</strong>` : ''}`;
  }
  function unit(s, u, i, wide) {
    const yi = s.he ? 'ביאור' : 'אידיש', k = i + '', open = cur.open, O = x => wide ? (x === 'r' || x === 'b' ? me.rs : true) : x === 'y' ? open[k + 'y'] ?? me.yi : open[k + x];
    const H = `${u.h ? `<div class="hh">${u.n ? par(clean(u.h)).replace('<p>', `<p><sup>${u.n}</sup>`) : par(clean(u.h))}</div>` : ''}${u.g ? `<p class="g">${u.g}</p>` : ''}`;
    const rash = k2 => u[k2] && O(k2) ? `<div class="r"><em>${k2 === 'b' ? 'רבינו עובדיה מברטנורא' : 'רש״י'}</em>${par(u[k2])}</div>` : '';
    const Y = u.y && O('y') ? `<div class="y"><em>${tab[s.k] || ''}</em>${par(u.y)}</div>` : '', RY = u.ry && O('r') ? `<div class="y"><em>ביאור רש״י</em>${par(u.ry)}</div>` : '';
    if (wide) return `<div class="rw"><div><div class="u">${H + rash('r') + rash('b')}</div></div><div>${Y + RY}</div></div>`;
    const B = (x, t) => u[x] ? `<button data-c="tg" data-x="${k + x}" aria-pressed="${!!O(x)}">${t}</button>` : '', bt = B('y', yi) + B('r', 'רש״י') + B('b', 'ברטנורא');
    return `<div class="u">${H}${bt ? `<div class="bt">${bt}</div>` : ''}${Y}${rash('r')}${RY}${rash('b')}</div>`;
  }
  function draw(top = true) {
    const v = $('chok'), { p, d, k } = at, L = sec(), s = L?.[k], wide = isWide(), old = v.querySelector('.ct')?.scrollTop || 0, done = ticks(p, d);
    v.classList.toggle('wide', wide); v.style.setProperty('--cfs', Math.max(18, Math.min(40, A.st.fs)) + 'px');
    if (!cur || cur.id !== `${p}/${d}/${k}`) cur = { id: `${p}/${d}/${k}`, open: {} };
    const ico = { home: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg>', aa: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>' };
    let body;
    if (!T[p]) body = `<div class="ms">${at.bad ? 'עס איז נישט אראפגעקומען. קוק איבער די אינטערנעט.<button data-c="again">נאכאמאל</button>' : 'לאדט…'}</div>`;
    else if (!s) body = `<div class="ms">${LONG[d]} איז נאך נישט דא</div>`;
    else {
      const solo = s.u.every(u => !u.h), t = `<h3>${SEC[s.k]}${s.ref ? ` <small>${s.ref}</small>` : ''}</h3>${s.kav ? `<p class="kv">${s.kav}</p>` : ''}`;
      const intro = s.in ? `<div class="y"><em>הקדמה</em>${par(s.in)}</div>` : '';
      if (solo) body = `<div class="${wide ? 'solo' : ''}">${wide ? '<div class="rw"><div>' : ''}${t}${s.u.map(u => `<div class="y">${par(u.y)}</div>`).join('')}${wide ? '</div></div>' : ''}</div>`;
      else if (wide) body = `<div class="rw"><div>${t}</div><div><h3>${tab[s.k]}${s.he ? '' : ' <small>אידיש</small>'}</h3>${intro}</div></div>` + s.u.map((u, i) => unit(s, u, i, true).replace(`<em>${tab[s.k]}</em>`, '')).join('');
      else body = t + (intro && (cur.open.in ?? me.yi) ? intro.replace('class="y"', 'class="y" style="margin-bottom:14px"') : '') + s.u.map((u, i) => unit(s, u, i, false)).join('');
    }
    if (s?.end) body += wide ? `<div class="rw"><div><p class="kv">${s.end}</p></div><div></div></div>` : `<p class="kv">${s.end}</p>`;
    const last = L && k === L.length - 1;
    v.innerHTML = `<div class="cb"><button data-c="home" aria-label="Home">${ico.home}</button><button class="nm" data-c="pick">חק לישראל<small>פרשת ${Day.sedra(p)} · ${LONG[d]}</small></button><button data-c="set" aria-label="Settings">${ico.aa}</button></div>
    <div class="cd">${DAY.map((x, i) => i ? `<button data-c="day" data-d="${i}" class="${i === d ? 'on' : ''}${T[p] && !sec(p, i) ? ' no' : ''}">${x}${sec(p, i) && ticks(p, i).length >= sec(p, i).length ? '<i> ✓</i>' : ''}</button>` : '').join('')}</div>
    <div class="cp">${(L || []).map((x, i) => `<button data-c="sec" data-i="${i}" class="${i === k ? 'on' : ''}">${SEC[x.k]}${done.includes(x.k) ? '<i> ✓</i>' : ''}</button>`).join('')}</div>
    <div class="ct">${body}</div>${s ? `<div class="ce">${wide ? `<button class="al" role="switch" data-c="rs" aria-checked="${me.rs}"><i></i>${s.k === 'mishna' ? 'ברטנורא' : 'רש״י'}</button>` : `<button class="al" role="switch" data-c="yi" aria-checked="${me.yi}"><i></i>אלעס מיט אידיש</button>`}<button class="nx" data-c="next">${last ? 'געענדיגט ✓' : SEC[L[k + 1].k] + ' ‹'}</button></div>` : ''}`;
    if (wide && s && !s.u.some(u => u.r || u.b)) v.querySelector('.al').style.visibility = 'hidden';
    v.querySelector('.ct').scrollTop = top === true ? 0 : typeof top === 'number' ? top : old;
    const on = v.querySelector('.cp .on'), bar = v.querySelector('.cp'); if (on) bar.scrollLeft += on.getBoundingClientRect().right - bar.getBoundingClientRect().right + 60;
    v.querySelector('.ct').onscroll = () => { clearTimeout(draw.t); draw.t = setTimeout(note, 250); };
  }
  const note = () => { if ($('chok').hidden || !T[at.p]) return; me.at = { p: at.p, d: at.d, k: at.k, y: Math.round($('chok').querySelector('.ct').scrollTop) }; keep(); };
  async function go(p, d, k = 0, y = true) {
    at = { p, d, k }; font(); draw(y);
    if (!T[p]) { try { await load(p); } catch (e) { at.bad = 1; } if (at.p === p) draw(y); }
    note();
  }
  function open() {
    const [i, d] = today(), L = Object.keys(HAVE).map(Number), p = HAVE[i] ? i : L.filter(x => x <= i).pop() ?? L[0];
    $('home').hidden = true; $('chok').hidden = false; A.awake();
    const m = me.at; // the same day goes on from where he stopped; otherwise the first part that is not finished
    if (m && m.p === p && (m.d === d || p !== i)) return go(m.p, m.d, m.k, m.y);
    const dd = HAVE[i] ? d : 1; load(p).catch(() => {}).finally(() => { const S = sec(p, dd) || [], f = S.findIndex(s => !ticks(p, dd).includes(s.k)); go(p, dd, Math.max(0, f)); });
  }
  const leave = () => { $('chok').hidden = true; $('home').hidden = false; A.sleep(); A.home(); }, shut = () => { note(); leave(); };
  function tap(e) {
    const b = e.target.closest('button'); if (!b) return; const c = b.dataset.c;
    if (c === 'home') shut();
    else if (c === 'set') A.settings();
    else if (c === 'day') go(at.p, +b.dataset.d, Math.max(0, (sec(at.p, +b.dataset.d) || []).findIndex(s => !ticks(at.p, +b.dataset.d).includes(s.k))));
    else if (c === 'sec') go(at.p, at.d, +b.dataset.i);
    else if (c === 'again') go(at.p, at.d, at.k);
    else if (c === 'yi') { me.yi = !me.yi; cur.open = {}; keep(); draw(false); }
    else if (c === 'rs') { me.rs = !me.rs; keep(); draw(false); }
    else if (c === 'tg') { const x = b.dataset.x; cur.open[x] = b.getAttribute('aria-pressed') !== 'true'; draw(false); }
    else if (c === 'next') {
      const L = sec(), q = at.p + '/' + at.d, D = me.done[q] ||= []; if (!D.includes(L[at.k].k)) D.push(L[at.k].k); keep();
      if (at.k < L.length - 1) go(at.p, at.d, at.k + 1); else { at.k = 0; me.at = null; keep(); leave(); A.tell('געענדיגט חק לישראל פון ' + LONG[at.d] + ' ✓'); }
    }
    else if (c === 'pick') A.show('חק לישראל', Object.keys(HAVE).map(i => `<button class="item" data-chokp="${i}"><span>פרשת ${Day.sedra(+i)}</span></button>`).join(''));
  }
  function init(a) {
    A = a; document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
    const v = document.createElement('main'); v.id = 'chok'; v.className = 'view'; v.hidden = true; v.dir = 'rtl'; v.lang = 'he'; $('teh').after(v); v.addEventListener('click', tap); v.addEventListener('touchend', () => A.steps(), { passive: true });
    $('chokgo').onclick = open;
    $('sheet').addEventListener('click', e => { const b = e.target.closest('[data-chokp]'); if (b) { A.shut(); go(+b.dataset.chokp, at.d, 0); } });
    let w = isWide(); addEventListener('resize', () => { if (!v.hidden && isWide() !== w) draw(false); w = isWide(); });
    addEventListener('pagehide', note); document.addEventListener('visibilitychange', () => { if (!v.hidden) document.hidden ? note() : A.awake(); });
  }
  return { init, card, redraw: () => draw(false), shut, on: () => !!$('chok') && !$('chok').hidden };
})();
