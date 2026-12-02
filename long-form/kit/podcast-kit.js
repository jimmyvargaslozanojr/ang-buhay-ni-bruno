// Kapihan ni Bruno: shared kit for the 16:9 podcast episodes (Ep. 2 onward; Ep. 1 keeps its own copy of this code).
// One episode page = data only (chapters, acting, fact cards, sounds). The kit builds the studio set
// (4 seats with mics: Kevin, Bruno, Vince, Oscar), the wall TV, the camera, fact cards, Nanay's phone,
// the recap card, subtitles, the title card and the outro, and exposes window.__ep for the renderer and mixer.
//
//   import { createPodcast } from '../../kit/podcast-kit.js';
//   await createPodcast({ code: 'bp02', ep: 2, chapters, hold, act, react, cards, recap, phone, snd, music });
//
// cards: { 's.n': html } shows a card when line n of scene s starts (class via cardClass: { 's.n': 'dark' }).
// calls: [{ at: 's.n', until: 's.n', name: 'NANAY ❤️' }] puts a phone call on the wall TV, ringing just before line `at` and hanging up
//   after line `until`. Speakers without a seat (e.g. 'nanay') are heard through it: the TV shows a voice meter and the panel looks up at it.
// Inside a card, <b class="count" data-to="7.8" data-dec="1" data-pre="" data-suf="%"></b> counts up.
import { ease, prog, clamp, actor, el, apply, scheduler, PROJECT } from '/studio/engine.js';
import { lipSyncFromText, mouthAt, blinkAt, idleBob } from '/studio/puppet-kit/puppet.js';
import { logoSVG } from '../../brand/kit/brand.js';
import { steveSVG } from '../../brand/kit/props.js';

const W = 1920, H = 1080, INTRO = 0, OUTRO = 3.2;
const SEAT = { kevin: 330, bruno: 760, vince: 1170, oscar: 1600 };
const SEAT_Y = 1004, SEAT_K = 0.85, HEAD_Y = 557;
const NAMES = ['kevin', 'bruno', 'vince', 'oscar'];
const LISTEN = { bruno: ['neutral', 'cup'], vince: ['neutral', 'idle'], kevin: ['happy', 'idle'], oscar: ['happy', 'idle'] };
const TALK = { bruno: ['deadpan', 'cup'], vince: ['confident', 'present'], kevin: ['excited', 'point'], oscar: ['happy', 'shrug'] };

function setSVG() {
  const FOAM = (x0, y0, cols, rows) => [...Array(cols * rows)].map((_, i) => { const c = i % cols, r = Math.floor(i / cols);
    return `<rect x="${x0 + c * 74}" y="${y0 + r * 74}" width="68" height="68" rx="8" fill="${(c + r) % 2 ? '#3E2A20' : '#4A3226'}"/>`
      + `<path d="M ${x0 + c * 74 + 8} ${y0 + r * 74 + 34} h 52" stroke="#2E1E16" stroke-width="5" opacity=".5"/>`; }).join('');
  return `<defs>
  <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A3A28"/><stop offset="1" stop-color="#3A2418"/></linearGradient>
  <radialGradient id="glowR" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF6B5B" stop-opacity=".35"/><stop offset="1" stop-color="#FF6B5B" stop-opacity="0"/></radialGradient>
  <radialGradient id="lampG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".30"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1920" height="1080" fill="url(#wall)"/>
<circle cx="960" cy="420" r="820" fill="url(#lampG)"/>
${FOAM(60, 330, 7, 4)}${FOAM(1350, 330, 7, 4)}
<rect x="0" y="0" width="1920" height="30" fill="#2A1A12"/>
<g transform="translate(96 104)"><circle cx="230" cy="100" r="260" fill="url(#glowR)"/>
  <rect x="0" y="20" width="470" height="170" rx="24" fill="#21140E" stroke="#140C08" stroke-width="8"/>
  <text x="235" y="88" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-size="46" fill="#FFB0A6" stroke="#FF6B5B" stroke-width="2">KAPIHAN</text>
  <text x="235" y="150" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-size="46" fill="#FFE7A6" stroke="#F2C94C" stroke-width="2">NI BRUNO</text>
  <g transform="translate(420 60)"><path d="M -18 -6 h 36 l -4 40 q -1 8 -9 8 h -10 q -8 0 -9 -8 z" fill="none" stroke="#FFE7A6" stroke-width="5"/><path d="M 18 4 q 14 0 12 12 q -2 10 -14 10" fill="none" stroke="#FFE7A6" stroke-width="5"/></g></g>
<g transform="translate(1270 92)"><rect width="150" height="56" rx="12" fill="#2A0E0C" stroke="#140C08" stroke-width="6"/><text x="75" y="38" text-anchor="middle" font-family="Arial Black" font-size="26" fill="#FF6B5B">ON AIR</text>
  <circle cx="75" cy="28" r="90" fill="url(#glowR)" class="onair"/></g>
<g transform="translate(1480 280)"><rect x="0" y="0" width="340" height="16" rx="4" fill="#7A5034" stroke="#1A1210" stroke-width="4"/>
  ${[['#C0392B', 30], ['#5E9CC8', 92], ['#F2C94C', 154]].map(([c, x]) => `<g transform="translate(${x} 0)"><path d="M 0 0 L 4 -48 L 44 -48 L 48 0 Z" fill="${c}" stroke="#1A1210" stroke-width="4"/><path d="M 46 -40 q 18 0 16 14 q -2 12 -18 10" fill="none" stroke="#1A1210" stroke-width="4"/></g>`).join('')}
  <g transform="translate(240 0)"><rect x="-34" y="-58" width="68" height="58" rx="8" fill="#E9E1D0" stroke="#1A1210" stroke-width="4"/><text x="0" y="-22" text-anchor="middle" font-family="Arial Black" font-size="16" fill="#C0392B">3-in-1</text></g>
  <g transform="translate(305 0) scale(0.42)">${steveSVG({ id: 'pd' })}</g></g>`;
}

