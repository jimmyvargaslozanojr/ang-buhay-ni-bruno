// Kapihan ni Bruno, Ep. 1 "Kape, Utang, at ₱170K": the 16:9 podcast long-form.
// Same contract as every episode page: window.__ep = { duration, seek(t), timeline } and document.title 'ready'.
// Picture = a small podcast studio: 4 seats with mics (Kevin, Bruno, Vince, Oscar), a wall TV with the segment,
// fact cards that cite who said what, chapter cards, subtitles, a title card over the fixed intro and a 16:9 outro.
import { ease, prog, clamp, actor, el, apply, scheduler, PROJECT } from '/studio/engine.js';
import { lipSyncFromText, mouthAt, blinkAt, idleBob } from '/studio/puppet-kit/puppet.js';
import { logoSVG } from '../../../brand/kit/brand.js';
import { steveSVG } from '../../../brand/kit/props.js';

const W = 1920, H = 1080, INTRO = 0, OUTRO = 3.2, CODE = 'bp01';
const $ = id => document.getElementById(id);
const RENDER = new URLSearchParams(location.search).has('render');
if (!RENDER) document.body.classList.add('preview');
const EP = new URL('../', location.href).pathname;
const lines = (await (await fetch(EP + 'audio/dialogue/temp/lines.json')).json()).lines;
const lerp = (a, b, k) => a + (b - a) * k;

// ================= schedule =================
const CHAPTERS = [
  ['NGAYONG EPISODE', 'Kape at Utang'], ['BALITA #1', 'Bubuwisan ang kape?!'], ['BALITA #1', 'Ang reaksyon'], ['BALITA #1', 'Pero teka: ang 3-in-1'],
  ['BALITA #2', '₱170K bawat isa?'], ['BALITA #2', 'Ang reaksyon sa ambagan'], ['EXPLAINER', 'May utang ba talaga ako?'], ['RECAP', 'Ang natutunan natin'],
];
const NS = CHAPTERS.length;
const HOLD = { '1.1': 0.8, '1.10': 0.4, '1.12': 0.6, '2.3': 0.3, '2.11': 0.3, '2.12': 0.7, '3.3': 0.4, '3.6': 0.6, '3.10': 0.6, '4.8': 0.5, '4.11': 0.7,
  '4.14': 0.6, '5.4': 0.3, '5.9': 0.3, '5.11': 0.5, '5.12': 0.8, '5.15': 0.4, '6.3': 0.3, '6.4': 0.5, '6.9': 0.8, '7.3': 0.4, '7.11': 0.8, '8.6': 0.5, '8.10': 0.6 };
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
const T_END = S.t + 0.8;
const DURATION = INTRO + T_END + OUTRO;
const cues = S.cues;
const keyOf = c => `${c.scene_id}.${+c.id.slice(-2)}`;
const at = (s, n, d = 0) => C[s][n].start + d;

// ================= set =================
const SEAT = { kevin: 330, bruno: 760, vince: 1170, oscar: 1600 };
const SEAT_Y = 1004, SEAT_K = 0.85;
const FOAM = (x0, y0, cols, rows) => [...Array(cols * rows)].map((_, i) => { const c = i % cols, r = Math.floor(i / cols);
  return `<rect x="${x0 + c * 74}" y="${y0 + r * 74}" width="68" height="68" rx="8" fill="${(c + r) % 2 ? '#3E2A20' : '#4A3226'}"/>`
    + `<path d="M ${x0 + c * 74 + 8} ${y0 + r * 74 + 34} h 52" stroke="#2E1E16" stroke-width="5" opacity=".5"/>`; }).join('');