function frontSVG({ chips = true, deco = '' } = {}) {
  const nameplate = (x, n, c) => `<g transform="translate(${x} 952)"><rect x="-90" y="-26" width="180" height="52" rx="10" fill="${c}" stroke="#1A1210" stroke-width="5"/>
    <text x="0" y="12" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-size="28" fill="#FFF8EC">${n}</text></g>`;
  const mic = x => `<g transform="translate(${x + 112} 0)"><path d="M 0 800 V 664" stroke="#2A2E36" stroke-width="10"/><rect x="-34" y="790" width="68" height="14" rx="5" fill="#2A2E36" stroke="#1A1210" stroke-width="4"/>
    <rect x="-22" y="568" width="44" height="100" rx="22" fill="#3A3E46" stroke="#1A1210" stroke-width="6"/>${[0, 1, 2, 3].map(i => `<path d="M -16 ${588 + i * 16} h 32" stroke="#6A707A" stroke-width="4"/>`).join('')}</g>`;
  return `<defs><linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A6A40"/><stop offset="1" stop-color="#6E4A30"/></linearGradient></defs>
  ${Object.values(SEAT).map(mic).join('')}
  <path d="M -40 800 H 1960 V 870 H -40 Z" fill="url(#desk)" stroke="#1A1210" stroke-width="7"/><path d="M -40 802 H 1960" stroke="#C08A58" stroke-width="8"/>
  <rect x="-40" y="870" width="2000" height="220" fill="#4A3020"/><path d="M 0 900 H 1920" stroke="#2E1E14" stroke-width="5" opacity=".6"/>
  ${nameplate(SEAT.kevin, 'KEVIN', '#E07A3A')}${nameplate(SEAT.bruno, 'BRUNO', '#2F7DD1')}${nameplate(SEAT.vince, 'VINCE', '#4E9A3A')}${nameplate(SEAT.oscar, 'OSCAR', '#C9A21E')}
  <g transform="translate(${SEAT.bruno - 140} 804)"><path d="M -30 0 L -34 -62 L 34 -62 L 30 0 Z" fill="#FFF" stroke="#1A1210" stroke-width="6"/><rect x="-34" y="-46" width="68" height="22" fill="#C0392B"/>
    <text x="0" y="-29" text-anchor="middle" font-family="Arial Black" font-size="14" fill="#FFF">KAPE</text><path d="M 32 -50 q 26 0 24 18 q -2 16 -26 14" fill="none" stroke="#1A1210" stroke-width="6"/></g>
  <g transform="translate(${SEAT.kevin - 150} 806)"><path d="M -60 0 h 110 v -22 h -110 z" fill="#C0392B" stroke="#1A1210" stroke-width="5"/><path d="M -60 -22 q 0 -26 30 -26 h 84 v 14 h -84 q -14 0 -14 12" fill="#E84F4F" stroke="#1A1210" stroke-width="5"/></g>
  <g transform="translate(${SEAT.vince - 150} 806)"><rect x="-56" y="-12" width="112" height="12" fill="#F7F2EA" stroke="#1A1210" stroke-width="4"/><rect x="-50" y="-24" width="112" height="12" fill="#FFF" stroke="#1A1210" stroke-width="4" transform="rotate(-4)"/>
    <text x="0" y="-30" text-anchor="middle" font-family="Arial Black" font-size="16" fill="#1A1210" transform="rotate(-4)">MEMO</text></g>
  ${chips ? `<g transform="translate(${SEAT.oscar - 150} 806)"><path d="M -44 0 L -52 -96 Q 0 -110 52 -96 L 44 0 Z" fill="#F2C94C" stroke="#1A1210" stroke-width="5"/><path d="M -50 -96 l 8 -10 l 10 8 l 10 -8 l 10 8 l 10 -8 l 10 8 l 10 -8 l 10 8 l 8 -8" fill="none" stroke="#1A1210" stroke-width="4"/>
    <text x="0" y="-48" text-anchor="middle" font-family="Arial Black" font-size="18" fill="#C0392B">CHIPS</text></g>` : ''}
  ${deco}`;
}