$('set').innerHTML = `<defs>
  <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A3A28"/><stop offset="1" stop-color="#3A2418"/></linearGradient>
  <radialGradient id="glowR" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF6B5B" stop-opacity=".35"/><stop offset="1" stop-color="#FF6B5B" stop-opacity="0"/></radialGradient>
  <radialGradient id="lampG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".30"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1920" height="1080" fill="url(#wall)"/>
<circle cx="960" cy="420" r="820" fill="url(#lampG)"/>
${FOAM(60, 330, 7, 4)}${FOAM(1350, 330, 7, 4)}
<rect x="0" y="0" width="1920" height="30" fill="#2A1A12"/>
<!-- neon sign -->
<g transform="translate(96 104)"><circle cx="230" cy="100" r="260" fill="url(#glowR)"/>
  <rect x="0" y="20" width="470" height="170" rx="24" fill="#21140E" stroke="#140C08" stroke-width="8"/>
  <text x="235" y="88" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-size="46" fill="#FFB0A6" stroke="#FF6B5B" stroke-width="2">KAPIHAN</text>
  <text x="235" y="150" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-size="46" fill="#FFE7A6" stroke="#F2C94C" stroke-width="2">NI BRUNO</text>
  <g transform="translate(420 60)"><path d="M -18 -6 h 36 l -4 40 q -1 8 -9 8 h -10 q -8 0 -9 -8 z" fill="none" stroke="#FFE7A6" stroke-width="5"/><path d="M 18 4 q 14 0 12 12 q -2 10 -14 10" fill="none" stroke="#FFE7A6" stroke-width="5"/></g></g>
<!-- on-air light -->
<g transform="translate(1270 92)"><rect width="150" height="56" rx="12" fill="#2A0E0C" stroke="#140C08" stroke-width="6"/><text x="75" y="38" text-anchor="middle" font-family="Arial Black" font-size="26" fill="#FF6B5B">ON AIR</text>
  <circle cx="75" cy="28" r="90" fill="url(#glowR)" class="onair"/></g>
<!-- shelf with mugs and Steve -->
<g transform="translate(1480 280)"><rect x="0" y="0" width="340" height="16" rx="4" fill="#7A5034" stroke="#1A1210" stroke-width="4"/>
  ${[['#C0392B', 30], ['#5E9CC8', 92], ['#F2C94C', 154]].map(([c, x]) => `<g transform="translate(${x} 0)"><path d="M 0 0 L 4 -48 L 44 -48 L 48 0 Z" fill="${c}" stroke="#1A1210" stroke-width="4"/><path d="M 46 -40 q 18 0 16 14 q -2 12 -18 10" fill="none" stroke="#1A1210" stroke-width="4"/></g>`).join('')}
  <g transform="translate(240 0)"><rect x="-34" y="-58" width="68" height="58" rx="8" fill="#E9E1D0" stroke="#1A1210" stroke-width="4"/><text x="0" y="-22" text-anchor="middle" font-family="Arial Black" font-size="16" fill="#C0392B">3-in-1</text></g>
  <g transform="translate(305 0) scale(0.42)">${steveSVG({ id: 'pd' })}</g></g>
`;

const nameplate = (x, n, c) => `<g transform="translate(${x} 952)"><rect x="-90" y="-26" width="180" height="52" rx="10" fill="${c}" stroke="#1A1210" stroke-width="5"/>
  <text x="0" y="12" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-size="28" fill="#FFF8EC">${n}</text></g>`;
const mic = x => `<g transform="translate(${x + 112} 0)"><path d="M 0 800 V 664" stroke="#2A2E36" stroke-width="10"/><rect x="-34" y="790" width="68" height="14" rx="5" fill="#2A2E36" stroke="#1A1210" stroke-width="4"/>
  <rect x="-22" y="568" width="44" height="100" rx="22" fill="#3A3E46" stroke="#1A1210" stroke-width="6"/>${[0, 1, 2, 3].map(i => `<path d="M -16 ${588 + i * 16} h 32" stroke="#6A707A" stroke-width="4"/>`).join('')}</g>`;
$('front').innerHTML = `<defs><linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A6A40"/><stop offset="1" stop-color="#6E4A30"/></linearGradient></defs>
  ${Object.values(SEAT).map(mic).join('')}
  <path d="M -40 800 H 1960 V 870 H -40 Z" fill="url(#desk)" stroke="#1A1210" stroke-width="7"/><path d="M -40 802 H 1960" stroke="#C08A58" stroke-width="8"/>
  <rect x="-40" y="870" width="2000" height="220" fill="#4A3020"/><path d="M 0 900 H 1920" stroke="#2E1E14" stroke-width="5" opacity=".6"/>
  ${nameplate(SEAT.kevin, 'KEVIN', '#E07A3A')}${nameplate(SEAT.bruno, 'BRUNO', '#2F7DD1')}${nameplate(SEAT.vince, 'VINCE', '#4E9A3A')}${nameplate(SEAT.oscar, 'OSCAR', '#C9A21E')}
  <g transform="translate(${SEAT.bruno - 140} 804)"><path d="M -30 0 L -34 -62 L 34 -62 L 30 0 Z" fill="#FFF" stroke="#1A1210" stroke-width="6"/><rect x="-34" y="-46" width="68" height="22" fill="#C0392B"/>
    <text x="0" y="-29" text-anchor="middle" font-family="Arial Black" font-size="14" fill="#FFF">KAPE</text><path d="M 32 -50 q 26 0 24 18 q -2 16 -26 14" fill="none" stroke="#1A1210" stroke-width="6"/></g>
  <g transform="translate(${SEAT.kevin - 150} 806)"><path d="M -60 0 h 110 v -22 h -110 z" fill="#C0392B" stroke="#1A1210" stroke-width="5"/><path d="M -60 -22 q 0 -26 30 -26 h 84 v 14 h -84 q -14 0 -14 12" fill="#E84F4F" stroke="#1A1210" stroke-width="5"/></g>
  <g transform="translate(${SEAT.vince - 150} 806)"><rect x="-56" y="-12" width="112" height="12" fill="#F7F2EA" stroke="#1A1210" stroke-width="4"/><rect x="-50" y="-24" width="112" height="12" fill="#FFF" stroke="#1A1210" stroke-width="4" transform="rotate(-4)"/>
    <text x="0" y="-30" text-anchor="middle" font-family="Arial Black" font-size="16" fill="#1A1210" transform="rotate(-4)">MEMO</text></g>
  <g transform="translate(${SEAT.oscar - 150} 806)"><path d="M -44 0 L -52 -96 Q 0 -110 52 -96 L 44 0 Z" fill="#F2C94C" stroke="#1A1210" stroke-width="5"/><path d="M -50 -96 l 8 -10 l 10 8 l 10 -8 l 10 8 l 10 -8 l 10 8 l 10 -8 l 10 8 l 8 -8" fill="none" stroke="#1A1210" stroke-width="4"/>
    <text x="0" y="-48" text-anchor="middle" font-family="Arial Black" font-size="18" fill="#C0392B">CHIPS</text></g>`;

// ================= cast =================
const NAMES = ['kevin', 'bruno', 'vince', 'oscar'];
const A = {};
for (const n of NAMES) A[n] = await actor($('cast'), n, { anchor: [0, 500] });
const LISTEN = { bruno: ['neutral', 'cup'], vince: ['neutral', 'idle'], kevin: ['happy', 'idle'], oscar: ['happy', 'idle'] };
const TALK = { bruno: ['deadpan', 'cup'], vince: ['confident', 'present'], kevin: ['excited', 'point'], oscar: ['happy', 'shrug'] };
const ACT = {
  '1.1': ['neutral', 'cup'], '1.2': ['happy', 'present'], '1.3': ['excited', 'celebrate'], '1.4': ['happy', 'wave'], '1.5': ['confident', 'crossed'], '1.6': ['annoyed', 'shrug'],
  '1.7': ['confident', 'idle'], '1.8': ['neutral', 'present'], '1.9': ['confident', 'point'], '1.10': ['deadpan', 'raise-cup'], '1.11': ['happy', 'point'], '1.12': ['deadpan', 'cup'],
  '2.1': ['excited', 'point'], '2.2': ['annoyed', 'cup'], '2.3': ['confident', 'shrug'], '2.4': ['thinking', 'present'], '2.5': ['confident', 'present'], '2.6': ['surprised', 'panic'],
  '2.7': ['neutral', 'present'], '2.8': ['thinking', 'think'], '2.9': ['happy', 'celebrate'], '2.10': ['deadpan', 'crossed'], '2.11': ['excited', 'point'], '2.12': ['deadpan', 'sip'],
  '3.1': ['worried', 'panic'], '3.2': ['confident', 'present'], '3.3': ['sad', 'shrug'], '3.4': ['neutral', 'present'], '3.5': ['thinking', 'idle'], '3.6': ['deadpan', 'cup'],
  '3.7': ['confident', 'present'], '3.8': ['excited', 'celebrate'], '3.9': ['thinking', 'point'], '3.10': ['annoyed', 'cup'],
  '4.1': ['neutral', 'present'], '4.2': ['surprised', 'panic'], '4.3': ['sad', 'defeated'], '4.4': ['confident', 'present'], '4.5': ['thinking', 'idle'], '4.6': ['worried', 'cup'],
  '4.7': ['confident', 'crossed'], '4.8': ['neutral', 'sip'], '4.9': ['surprised', 'phone'], '4.10': ['surprised', 'panic'], '4.11': ['deadpan', 'phone'], '4.12': ['thinking', 'think'],
  '4.13': ['confident', 'present'], '4.14': ['deadpan', 'raise-cup'],
  '5.1': ['excited', 'point'], '5.2': ['worried', 'phone'], '5.3': ['deadpan', 'cup'], '5.4': ['worried', 'panic'], '5.5': ['confident', 'present'], '5.6': ['neutral', 'present'],
  '5.7': ['thinking', 'idle'], '5.8': ['confident', 'present'], '5.9': ['surprised', 'panic'], '5.10': ['deadpan', 'cup'], '5.11': ['sad', 'shrug'], '5.12': ['deadpan', 'sip'],
  '5.13': ['confident', 'crossed'], '5.14': ['neutral', 'present'], '5.15': ['thinking', 'think'], '5.16': ['happy', 'present'], '5.17': ['thinking', 'idle'],
  '6.1': ['thinking', 'think'], '6.2': ['neutral', 'present'], '6.3': ['happy', 'point'], '6.4': ['deadpan', 'cup'], '6.5': ['neutral', 'present'], '6.6': ['confident', 'present'],
  '6.7': ['happy', 'point'], '6.8': ['surprised', 'point'], '6.9': ['deadpan', 'raise-cup'], '6.10': ['thinking', 'present'],
  '7.1': ['worried', 'shrug'], '7.2': ['confident', 'crossed'], '7.3': ['happy', 'celebrate'], '7.4': ['neutral', 'present'], '7.5': ['thinking', 'cup'], '7.6': ['confident', 'point'],
  '7.7': ['happy', 'point'], '7.8': ['confident', 'present'], '7.9': ['neutral', 'cup'], '7.10': ['confident', 'crossed'], '7.11': ['annoyed', 'point'],
  '8.1': ['neutral', 'present'], '8.2': ['excited', 'thumbs-up'], '8.3': ['thinking', 'think'], '8.4': ['confident', 'present'], '8.5': ['deadpan', 'cup'], '8.6': ['annoyed', 'shrug'],
  '8.7': ['neutral', 'present'], '8.8': ['happy', 'point'], '8.9': ['excited', 'wave'], '8.10': ['happy', 'raise-cup'],
};
// listener reactions while someone else talks: "s.n": { who: [expr, pose] }
const REACT = {
  '1.6': { vince: ['deadpan', 'crossed'] }, '2.1': { bruno: ['surprised', 'cup'], kevin: ['surprised', 'idle'] }, '2.6': { oscar: ['surprised', 'idle'] },
  '2.9': { vince: ['deadpan', 'crossed'] }, '2.11': { bruno: ['deadpan', 'cup'], vince: ['annoyed', 'crossed'] }, '3.2': { kevin: ['worried', 'idle'] },
  '3.6': { oscar: ['sad', 'idle'] }, '3.8': { oscar: ['excited', 'clap'], bruno: ['happy', 'raise-cup'] }, '3.9': { kevin: ['surprised', 'idle'] },
  '4.1': { bruno: ['worried', 'cup'] }, '4.2': { bruno: ['surprised', 'cup'] }, '4.9': { oscar: ['surprised', 'idle'], kevin: ['surprised', 'idle'] },
  '4.13': { bruno: ['thinking', 'cup'] }, '5.2': { bruno: ['deadpan', 'cup'] }, '5.8': { kevin: ['surprised', 'idle'], oscar: ['surprised', 'idle'] },
  '5.9': { bruno: ['deadpan', 'cup'] }, '5.11': { oscar: ['happy', 'idle'] }, '5.12': { kevin: ['sad', 'defeated'] }, '5.15': { vince: ['deadpan', 'crossed'] },
  '6.2': { oscar: ['surprised', 'idle'] }, '6.8': { bruno: ['deadpan', 'cup'], vince: ['happy', 'idle'] }, '6.9': { kevin: ['sad', 'defeated'], oscar: ['happy', 'clap'] },
  '7.3': { kevin: ['happy', 'idle'] }, '7.10': { kevin: ['surprised', 'idle'] }, '7.11': { oscar: ['deadpan', 'crossed'], bruno: ['happy', 'cup'] },
  '8.5': { oscar: ['annoyed', 'idle'] }, '8.10': { kevin: ['happy', 'wave'], oscar: ['happy', 'wave'], vince: ['happy', 'thumbs-up'] },
};
const keys = Object.fromEntries(NAMES.map(n => [n, [{ t: -1, expr: LISTEN[n][0], pose: LISTEN[n][1] }]]));
for (const c of cues) {
  const k = keyOf(c);
  for (const n of NAMES) {
    const a = n === c.character ? (ACT[k] || TALK[n]) : (REACT[k]?.[n] || LISTEN[n]);
    keys[n].push({ t: c.start - 0.15, expr: a[0], pose: a[1] });
  }
}
const MOUTH = Object.fromEntries(NAMES.map(n => [n, []]));
for (const c of cues) MOUTH[c.character].push(...lipSyncFromText(c.text, c.start, c.end));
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