export async function createPodcast(cfg) {
  const { code: CODE, ep } = cfg;
  document.body.insertAdjacentHTML('afterbegin', `<div id="frame">
    <div id="world" class="layer"><svg id="set" class="layer" width="1920" height="1080" viewBox="0 0 1920 1080"></svg>
      <div id="tv"><div class="tv-k"></div><div class="tv-t"></div></div>
      <div id="cast" class="layer"></div><svg id="front" class="layer" width="1920" height="1080" viewBox="0 0 1920 1080"></svg></div>
    <div id="ui" class="layer"><div id="bug"><b>KAPIHAN NI BRUNO</b><span>EP. ${ep}</span></div><div id="badge">NON-PARTISAN · MAY SOURCES SA DESCRIPTION</div>
      <div id="cards"></div><div id="subs"></div></div>
    <div id="brand" class="layer"></div></div><div class="controls" id="controls"></div>`);
  const $ = id => document.getElementById(id);
  const RENDER = new URLSearchParams(location.search).has('render');
  if (!RENDER) document.body.classList.add('preview');
  const EP = new URL('../', location.href).pathname;
  const lines = (await (await fetch(EP + 'audio/dialogue/temp/lines.json')).json()).lines;

  // ---------- schedule ----------
  const CHAPTERS = cfg.chapters, NS = CHAPTERS.length, HOLD = cfg.hold || {};
  const S = scheduler(lines, 0);
  const C = {}, T = { sc: {} };
  const nLines = s => lines.filter(l => l.scene_id === s).length;
  for (let s = 1; s <= NS; s++) {
    T.sc[s] = S.t; S.wait(s === 1 ? 0.4 : 1.6);
    C[s] = {};
    for (let n = 1; n <= nLines(s); n++) {
      C[s][n] = S.say(`${CODE}_scene${String(s).padStart(2, '0')}_line${String(n).padStart(2, '0')}`, { gap: 0.38 });
      if (HOLD[`${s}.${n}`]) S.wait(HOLD[`${s}.${n}`]);
    }
    S.wait(0.3);
  }
  T.sc[NS + 1] = S.t;
  const T_END = S.t + 0.8, DURATION = INTRO + T_END + OUTRO, cues = S.cues;
  const keyOf = c => `${c.scene_id}.${+c.id.slice(-2)}`;
  const L = k => { const [s, n] = k.split('.').map(Number); return C[s][n]; };
  const at = (k, d = 0) => L(k).start + d;

  // ---------- set + cast ----------
  $('set').innerHTML = setSVG();
  $('front').innerHTML = frontSVG(cfg.props || {});
  const A = {};
  for (const n of NAMES) A[n] = await actor($('cast'), n, { anchor: [0, 500] });
  const ACT = cfg.act || {}, REACT = cfg.react || {};
  const keys = Object.fromEntries(NAMES.map(n => [n, [{ t: -1, expr: LISTEN[n][0], pose: LISTEN[n][1] }]]));
  for (const c of cues) {
    const k = keyOf(c);
    for (const n of NAMES) {
      const a = n === c.character ? (ACT[k] || TALK[n]) : (REACT[k]?.[n] || LISTEN[n]);
      keys[n].push({ t: c.start - 0.15, expr: a[0], pose: a[1] });
    }
  }
  const MOUTH = Object.fromEntries(NAMES.map(n => [n, []]));
  for (const c of cues) if (MOUTH[c.character]) MOUTH[c.character].push(...lipSyncFromText(c.text, c.start, c.end));
  const TVX = 960, seatX = n => SEAT[n] ?? TVX;
  for (const m of Object.values(MOUTH)) m.sort((a, b) => a.t - b.t);
  const speaking = t => cues.find(c => t >= c.start - 0.05 && t < c.end + 0.1);
  const lastSpeaker = t => { let c = null; for (const x of cues) { if (x.start - 0.05 <= t) c = x; else break; } return c; };
  function charState(name, t, seed) {
    const ks = keys[name]; let i = 0;
    for (let j = 0; j < ks.length; j++) if (ks[j].t <= t) i = j;
    const cur = ks[i], prev = ks[i - 1];
    let pose = cur.pose; const dt = t - cur.t;
    if (prev && dt < 0.3 && prev.pose !== cur.pose) pose = { from: prev.pose, to: cur.pose, k: ease.inOut(dt / 0.3) };
    return { pose, expression: cur.expr, mouth: mouthAt(MOUTH[name], t), blink: blinkAt(t, seed) };
  }

  // ---------- fact cards, recap, phone ----------
  const CARDS = cfg.cards || {}, cardList = [];
  for (const c of cues) {
    const k = keyOf(c), html = CARDS[k]; if (!html) continue;
    const e = el('div', 'card ' + (cfg.cardClass?.[k] || ''), $('cards'), html);
    cardList.push({ e, k, a: c.start + 0.15, b: Math.max(c.end + 1.0, c.start + 3.6), speaker: c.character });
  }
  if (cfg.recap) {
    const r = cfg.recap;
    const e = el('div', 'card yellow', $('cards'), `<div class="k">ANG NATUTUNAN NATIN</div><div class="list">${r.items.map(([, x], i) => `<div class="ri" style="opacity:0"><b>${i + 1}</b>${x}</div>`).join('')}</div>`);
    e.items = [...e.querySelectorAll('.ri')].map((x, i) => ({ r: x, t: at(r.items[i][0], 0.1) }));
    cardList.push({ e, k: r.at, a: at(r.at, 0.1), b: L(r.until).end + 0.6, speaker: L(r.at).character, sticky: true });
  }
  cardList.sort((x, y) => x.a - y.a);
  for (let i = 0; i < cardList.length - 1; i++) cardList[i].b = Math.min(cardList[i].b, cardList[i + 1].a - 0.05);
  let NP = null, NPW = null;
  if (cfg.phone) {
    const p = cfg.phone;
    NP = el('div', 'nphone', $('cards'), `<div class="app"><div class="av">${p.av || '👩'}</div><div>${p.name}<small>online</small></div></div>`
      + p.msgs.map(m => `<div class="msg">${m.text}<i>${m.time}</i></div>`).join(''));
    NPW = { a: at(p.at, -0.2), b: L(p.until).end + 0.6 };
    cardList.push({ e: NP, k: p.at, a: NPW.a, b: NPW.b, speaker: L(p.at).character });
  }
  for (const c of cardList) c.counts = [...c.e.querySelectorAll('.count')];
  const CALLS = (cfg.calls || []).map(c => ({ ...c, a: at(c.at, -1.6), b: L(c.until).end + 0.5 }));
  const callEl = el('div', 'tv-call', $('tv'), `<div class="av">👩</div><div class="nm"></div><div class="st"></div><div class="wave">${'<i></i>'.repeat(9)}</div>`);
  const waveBars = [...callEl.querySelectorAll('.wave i')];

  // ---------- camera ----------
  const shotPos = s => s === 'wide' ? [960, 540, 1] : s.startsWith('two:') ? (([a, b]) => [(SEAT[a] + SEAT[b]) / 2, 520, 1.3])(s.slice(4).split(','))
    : SEAT[s] ? [SEAT[s], HEAD_Y, 1.75] : [TVX, 390, 1.3];
  const RECAPK = new Set((cfg.recap?.items || []).map(x => x[0]));
  const camKeys = [];
  let prev = null;
  cues.forEach((c, i) => {
    const k = keyOf(c), n = +c.id.slice(-2), words = c.text.split(/\s+/).length;
    let shot;
    if (n === 1 && c.scene_id !== 1) shot = 'wide';
    else if (CARDS[k] || k === cfg.phone?.at || RECAPK.has(k) || words <= 5) shot = c.character;
    else if (prev && prev !== c.character && SEAT[prev] && SEAT[c.character] && Math.abs(NAMES.indexOf(prev) - NAMES.indexOf(c.character)) === 1 && i % 2) shot = `two:${prev},${c.character}`;
    else if (i % 4 === 0) shot = 'wide';
    else shot = c.character;
    if (k === '1.1') shot = 'bruno';
    if (k === '1.2' || c === cues[cues.length - 1]) shot = 'wide';
    const up = cardList.find(x => c.start > x.a && c.start < x.b && x.speaker !== c.character && !x.sticky);
    if (up && !CARDS[k]) shot = up.speaker;
    if (cfg.shots?.[k]) shot = cfg.shots[k];
    camKeys.push({ t: Math.max(0, c.start - 0.25), shot });
    prev = c.character;
  });
  camKeys.unshift({ t: -1, shot: 'bruno' });
  for (let s = 2; s <= NS; s++) camKeys.push({ t: T.sc[s], shot: 'wide' });
  camKeys.sort((a, b) => a.t - b.t);
  const CK = camKeys.filter((x, i) => i === 0 || x.shot !== camKeys[i - 1].shot);
  function cam(t) {
    let i = 0; for (let j = 0; j < CK.length; j++) if (CK[j].t <= t) i = j;
    let [fx, fy, z] = shotPos(CK[i].shot);
    z *= 1 + 0.035 * ease.inOut(clamp((t - CK[i].t) / 8));
    fx += 5 * Math.sin(t * 0.23); fy += 3 * Math.sin(t * 0.31);
    z = Math.max(1, z); fx = clamp(fx, W / 2 / z, W - W / 2 / z); fy = clamp(fy, H / 2 / z, H - H / 2 / z);
    return [fx, fy, z];
  }

  // ---------- title card + outro ----------
  const title = el('div', 'title-card', $('ui'), `<div style="width:560px;margin:0 auto">${logoSVG({ id: 'tc' })}</div><div class="ep">KAPIHAN NI BRUNO · EP. ${ep}</div>`);
  const OUT = el('div', 'bb-root', $('brand'));
  el('div', 'bb-bg', OUT); el('div', 'bb-rings', OUT);
  const oLogo = el('div', 'bb-logo', OUT, logoSVG({ id: 'out' })); Object.assign(oLogo.style, { width: '760px', left: '580px', top: '90px' });
  const oShow = el('div', 'bb-show', OUT, 'KAPIHAN NI BRUNO'); oShow.style.top = '560px';
  const oThanks = el('div', 'bb-ep', OUT, cfg.outroLine || 'Salamat sa pakikinig! Hanggang sa susunod na kwentuhan.'); oThanks.style.top = '700px';
  const oFollow = el('div', 'bb-follow', OUT, 'SUBSCRIBE'); oFollow.style.top = '800px';
  function outroFrame(t) {
    OUT.style.display = 'block';
    const k = ease.back(prog(t, 0, 0.45)); oLogo.style.transform = `scale(${0.6 + 0.4 * k}) rotate(${(1 - k) * -6}deg)`; oLogo.style.opacity = prog(t, 0, 0.2);
    const s = ease.back(prog(t, 0.35, 0.4)); oShow.style.opacity = prog(t, 0.35, 0.2); oShow.style.transform = `translateX(-50%) scale(${0.6 + 0.4 * s}) rotate(-2deg)`;
    oThanks.style.opacity = prog(t, 0.7, 0.3);
    const f = ease.back(prog(t, 1.0, 0.4)); oFollow.style.transform = `scale(${f * (1 + 0.03 * Math.sin(t * 8))})`;
    OUT.style.opacity = 1 - prog(t, OUTRO - 0.25, 0.25);
  }

  // ---------- frame ----------
  let lastScene = 0;
  function epFrame(t) {
    const [fx, fy, z] = cam(t);
    $('world').style.transform = `translate(${W / 2}px, ${H / 2}px) scale(${z}) translate(${-fx}px, ${-fy}px)`;
    const toScreenX = wx => W / 2 + (wx - fx) * z;
    const cue = speaking(t), last = lastSpeaker(t);
    const talker = (cue || last || { character: 'bruno' }).character;
    for (const [i, n] of NAMES.entries()) {
      A[n].place(SEAT[n], SEAT_Y, SEAT_K);
      const st = charState(n, t, 3 + i * 4);
      const dir = n === talker ? [0, 0] : SEAT[talker] ? [Math.sign(SEAT[talker] - SEAT[n]) * 0.7, 0] : [clamp((TVX - SEAT[n]) / 700, -0.8, 0.8), -0.7];
      A[n].p.apply({ ...st, y: idleBob(t + i * 0.7) * 0.6, look: dir });
    }
    let s = 1; for (let k = 1; k <= NS; k++) if (t >= T.sc[k]) s = k;
    if (s !== lastScene) { $('tv').querySelector('.tv-k').textContent = CHAPTERS[s - 1][0]; $('tv').querySelector('.tv-t').textContent = CHAPTERS[s - 1][1]; lastScene = s; }
    for (const c of cardList) {
      const o = t < c.a || t > c.b ? 0 : Math.min(prog(t, c.a, 0.3), 1 - prog(t, c.b - 0.3, 0.3));
      if (o <= 0) { c.e.style.opacity = 0; continue; }
      const left = SEAT[c.speaker] ? toScreenX(SEAT[c.speaker]) > W / 2 + 40 : false;
      const k = ease.back(prog(t, c.a, 0.4));
      if (c.e.classList.contains('nphone')) c.e.style.left = (left ? 120 : 1330) + 'px';
      else { c.e.classList.toggle('L', left); c.e.classList.toggle('R', !left); }
      apply(c.e, { opacity: o, transform: `translateY(${(1 - k) * 60}px) rotate(${left ? -1.5 : 1.5}deg) scale(${0.85 + 0.15 * k})` });
      if (c.e.items) for (const it of c.e.items) { const q = prog(t, it.t, 0.3); it.r.style.opacity = q; it.r.style.transform = `translateX(${(1 - ease.out(q)) * 40}px)`; }
      for (const n of c.counts) {
        const d = n.dataset, v = +d.to * ease.out(prog(t, c.a + 0.3, +(d.dur || 1.8)));
        n.textContent = (d.pre || '') + v.toLocaleString('en-US', { minimumFractionDigits: +(d.dec || 0), maximumFractionDigits: +(d.dec || 0) }) + (d.suf || '');
      }
    }
    const call = CALLS.find(c => t >= c.a && t <= c.b);
    $('tv').classList.toggle('calling', !!call);
    if (call) {
      callEl.querySelector('.nm').textContent = call.name || 'NANAY ❤️';
      const ringing = t < at(call.at, 0.6);
      callEl.querySelector('.st').textContent = ringing ? 'tumatawag…' : `voice call · ${Math.floor((t - call.a) / 60)}:${String(Math.floor(t - call.a) % 60).padStart(2, '0')}`;
      callEl.style.transform = ringing ? `rotate(${Math.sin(t * 40) * 1.2}deg)` : '';
      const live = cue && !SEAT[cue.character];
      waveBars.forEach((b, i) => { b.style.height = (live ? 10 + 46 * Math.abs(Math.sin(t * (7 + i * 1.3) + i)) * (0.5 + 0.5 * Math.sin(t * 3.1 + i * 0.7) ** 2) : 6) + 'px'; });
    }
    if (NP) [...NP.querySelectorAll('.msg')].forEach((m, i) => { const q = prog(t, NPW.a + 0.5 + i * 1.6, 0.3); m.style.opacity = q; m.style.transform = `scale(${0.8 + 0.2 * ease.back(q)})`; });
    const tk = Math.min(prog(t, at('1.1', 0.3), 0.4), 1 - prog(t, at('1.2', 2.2), 0.4));
    title.style.opacity = tk; title.style.transform = `scale(${0.7 + 0.3 * ease.back(prog(t, at('1.1', 0.3), 0.45))}) rotate(2deg)`;
    const oa = document.querySelector('.onair'); if (oa) oa.setAttribute('opacity', 0.6 + 0.4 * Math.sin(t * 3));
    $('subs').innerHTML = cue ? `<span class="pill"><span class="who ${cue.character}">${cue.character.toUpperCase()}</span>${cue.text}</span>` : '';
  }
  function frame(t) {
    OUT.style.display = 'none'; $('ui').style.display = $('world').style.display = '';
    if (t >= INTRO + T_END) { $('ui').style.display = 'none'; outroFrame(t - INTRO - T_END); return; }
    epFrame(t - INTRO);
  }

  // ---------- audio cues for the mixer ----------
  const sfx = [];
  for (let s = 2; s <= NS; s++) sfx.push({ t: T.sc[s] + 0.1, name: 'whoosh' });
  for (const [k, d, name] of cfg.snd || []) sfx.push({ t: at(k, d), name });
  for (const c of cardList) if (!c.sticky && !c.e.classList.contains('nphone')) sfx.push({ t: c.a, name: 'pop' });
  if (cfg.recap) for (const [k] of cfg.recap.items) sfx.push({ t: at(k, 0.1), name: 'ping' });
  for (const c of CALLS) sfx.push({ t: c.a + 0.1, name: 'buzz' }, { t: c.a + 0.2, name: 'ping' }, { t: c.a + 0.9, name: 'ping' }, { t: c.b - 0.3, name: 'tap' });
  const music = (cfg.music || [[1, 'warm']]).map(([s, mood]) => ({ t: +(T.sc[s] + INTRO).toFixed(3), mood }));
  const marks = Object.fromEntries(CHAPTERS.map((c, i) => [`${c[0]} · ${c[1]}`, +(T.sc[i + 1] + INTRO).toFixed(2)]));
  window.__ep = {
    duration: DURATION, fps: 30,
    timeline: { code: CODE, music_gain: 0.26, duration: DURATION, intro: INTRO, outro_start: +(INTRO + T_END).toFixed(3),
      cues: cues.map(c => ({ id: c.id, character: c.character, start: +(c.start + INTRO).toFixed(3), end: +(c.end + INTRO).toFixed(3), wav: c.temp_wav, text: c.text })),
      sfx: sfx.map(x => ({ ...x, t: +(x.t + INTRO).toFixed(3) })),
      music: [{ t: 0, mood: 'none' }, ...music, { t: +(INTRO + T_END).toFixed(3), mood: 'none' }],
      stems: [{ t: +(INTRO + T_END).toFixed(3), wav: PROJECT + 'brand/kit/audio/outro.wav' }],
      marks },
    seek(t) { frame(t); return true; },
  };
  if (!RENDER) {
    const fit = Math.min((innerWidth - 24) / 1920, (innerHeight - 70) / 1080); document.body.style.setProperty('--fit', fit);
    const c = $('controls');
    c.innerHTML = `<button id="pp">▶ Play</button><input type="range" id="sc" min="0" max="${DURATION}" step="0.01" value="0"><span id="tt"></span>`;
    let playing = false, t0 = 0, p = +(new URLSearchParams(location.search).get('t') || 0);
    const audio = new Audio(EP + `renders/${CODE}_temp_mix.wav`); audio.preload = 'auto';
    $('pp').onclick = () => { playing = !playing; $('pp').textContent = playing ? '❚❚ Pause' : '▶ Play'; t0 = performance.now() / 1000 - p;
      if (playing) { audio.currentTime = p; audio.play().catch(() => {}); } else audio.pause(); };
    $('sc').oninput = e => { p = +e.target.value; t0 = performance.now() / 1000 - p; audio.currentTime = p; };
    const loop = () => { if (playing) { p = performance.now() / 1000 - t0; if (p > DURATION) { playing = false; audio.pause(); } $('sc').value = p; }
      frame(p); $('tt').textContent = p.toFixed(2) + ' / ' + DURATION.toFixed(1) + ' s'; requestAnimationFrame(loop); };
    loop();
  } else frame(0);
  document.title = 'ready';
}