// ================= fact cards =================
const SRC = {
  hearing: 'GMA · BusinessWorld · Philstar, Nov 25–27, 2026', lacson: 'Manila Times · Tribune, Nov 28–29, 2026', coffee3: 'Philstar · Canadian Inquirer, Nov 27–30, 2026',
  cay: 'Manila Bulletin · PhilSTAR Life, Nov 24, 2026', palace: 'Manila Bulletin · Tribune, Nov 24, 2026', bw: 'BusinessWorld, Nov 30, 2026',
};
const CARDS = {
  '2.4': `<div class="k">NOV 25, 2026 · HOUSE WAYS & MEANS</div><div class="h">Hearing tungkol sa dagdag na <span style="color:#C0392B">excise tax sa ALAK</span></div><div class="src">${SRC.hearing}</div>`,
  '2.7': `<div class="k">ANG NAG-SUGGEST</div><div class="h">Olivia Limpe-Aw</div><div class="p">Distilled Spirits Association of the Philippines (grupo ng mga gumagawa ng alak)</div><div class="src">${SRC.hearing}</div>`,
  '2.8': `<div class="k">ANG ARGUMENTO NIYA</div><div class="row"><span class="tag">ALAK</span><i style="font-style:normal">➜</i><span class="tag live">KAPE</span></div><div class="p">Lumilipat daw ang mga kabataan mula sa alak papunta sa kape.</div>`,
  '3.2': `<div class="k">REP. MIRO QUIMBO · CHAIR, HOUSE WAYS & MEANS</div><div class="q">"Dead for good."</div><div class="p">Patay na ang panukalang tax sa kape.</div><div class="src">${SRC.hearing}</div>`,
  '3.4': `<div class="k">SEN. PANFILO "PING" LACSON</div><div class="h big">"Anti-poor"</div><div class="p">Kape at pandesal lang ang almusal ng maraming Pilipino, lalo na sa probinsya.</div><div class="src">${SRC.lacson}</div>`,
  '3.7': `<div class="k">MALACAÑANG · PLLO SEC. JOEY SALCEDA</div><div class="h">Tutol sa tax sa <u>kape mismo</u></div><div class="src">${SRC.coffee3}</div>`,
  '4.1': `<div class="k">BUHAY PA · NAKA-FILE MULA SETYEMBRE 2026</div><div class="h">Excise tax sa <span style="color:#C0392B">3-in-1</span>, dahil sa asukal</div><div class="src">${SRC.coffee3}</div>`,
  '4.4': `<div class="k">SA BATAS NGAYON</div><div class="p" style="font-size:30px">Ground coffee at instant coffee: <b>hindi sakop</b> ng tax sa matatamis na inumin.</div><div class="p" style="font-size:30px">Ang tinitingnan: <b>ang asukal sa 3-in-1</b>.</div>`,
  '4.5': `<div class="k">PROPOSAL NI SEC. SALCEDA</div><div class="h big">3 taon</div><div class="p">na transition, para mabawasan ng mga kompanya ang asukal.</div><div class="src">${SRC.coffee3}</div>`,
  '4.7': `<div class="k">STATUS</div><div class="h">Rate: <span style="color:#C0392B">wala pang final</span></div><div class="p">Pinag-aaralan pa.</div>`,
  '4.13': `<div class="k">SUMMARY</div><div class="list"><div><span class="tag dead">PATAY NA</span> Tax sa kape mismo</div><div><span class="tag live">PINAG-AARALAN</span> Tax sa asukal ng 3-in-1</div></div>`,
  '5.5': `<div class="k">NOV 23, 2026 · SENADO, 2027 BUDGET DEBATE</div><div class="h">Sen. Alan Peter Cayetano</div><div class="p">May suggestion tungkol sa utang ng bansa.</div><div class="src">${SRC.cay}</div>`,
  '5.6': `<div class="k">ANG IDEA</div><div class="h">Option na <span style="color:#4E9A3A">voluntary</span> na mag-ambag, para mabawasan ang utang ng bansa</div><div class="src">${SRC.cay}</div>`,
  '5.7': `<div class="k">UTANG NG BANSA · SEPT 2026 · RECORD HIGH</div><div class="h big" id="debtNum">₱0.00 TRILYON</div><div class="src">Bureau of the Treasury, via ${SRC.cay}</div>`,
  '5.8': `<div class="k">ANG KOMPYUTASYON</div><div class="p" style="font-size:32px">₱19.66 trilyon ÷ mga 115 milyong Pilipino</div><div class="h big">≈ ₱170,598</div><div class="p">bawat isa (average)</div><div class="src">${SRC.cay}</div>`,
  '5.13': `<div class="k">LINAWIN NATIN</div><div class="list"><div><b>✓</b> Voluntary</div><div><b>✓</b> Option lang</div><div><b>✗</b> Hindi sapilitan</div></div>`,
  '5.14': `<div class="k">DAGDAG NA SUGGESTION</div><div class="p" style="font-size:32px">Magsimula sa mayayamang negosyante.</div><div class="p" style="font-size:32px">Halimbawa raw: <b>South Korea</b>.</div><div class="src">${SRC.cay}</div>`,
  '5.16': `<div class="k">SOUTH KOREA · ASIAN FINANCIAL CRISIS (1997–98)</div><div class="h">Nag-donate ang mga mamamayan ng sarili nilang <span style="color:#C9A21E">ginto</span> para tulungan ang bansa.</div>`,
  '5.17': `<div class="k">KONDISYON NI SEN. CAYETANO</div><div class="h">Assurance na maayos ang gamit ng budget at ng mga inuutang</div><div class="src">${SRC.cay}</div>`,
  '6.2': `<div class="k">PALASYO · PRESS OFFICER CLAIRE CASTRO</div><div class="h">Hamon: siya ang <span style="color:#C0392B">maunang mag-ambag</span></div><div class="src">${SRC.palace}</div>`,
  '6.5': `<div class="k">DAGDAG NG PALASYO</div><div class="p" style="font-size:32px">Kung mandatory: <b>mahirap ipasa</b>.</div><div class="p" style="font-size:32px">Puwedeng mag-file ng bill si Sen. Cayetano.</div><div class="src">${SRC.palace}</div>`,
  '6.6': `<div class="k">SEN. JV EJERCITO · CHAIR, SENATE FINANCE</div><div class="h">Wala pang mekanismo para dito</div><div class="src">${SRC.cay}</div>`,
  '6.7': `<div class="k">SEN. JV EJERCITO</div><div class="q">"Pay the right taxes."</div><div class="p">Ito raw ang best contribution natin ngayon.</div><div class="src">${SRC.cay}</div>`,
  '6.10': `<div class="k">ANALYST · EDERSON TAPIA, UNIVERSITY OF MAKATI</div><div class="h">Structural na solusyon ang kailangan, hindi donasyon</div><div class="src">${SRC.bw}</div>`,
  '7.2': `<div class="k">ANG ₱170K</div><div class="h">= utang ÷ populasyon</div><div class="row"><span class="tag live">AVERAGE LANG</span><span class="tag red">HINDI BILL</span></div>`,
  '7.4': `<div class="k">PAANO BINABAYARAN ANG UTANG</div><div class="flow"><span>BUWIS</span><i>➜</i><span>KITA NG GOBYERNO</span><i>➜</i><span>BAYAD SA UTANG</span></div>`,
  '7.6': `<div class="k">ANG DAPAT BANTAYAN</div><div class="h">Saan napupunta ang buwis at ang inuutang?</div>`,
  '7.8': `<div class="k">TAON-TAON SA KONGRESO</div><div class="h">Budget hearings</div><div class="p">Dito pinag-uusapan kung saan gagastusin ang pera ng bayan.</div>`,
  '8.2': 'recap', '8.8': `<div class="k">IKAW?</div><div class="h">Kung voluntary, mag-aambag ka ba?</div><div class="p">I-comment mo sa baba.</div>`,
};
const RECAP = [['8.2', 'Kape mismo: hindi bubuwisan'], ['8.3', '3-in-1: abangan pa'], ['8.4', '₱170K: average + suggestion pa lang'], ['8.5', 'Alamin muna bago i-share']];
const cardList = [];
for (const c of cues) {
  const k = keyOf(c), html = CARDS[k]; if (!html) continue;
  let e;
  if (html === 'recap') {
    e = el('div', 'card yellow', $('cards'), `<div class="k">ANG NATUTUNAN NATIN</div><div class="list">${RECAP.map(([, x], i) => `<div class="ri" style="opacity:0"><b>${i + 1}</b>${x}</div>`).join('')}</div>`);
    e.items = [...e.querySelectorAll('.ri')].map((r, i) => ({ r, t: C[8][2 + i].start + 0.1 }));
    cardList.push({ e, k, a: c.start + 0.1, b: C[8][6].end + 0.6, speaker: c.character, sticky: true });
    continue;
  }
  e = el('div', 'card' + (k === '5.7' ? ' dark' : ''), $('cards'), html);
  cardList.push({ e, k, a: c.start + 0.15, b: Math.max(c.end + 1.0, c.start + 3.6), speaker: c.character });
}
cardList.sort((x, y) => x.a - y.a);
for (let i = 0; i < cardList.length - 1; i++) if (!cardList[i].sticky || cardList[i + 1].a < cardList[i].b) cardList[i].b = Math.min(cardList[i].b, cardList[i + 1].a - 0.05);
// Nanay's text (she is text-only): a phone next to Bruno on 4.9
const NP = el('div', 'nphone', $('cards'), `<div class="app"><div class="av">👩</div><div>Nanay<small>online</small></div></div>
  <div class="msg">Anak, totoo bang may tax na ang kape?<i>7:42 AM</i></div><div class="msg">Nag-stock na ako ng 3 kahon ng 3-in-1. 📦📦📦<i>7:43 AM</i></div>`);
const NPW = { a: at(4, 9, -0.2), b: C[4][11].end + 0.6 };
cardList.push({ e: NP, k: '4.9', a: NPW.a, b: NPW.b, speaker: 'bruno' });
const cardAt = t => cardList.find(c => t >= c.a - 0.4 && t < c.b + 0.4);

// ================= camera =================
const HEAD_Y = 557;
const shotPos = s => s === 'wide' ? [960, 540, 1] : s.startsWith('two:') ? (([a, b]) => [(SEAT[a] + SEAT[b]) / 2, 520, 1.3])(s.slice(4).split(',')) : [SEAT[s], HEAD_Y, 1.75];
const camKeys = [];
let prev = null;
cues.forEach((c, i) => {
  const k = keyOf(c), n = +c.id.slice(-2), words = c.text.split(/\s+/).length;
  let shot;
  if (n === 1 && c.scene_id !== 1) shot = 'wide';
  else if (CARDS[k] || k === '4.9' || k === '4.11' || words <= 5) shot = c.character;
  else if (prev && prev !== c.character && Math.abs(NAMES.indexOf(prev) - NAMES.indexOf(c.character)) === 1 && i % 2) shot = `two:${prev},${c.character}`;
  else if (i % 4 === 0) shot = 'wide';
  else shot = c.character;
  if (k === '1.1') shot = 'bruno';
  if (k === '1.2' || k === '8.10') shot = 'wide';
  // keep the close-up while a card or Nanay's phone is up, so the card always has its side of the frame
  const up = cardList.find(x => c.start > x.a && c.start < x.b && x.speaker !== c.character && !x.sticky);
  if (up && !CARDS[k] && k !== '4.10' && k !== '4.11') shot = up.speaker;
  camKeys.push({ t: Math.max(0, c.start - 0.25), shot });
  prev = c.character;
});
camKeys.unshift({ t: -1, shot: 'bruno' });
for (let s = 2; s <= NS; s++) camKeys.push({ t: T.sc[s], shot: 'wide' });
camKeys.sort((a, b) => a.t - b.t);
// collapse repeats so the push-in keeps going across lines in the same shot
const CK = camKeys.filter((x, i) => i === 0 || x.shot !== camKeys[i - 1].shot);
function cam(t) {
  let i = 0; for (let j = 0; j < CK.length; j++) if (CK[j].t <= t) i = j;
  let [fx, fy, z] = shotPos(CK[i].shot);
  const held = t - CK[i].t;
  z *= 1 + 0.035 * ease.inOut(clamp(held / 8));          // slow push-in while a shot holds
  fx += 5 * Math.sin(t * 0.23); fy += 3 * Math.sin(t * 0.31);
  z = Math.max(1, z); fx = clamp(fx, W / 2 / z, W - W / 2 / z); fy = clamp(fy, H / 2 / z, H - H / 2 / z);
  return [fx, fy, z, CK[i].shot];
}

// ================= brand: title card + outro =================
const title = el('div', 'title-card', $('ui'), `<div style="width:560px;margin:0 auto">${logoSVG({ id: 'tc' })}</div><div class="ep">KAPIHAN NI BRUNO · EP. 1</div>`);
const OUT = el('div', 'bb-root', $('brand'));
el('div', 'bb-bg', OUT); el('div', 'bb-rings', OUT);
const oLogo = el('div', 'bb-logo', OUT, logoSVG({ id: 'out' })); Object.assign(oLogo.style, { width: '760px', left: '580px', top: '90px' });
const oShow = el('div', 'bb-show', OUT, 'KAPIHAN NI BRUNO'); oShow.style.top = '560px';
const oThanks = el('div', 'bb-ep', OUT, 'Salamat sa pakikinig! Hanggang sa susunod na kwentuhan.'); oThanks.style.top = '700px';
const oFollow = el('div', 'bb-follow', OUT, 'SUBSCRIBE'); oFollow.style.top = '800px';
function outroFrame(t) {
  OUT.style.display = 'block';
  const k = ease.back(prog(t, 0, 0.45)); oLogo.style.transform = `scale(${0.6 + 0.4 * k}) rotate(${(1 - k) * -6}deg)`; oLogo.style.opacity = prog(t, 0, 0.2);
  const s = ease.back(prog(t, 0.35, 0.4)); oShow.style.opacity = prog(t, 0.35, 0.2); oShow.style.transform = `translateX(-50%) scale(${0.6 + 0.4 * s}) rotate(-2deg)`;
  oThanks.style.opacity = prog(t, 0.7, 0.3);
  const f = ease.back(prog(t, 1.0, 0.4)); oFollow.style.transform = `scale(${f * (1 + 0.03 * Math.sin(t * 8))})`;
  OUT.style.opacity = 1 - prog(t, OUTRO - 0.25, 0.25);
}

// ================= frame =================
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
    const dir = n === talker ? [0, 0] : [Math.sign(SEAT[talker] - SEAT[n]) * 0.7, 0];
    A[n].p.apply({ ...st, y: idleBob(t + i * 0.7) * 0.6, look: dir });
  }
  // wall TV follows the chapter
  let s = 1; for (let k = 1; k <= NS; k++) if (t >= T.sc[k]) s = k;
  if (s !== lastScene) {
    $('tv').querySelector('.tv-k').textContent = CHAPTERS[s - 1][0]; $('tv').querySelector('.tv-t').textContent = CHAPTERS[s - 1][1];
    const card = $('chapter'); card.querySelector('small').textContent = CHAPTERS[s - 1][0]; card.querySelector('b').textContent = CHAPTERS[s - 1][1];
    lastScene = s;
  }
  const cs = T.sc[s], ck = s === 1 ? 0 : Math.min(prog(t, cs + 0.1, 0.35), 1 - prog(t, cs + 2.9, 0.35));
  $('chapter').style.opacity = 0; $('chapter').style.transform = `translateX(${(1 - ease.out(prog(t, cs + 0.1, 0.4))) * -140}px) rotate(-1.5deg)`;
  // cards: on the side away from the speaker
  for (const c of cardList) {
    const o = t < c.a || t > c.b ? 0 : Math.min(prog(t, c.a, 0.3), 1 - prog(t, c.b - 0.3, 0.3));
    if (o <= 0) { c.e.style.opacity = 0; continue; }
    const sx = toScreenX(SEAT[c.speaker]);
    const left = sx > W / 2 + 40;
    const k = ease.back(prog(t, c.a, 0.4));
    if (c.e.classList.contains('nphone')) { c.e.style.left = (left ? 120 : 1330) + 'px'; }
    else { c.e.classList.toggle('L', left); c.e.classList.toggle('R', !left); }
    apply(c.e, { opacity: o, transform: `translateY(${(1 - k) * 60}px) rotate(${left ? -1.5 : 1.5}deg) scale(${0.85 + 0.15 * k})` });
    if (c.e.items) for (const it of c.e.items) { const q = prog(t, it.t, 0.3); it.r.style.opacity = q; it.r.style.transform = `translateX(${(1 - ease.out(q)) * 40}px)`; }
  }
  [...NP.querySelectorAll('.msg')].forEach((m, i) => { const q = prog(t, NPW.a + 0.5 + i * 1.6, 0.3); m.style.opacity = q; m.style.transform = `scale(${0.8 + 0.2 * ease.back(q)})`; });
  const dn = document.getElementById('debtNum');
  if (dn) dn.textContent = '₱' + (19.66 * ease.out(prog(t, at(5, 7, 0.4), 2.2))).toFixed(2) + ' TRILYON';
  // title card over the fixed intro
  const tk = Math.min(prog(t, at(1, 1, 0.3), 0.4), 1 - prog(t, at(1, 2, 2.2), 0.4));
  title.style.opacity = tk; title.style.transform = `scale(${0.7 + 0.3 * ease.back(prog(t, at(1, 1, 0.3), 0.45))}) rotate(2deg)`;
  // on-air light pulse
  const oa = document.querySelector('.onair'); if (oa) oa.setAttribute('opacity', 0.6 + 0.4 * Math.sin(t * 3));
  // subtitles
  $('subs').innerHTML = cue ? `<span class="pill"><span class="who ${cue.character}">${cue.character.toUpperCase()}</span>${cue.text}</span>` : '';
}
function frame(t) {
  OUT.style.display = 'none'; $('ui').style.display = $('world').style.display = '';
  if (t >= INTRO + T_END) { $('ui').style.display = 'none'; outroFrame(t - INTRO - T_END); return; }
  epFrame(t - INTRO);
}

// ================= audio cues for the mixer =================
const sfx = [];
for (let s = 2; s <= NS; s++) sfx.push({ t: T.sc[s] + 0.1, name: 'whoosh' });
const snd = [[1, 1, 0.2, 'tap'], [2, 2, -0.3, 'scratch'], [3, 2, 1.0, 'sting'], [3, 8, 0, 'applause'], [4, 2, 0, 'hit'], [4, 9, -0.3, 'buzz'], [4, 11, 1.6, 'rimshot'],
  [5, 2, 0, 'buzz'], [5, 7, 0.4, 'coins'], [5, 9, 0.2, 'chunk'], [5, 12, 0.9, 'boing'], [6, 3, 0.4, 'pop'], [6, 9, 1.8, 'rimshot'], [7, 3, 1.0, 'crunch'],
  [7, 11, 0.6, 'boing'], [8, 2, 0.1, 'ping'], [8, 3, 0.1, 'ping'], [8, 4, 0.1, 'ping'], [8, 5, 0.1, 'ping'], [8, 10, 2.4, 'sparkle']];
for (const [s, n, d, name] of snd) sfx.push({ t: at(s, n, d), name });
for (const c of cardList) if (!c.e.classList.contains('nphone') && !['8.2'].includes(c.k)) sfx.push({ t: c.a, name: 'pop' });
const music = [[1, 'warm'], [2, 'playful'], [4, 'warm'], [5, 'hype'], [7, 'warm'], [8, 'playful']]
  .map(([s, mood]) => ({ t: +(T.sc[s] + INTRO).toFixed(3), mood }));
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
