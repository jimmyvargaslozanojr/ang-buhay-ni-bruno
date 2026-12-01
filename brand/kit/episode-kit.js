// Ang Buhay ni Bruno: shared episode kit. One episode page = story only (schedule, acting, special graphics).
// The kit supplies everything that repeats: page skeleton + styles, the sets (desk, office, jeepney, board),
// cast loading, direction tracks (KEYS/DIR -> pose, face, look, lip-sync, blinks), captions, pop text, the
// Nanay chat phone, the logo title card, the outro, the timeline export for the renderer/mixer and the preview player.
// Adapted from the Pipz kit (projects/pipz-the-frog/brand/kit/episode-kit.js); same K.run contract.
//
//   const K = await createEpisode({ code: 's01e01', set: 'desk' });
//   const S = K.scheduler(); const L = S.say(K.id(1, 1), { pre: 0.5 }); ...
//   const bruno = await K.cast('bruno');
//   K.run({ end, cast: {...}, keys, dir, shots, cam, sfx, music, frame(t, c) {...} });
import { W, H, ease, track, step, prog, clamp, actor, el, popStyle, apply, scheduler, PROJECT } from '/studio/engine.js';
import { lipSyncFromText, mouthAt, blinkAt, idleBob } from '/studio/puppet-kit/puppet.js';
import { buildIntro, buildOutro, titleCard, INTRO_DURATION as INTRO, OUTRO_DURATION as OUTRO } from './brand.js';
import { steveSVG, officeBackdrop, cubicle } from './props.js';

export { W, H, ease, track, step, prog, clamp, el, popStyle, apply, idleBob };

/** Camera from keys [{t, v: [fx, fy, zoom], cut?}]: eased between keys, hard cut where cut is set. */
export function camTrack(CAM) {
  CAM = [...CAM].sort((a, b) => a.t - b.t);
  return t => {
    let i = 0; while (i < CAM.length - 1 && CAM[i + 1].t <= t) i++;
    const a = CAM[i], b = CAM[i + 1];
    if (!b || b.cut) return a.v;
    const k = ease.inOut(prog(t, a.t, b.t - a.t));
    return a.v.map((v, j) => v + (b.v[j] - v) * k);
  };
}

const CSS = `
  :root { --red: #C0392B; --note: #FFD66B; --blue: #5E9CC8; --ink: #1A1210; --cream: #FFF8EC; --green: #4E9A3A; }
  html, body { margin: 0; background: #000; }
  body.preview { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px; color: #ddd; font: 13px system-ui, sans-serif; }
  #frame { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #2a2420; font-family: "Segoe UI Black", "Arial Black", Arial, sans-serif; }
  body.preview #frame { transform: scale(var(--fit, 0.42)); transform-origin: top center; margin-bottom: calc(1920px * (var(--fit, 0.42) - 1)); }
  .layer { position: absolute; inset: 0; }
  #world { transform-origin: 0 0; }
  #tint { pointer-events: none; }
  #flash { background: #fff; opacity: 0; }
  #black { background: #000; opacity: 0; }
  #brand { z-index: 20; }
  .pop { position: absolute; left: 50px; right: 50px; text-align: center; transform-origin: 50% 50%; color: #fff; font-size: 82px; line-height: 1.04;
         -webkit-text-stroke: 12px var(--ink); paint-order: stroke fill; text-shadow: 0 10px 0 var(--ink); opacity: 0; }
  .pop.note { color: var(--note); } .pop.red { color: #FF6B5B; } .pop.blue { color: #9ED2F5; } .pop.green { color: #8FE07A; }
  .pop.small { font-size: 58px; -webkit-text-stroke: 9px var(--ink); }
  .sticky { position: absolute; left: 140px; right: 140px; text-align: center; background: var(--note); color: var(--ink); border: 7px solid var(--ink); border-radius: 10px;
            box-shadow: 0 12px 0 var(--ink); padding: 18px 26px; font: 900 56px "Segoe UI Black", Arial; line-height: 1.1; opacity: 0; transform-origin: 50% 0; }
  .sticky.cta { background: var(--cream); font-size: 50px; }
  .emoji { position: absolute; font-size: 120px; opacity: 0; transform-origin: 50% 50%; font-family: "Segoe UI Emoji", sans-serif; }
  #subs { position: absolute; left: 60px; right: 60px; top: 1600px; text-align: center; color: #fff; font-family: "Segoe UI", Arial, sans-serif; font-weight: 800;
          font-size: 50px; line-height: 1.18; }
  #subs .pill { display: inline-block; background: rgba(26, 18, 16, .78); border-radius: 26px; padding: 14px 28px 18px; -webkit-text-stroke: 3px #000; paint-order: stroke fill; }
  #subs .who { display: block; font-size: 30px; letter-spacing: 3px; color: var(--note); margin-bottom: 4px; }
  .k-phone { position: absolute; left: 190px; top: 300px; width: 700px; height: 1100px; border-radius: 80px; background: #EDE5DA; border: 20px solid #1b1f26;
             box-shadow: 0 30px 80px rgba(0,0,0,.6); overflow: hidden; opacity: 0; font-family: "Segoe UI", Arial; color: #1A1210; }
  .k-phone .app { height: 120px; display: flex; align-items: center; gap: 20px; padding: 0 34px; font: 900 42px "Segoe UI Black", Arial; background: #2F7DD1; color: #fff; }
  .k-phone .av { width: 76px; height: 76px; border-radius: 38px; background: radial-gradient(circle at 40% 35%, #FFD6E0, #E07A9A); display: grid; place-items: center; font-size: 42px; }
  .k-phone .app small { display: block; font: 600 26px "Segoe UI", Arial; opacity: .85; }
  .k-phone .body { position: absolute; left: 0; right: 0; top: 120px; bottom: 0; padding-top: 10px; }
  .k-phone .msg { margin: 34px 34px 0 34px; background: #fff; border-radius: 34px 34px 34px 8px; padding: 26px 32px; font: 700 46px "Segoe UI", Arial; line-height: 1.22;
                  box-shadow: 0 4px 0 rgba(0,0,0,.12); max-width: 520px; opacity: 0; transform-origin: 0 100%; }
  .k-phone .msg.me { background: #2F7DD1; color: #fff; border-radius: 34px 34px 8px 34px; margin-left: 210px; transform-origin: 100% 100%; }
  .k-phone .msg i { display: block; font: 600 24px "Segoe UI"; font-style: normal; opacity: .6; margin-top: 6px; }
  .cert { position: absolute; left: 150px; top: 520px; width: 780px; height: 600px; opacity: 0; transform-origin: 50% 50%; }
  .controls { display: flex; gap: 10px; align-items: center; }
  .controls input[type=range] { width: 420px; }
`;

// ---------------- sets (1080 x 1920 world) ----------------
const SET_DEFS = `<defs>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9C8A76"/><stop offset="1" stop-color="#6E5E4E"/></linearGradient>
  <linearGradient id="jeepdusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B2550"/><stop offset="0.55" stop-color="#C4607A"/><stop offset="1" stop-color="#F2A65A"/></linearGradient>
  <linearGradient id="cork" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C99A62"/><stop offset="1" stop-color="#A97A46"/></linearGradient>
  <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C08A58"/><stop offset="1" stop-color="#9A6A40"/></linearGradient>
</defs>`;
const OFFICE_BG = officeBackdrop(1080, 1920, { horizon: 0.36, id: 'ep', seed: 5 });
const WHITEBOARD = `<g transform="translate(560 760)"><rect width="420" height="300" rx="10" fill="#FDFDFB" stroke="#5A6470" stroke-width="10"/>
  <text x="30" y="60" font-family="Segoe UI Black, Arial Black" font-size="36" fill="#2F7DD1">Q3 TARGETS</text>
  <path d="M 40 230 L 120 180 L 200 200 L 300 110 L 380 90" fill="none" stroke="#C0392B" stroke-width="10" stroke-linecap="round"/>
  <path d="M 40 100 h 160 M 40 140 h 110" stroke="#5A6470" stroke-width="8" stroke-linecap="round" opacity="0.5"/></g>`;
const SETS = {
  // Bruno's cubicle: window band, partitions; the desk and Steve are in the front layer
  desk: `${OFFICE_BG}${cubicle(-20, 1100, 1060, 900, 'ep')}
    <g transform="translate(90 1130)"><rect width="200" height="140" rx="6" fill="#FFF8EC" stroke="#1A1210" stroke-width="5" transform="rotate(-4)"/><text x="100" y="62" text-anchor="middle" font-family="Arial Black" font-size="26" fill="#C0392B" transform="rotate(-4)">DEADLINE</text><text x="96" y="104" text-anchor="middle" font-family="Arial Black" font-size="26" fill="#1A1210" transform="rotate(-4)">KAHAPON</text></g>
    <g transform="translate(820 1120) rotate(5)"><rect width="150" height="150" fill="#FFD66B" stroke="#8A6A10" stroke-width="4"/><text x="75" y="86" text-anchor="middle" font-family="Arial Black" font-size="28" fill="#1A1210">KAPE 1st</text></g>`,
  // open office floor: Sir Ramos' corner with the whiteboard
  office: `${OFFICE_BG}${cubicle(-20, 420, 1180, 900, 'ep')}${WHITEBOARD}
    <rect x="0" y="1480" width="1080" height="440" fill="url(#floor)"/><rect x="0" y="1480" width="1080" height="8" fill="#000" opacity="0.3"/>
    <g opacity="0.35" stroke="#5A4A3A" stroke-width="3">${[...Array(8)].map((_, i) => `<path d="M ${i * 160 - 200} 1920 L ${540 + (i - 3.5) * 40} 1480"/>`).join('')}</g>`,
  // jeepney ride home at dusk: the city strip scrolls (class jeep-city), chrome rails, colourful trim
  jeepney: `<rect width="1080" height="1920" fill="#3A2E2A"/>
    <rect x="0" y="380" width="1080" height="560" fill="url(#jeepdusk)"/>
    <g class="jeep-city">${[0, 1].map(k => `<g transform="translate(${k * 1600} 0)">${[...Array(18)].map((_, i) => { const x = i * 90, h = 120 + ((i * 53) % 220); return `<rect x="${x}" y="${940 - h}" width="80" height="${h}" fill="#3B2A55"/>` + [...Array(Math.floor(h / 40))].map((_, j) => (i + j) % 3 ? '' : `<rect x="${x + 14 + (j % 2) * 34}" y="${940 - h + 14 + j * 40}" width="16" height="18" fill="#FFE29A"/>`).join(''); }).join('')}</g>`).join('')}</g>
    ${[0, 1, 2, 3].map(i => `<rect x="${i * 290 - 30}" y="370" width="40" height="580" fill="#C9CED6" stroke="#1A1210" stroke-width="6"/>`).join('')}
    <rect x="0" y="330" width="1080" height="60" fill="#D9DEE5" stroke="#1A1210" stroke-width="6"/>
    <rect x="0" y="940" width="1080" height="60" fill="#D9DEE5" stroke="#1A1210" stroke-width="6"/>
    <rect x="0" y="0" width="1080" height="330" fill="#4A3A34"/>
    <path d="M 0 250 H 1080" stroke="#C9CED6" stroke-width="26"/><path d="M 0 250 H 1080" stroke="#fff" stroke-width="6" opacity="0.6"/>
    ${[...Array(12)].map((_, i) => `<rect x="${i * 90}" y="1000" width="90" height="40" fill="${['#E84F4F', '#F2C94C', '#4CC65A', '#2F7DD1'][i % 4]}"/>`).join('')}
    <g transform="translate(700 90)"><rect width="320" height="110" rx="12" fill="#1A1210"/><text x="160" y="72" text-anchor="middle" font-family="Arial Black" font-size="44" fill="#F2C94C">QUIAPO - CUBAO</text></g>
    <rect x="0" y="1040" width="1080" height="880" fill="#5A4640"/>`,
  // cork board close-up: Employee of the Month
  board: `<rect width="1080" height="1920" fill="#E9DFCF"/>
    <rect x="40" y="260" width="1000" height="1300" rx="20" fill="url(#cork)" stroke="#5A3A24" stroke-width="22"/>
    ${[[120, 330, -6, '#FFD66B'], [800, 360, 7, '#9ED2F5'], [140, 1320, 4, '#FFB3C7'], [820, 1300, -5, '#FFD66B']].map(([x, y, r, c]) => `<rect x="${x}" y="${y}" width="150" height="150" fill="${c}" transform="rotate(${r} ${x + 75} ${y + 75})" stroke="#0004" stroke-width="3"/>`).join('')}
    <g transform="translate(540 420)"><rect x="-330" y="-70" width="660" height="120" rx="14" fill="#C0392B" stroke="#1A1210" stroke-width="8"/>
      <text x="0" y="12" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-size="54" textLength="590" lengthAdjust="spacingAndGlyphs" fill="#FFF8EC">EMPLOYEE OF THE MONTH</text></g>
    <g transform="translate(540 820)"><rect x="-230" y="-260" width="460" height="520" rx="10" fill="#FFF8EC" stroke="#1A1210" stroke-width="8"/>
      <rect x="-180" y="-220" width="360" height="330" fill="#9ED2F5" stroke="#1A1210" stroke-width="5"/>
      <circle cx="0" cy="-70" r="92" fill="#C98E62" stroke="#3A2418" stroke-width="6"/><path d="M -92 -96 Q -90 -170 0 -172 Q 84 -172 94 -110 Q 60 -140 0 -140 Q -60 -140 -92 -96 Z" fill="#2A211C"/>
      <path d="M -40 -84 h 26 M 14 -84 h 26" stroke="#3A2418" stroke-width="8" stroke-linecap="round"/><path d="M -24 -30 h 48" stroke="#3A2418" stroke-width="7" stroke-linecap="round"/>
      <path d="M -150 110 Q -150 20 0 20 Q 150 20 150 110 Z" fill="#5E9CC8" stroke="#1A1210" stroke-width="5"/>
      <text x="0" y="180" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-size="56" fill="#1A1210">BRUNO</text>
      <circle cx="0" cy="-262" r="16" fill="#E84F4F" stroke="#1A1210" stroke-width="4"/></g>
    <g transform="translate(540 1200)"><rect x="-400" y="-60" width="800" height="150" rx="10" fill="#FFF8EC" stroke="#1A1210" stroke-width="6" transform="rotate(-1.5)"/>
      <text x="0" y="-2" text-anchor="middle" font-family="Segoe UI, Arial" font-weight="800" font-size="40" fill="#1A1210" transform="rotate(-1.5)">"For accepting extra work</text>
      <text x="0" y="52" text-anchor="middle" font-family="Segoe UI, Arial" font-weight="800" font-size="40" fill="#1A1210" transform="rotate(-1.5)">without complaining."</text></g>`,
  // meeting room: projector screen (fill #slide-g per frame), wall clock (.clock-h / .clock-m hands), conference table in the front layer
  meeting: `<rect width="1080" height="1920" fill="#C7D0D6"/><rect y="0" width="1080" height="210" fill="#E9ECEE"/>
    ${[0, 1, 2].map(i => `<rect x="${110 + i * 330}" y="40" width="200" height="40" rx="8" fill="#FFFDF2" stroke="#9AA4AC" stroke-width="5"/>`).join('')}
    <rect x="0" y="1180" width="1080" height="16" fill="#A9B4BC"/><rect x="0" y="1196" width="1080" height="400" fill="#B4BEC6"/>
    <g transform="translate(120 330)"><rect x="-14" y="-30" width="868" height="30" rx="10" fill="#3A3E46"/>
      <rect x="0" y="0" width="840" height="560" fill="#FDFDFB" stroke="#5A6470" stroke-width="8"/><g id="slide-g"></g>
      <path d="M 420 560 v 30" stroke="#3A3E46" stroke-width="8"/></g>
    <g transform="translate(850 200)"><circle r="78" fill="#FFFDF7" stroke="#1A1210" stroke-width="10"/>
      ${[...Array(12)].map((_, i) => `<path d="M 0 -64 v 12" stroke="#1A1210" stroke-width="${i % 3 ? 4 : 8}" transform="rotate(${i * 30})"/>`).join('')}
      <path class="clock-h" d="M 0 8 V -38" stroke="#1A1210" stroke-width="10" stroke-linecap="round"/><path class="clock-m" d="M 0 10 V -58" stroke="#C0392B" stroke-width="6" stroke-linecap="round"/><circle r="8" fill="#1A1210"/></g>
    <g transform="translate(60 980)"><rect width="150" height="170" rx="10" fill="#FFD66B" stroke="#8A6A10" stroke-width="4" transform="rotate(-4)"/><text x="72" y="70" text-anchor="middle" font-family="Arial Black" font-size="24" fill="#1A1210" transform="rotate(-4)">MEETING</text><text x="72" y="104" text-anchor="middle" font-family="Arial Black" font-size="24" fill="#1A1210" transform="rotate(-4)">ROOM B</text><text x="72" y="140" text-anchor="middle" font-family="Arial" font-weight="700" font-size="20" fill="#7A5A10" transform="rotate(-4)">(booked 9-5)</text></g>
    <rect x="0" y="1596" width="1080" height="324" fill="url(#floor)"/>`,
  // comfort room: the camera is the mirror. Tiles, a stall door, the CR sign; the sink counter is in the front layer
  cr: `<rect width="1080" height="1920" fill="#CFE6E2"/>
    <g opacity="0.55" stroke="#9FC4BE" stroke-width="5">${[...Array(16)].map((_, i) => `<path d="M 0 ${i * 120} H 1080"/>`).join('')}${[...Array(10)].map((_, i) => `<path d="M ${i * 120} 0 V 1920"/>`).join('')}</g>
    <g transform="translate(700 520)"><rect width="330" height="1080" rx="10" fill="#7FA7C9" stroke="#1A1210" stroke-width="10"/><rect x="24" y="24" width="282" height="1032" rx="6" fill="none" stroke="#5E86A8" stroke-width="6"/>
      <circle cx="40" cy="560" r="14" fill="#C9CED6" stroke="#1A1210" stroke-width="5"/><rect x="230" y="60" width="70" height="40" rx="6" fill="#C0392B"/><text x="265" y="88" text-anchor="middle" font-family="Arial Black" font-size="20" fill="#fff">OCC.</text></g>
    <g transform="translate(110 360)"><rect width="200" height="120" rx="14" fill="#2F7DD1" stroke="#1A1210" stroke-width="7"/><text x="100" y="84" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-size="64" fill="#fff">CR</text></g>
    <g transform="translate(90 560)"><rect width="230" height="150" rx="8" fill="#FFF8EC" stroke="#1A1210" stroke-width="5" transform="rotate(-3)"/><text x="112" y="64" text-anchor="middle" font-family="Arial Black" font-size="24" fill="#C0392B" transform="rotate(-3)">PAKI-FLUSH</text><text x="112" y="104" text-anchor="middle" font-family="Arial" font-weight="700" font-size="22" fill="#1A1210" transform="rotate(-3)">- Management</text></g>
    <rect x="0" y="1600" width="1080" height="320" fill="#B8D3CE"/>`,
  // pantry: cabinets, fridge, water dispenser, microwave, a rules notice; the counter is in the front layer
  pantry: `<rect width="1080" height="1920" fill="#F3DFAE"/><rect y="0" width="1080" height="200" fill="#FBEFD2"/>
    <g>${[0, 1, 2].map(i => `<rect x="${40 + i * 230}" y="230" width="210" height="300" rx="10" fill="#C98E5A" stroke="#1A1210" stroke-width="7"/><circle cx="${40 + i * 230 + 180}" cy="400" r="10" fill="#F2C94C" stroke="#1A1210" stroke-width="4"/>`).join('')}</g>
    <g transform="translate(760 360)"><rect width="270" height="1200" rx="20" fill="#E9EEF2" stroke="#1A1210" stroke-width="9"/><path d="M 0 440 H 270" stroke="#1A1210" stroke-width="7"/><rect x="230" y="120" width="16" height="200" rx="6" fill="#9AA4AC"/><rect x="230" y="520" width="16" height="260" rx="6" fill="#9AA4AC"/>
      <rect x="40" y="60" width="120" height="90" fill="#FFD66B" transform="rotate(-6 100 105)"/><text x="98" y="112" text-anchor="middle" font-family="Arial Black" font-size="20" fill="#1A1210" transform="rotate(-6 100 105)">LABEL!</text></g>
    <g transform="translate(60 640)"><rect width="300" height="210" rx="10" fill="#FFF8EC" stroke="#1A1210" stroke-width="6" transform="rotate(-2)"/>
      <text x="150" y="56" text-anchor="middle" font-family="Arial Black" font-size="30" fill="#C0392B" transform="rotate(-2)">PANTRY RULES</text>
      ${['1. Label your baon', '2. Hugasan ang mug', '3. Walang away'].map((x, i) => `<text x="28" y="${104 + i * 38}" font-family="Arial" font-weight="700" font-size="24" fill="#1A1210" transform="rotate(-2)">${x}</text>`).join('')}</g>
    <g transform="translate(470 610)"><rect width="200" height="130" rx="10" fill="#3A3E46" stroke="#1A1210" stroke-width="7"/><rect x="18" y="18" width="120" height="94" rx="6" fill="#1E2228"/><circle cx="168" cy="44" r="10" fill="#9AA4AC"/><rect x="154" y="70" width="28" height="10" rx="4" fill="#4CC65A"/></g>
    <rect x="0" y="1560" width="1080" height="360" fill="#C9A878"/><g opacity="0.3" stroke="#8A6A40" stroke-width="4">${[...Array(10)].map((_, i) => `<path d="M ${i * 120} 1560 V 1920"/>`).join('')}</g>`,
  // Christmas party: the office with garlands, Kevin's paper parol and a banner
  party: `${OFFICE_BG}${cubicle(-20, 1100, 1060, 900, 'ep')}
    <path d="M -20 300 Q 135 380 270 300 Q 405 380 540 300 Q 675 380 810 300 Q 945 380 1100 300" fill="none" stroke="#2E8A3A" stroke-width="26" stroke-linecap="round"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${70 + i * 135}" cy="${338 + (i % 2) * 10}" r="16" fill="${['#E84F4F', '#F2C94C', '#2F7DD1'][i % 3]}" stroke="#1A1210" stroke-width="4"/>`).join('')}
    <g transform="translate(540 470)"><rect x="-330" y="-56" width="660" height="112" rx="14" fill="#C0392B" stroke="#1A1210" stroke-width="8"/>
      <text x="0" y="22" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-size="58" textLength="580" lengthAdjust="spacingAndGlyphs" fill="#FFF8EC">MERRY CHRISTMAS!</text></g>
    <g class="parol" transform="translate(900 700)"><path d="M 0 -120 L 30 -38 L 116 -38 L 46 12 L 72 96 L 0 46 L -72 96 L -46 12 L -116 -38 L -30 -38 Z" fill="#F2C94C" stroke="#1A1210" stroke-width="7" stroke-linejoin="round"/>
      <circle r="26" fill="#E84F4F" stroke="#1A1210" stroke-width="5"/><path d="M -40 80 l -10 120 M 0 60 l 0 150 M 40 80 l 10 120" stroke="#E84F4F" stroke-width="8"/>
      <text x="0" y="250" text-anchor="middle" font-family="Arial" font-weight="800" font-size="22" fill="#1A1210">gawa ni Kevin</text></g>`,
};
const FRONTS = {
  desk: `<g id="desk-g"><rect x="-20" y="1440" width="1120" height="44" rx="10" fill="url(#deskTop)" stroke="#1A1210" stroke-width="6"/>
    <rect x="0" y="1480" width="1080" height="440" fill="#7A5034"/><path d="M 0 1530 H 1080" stroke="#5A3A24" stroke-width="6"/>
    <g transform="translate(150 1442)"><rect x="-120" y="-250" width="240" height="170" rx="12" fill="#2A2E36" stroke="#1A1210" stroke-width="7"/><rect x="-104" y="-236" width="208" height="140" rx="5" fill="#9ED2F5"/>
      <path d="M -80 -130 h 120 M -80 -160 h 150 M -80 -190 h 90" stroke="#2F7DD1" stroke-width="10" stroke-linecap="round"/>
      <rect x="-16" y="-82" width="32" height="70" fill="#3A3E46"/><rect x="-70" y="-14" width="140" height="16" rx="6" fill="#3A3E46" stroke="#1A1210" stroke-width="4"/></g>
    <g transform="translate(400 1446)"><rect x="-90" y="-26" width="180" height="22" fill="#FFF" stroke="#1A1210" stroke-width="4"/><rect x="-80" y="-44" width="180" height="22" fill="#F7F2EA" stroke="#1A1210" stroke-width="4" transform="rotate(-3)"/></g>
    <g id="steve-g" transform="translate(860 1446) scale(1.15)">${steveSVG({ id: 'ep' })}</g></g>`,
  jeepney: `<rect x="-20" y="1430" width="1120" height="70" rx="14" fill="#8A2E2E" stroke="#1A1210" stroke-width="6"/><rect x="0" y="1495" width="1080" height="430" fill="#6A2424"/>
    <path d="M 0 1470 H 1080" stroke="#fff" stroke-width="5" opacity="0.25"/>`,
  // conference table (top edge y 1420) with pandesal, mugs and a laptop; seated cast stand behind it
  meeting: `<g id="table-g"><path d="M -40 1420 H 1120 V 1500 H -40 Z" fill="#6E4A30" stroke="#1A1210" stroke-width="7"/><path d="M -40 1420 H 1120" stroke="#9A6A44" stroke-width="10"/>
    <rect x="-40" y="1500" width="1160" height="420" fill="#4A3020"/><path d="M 0 1560 H 1080" stroke="#2E1E14" stroke-width="6" opacity="0.6"/>
    <g transform="translate(400 1424)"><path d="M -70 0 L -58 -120 L 58 -120 L 70 0 Z" fill="#D9B98A" stroke="#1A1210" stroke-width="6"/><path d="M -58 -120 l 10 -14 l 20 10 l 18 -12 l 20 12 l 18 -10 l 14 14" fill="#D9B98A" stroke="#1A1210" stroke-width="5" stroke-linejoin="round"/>
      <text x="0" y="-52" text-anchor="middle" font-family="Arial Black" font-size="22" fill="#8A4A20">PANDESAL</text>
      ${[[-110, -14], [100, -14], [-150, -38]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="40" ry="26" fill="#D98E48" stroke="#1A1210" stroke-width="5"/><path d="M ${x - 22} ${y - 8} q 22 -12 44 0" fill="none" stroke="#F2C590" stroke-width="5"/>`).join('')}</g>
    <g transform="translate(250 1420)"><path d="M -110 0 L -96 -120 L 96 -120 L 110 0 Z" fill="#3A3E46" stroke="#1A1210" stroke-width="6"/><circle cx="0" cy="-62" r="12" fill="#9AA4AC"/></g>
    <g transform="translate(720 1424)"><path d="M -30 0 L -34 -62 L 34 -62 L 30 0 Z" fill="#FFF" stroke="#1A1210" stroke-width="6"/><rect x="-34" y="-44" width="68" height="20" fill="#C0392B"/><path d="M 32 -50 q 26 0 24 18 q -2 16 -26 14" fill="none" stroke="#1A1210" stroke-width="6"/></g></g>`,
  cr: `<rect x="-20" y="1440" width="1120" height="40" rx="10" fill="#FFFFFF" stroke="#1A1210" stroke-width="6"/><rect x="0" y="1476" width="1080" height="444" fill="#E4ECEE"/>
    <path d="M 380 1444 Q 540 1520 700 1444" fill="#D6E2E6" stroke="#1A1210" stroke-width="6"/><path d="M 540 1400 v -50 q 0 -20 30 -20 h 40" fill="none" stroke="#9AA4AC" stroke-width="18" stroke-linecap="round"/>
    <g transform="translate(180 1440)"><path d="M -36 0 L -30 -90 L 30 -90 L 36 0 Z" fill="#7FC8FF" stroke="#1A1210" stroke-width="5"/><path d="M -6 -90 L -16 -190 M 10 -90 L 20 -180" stroke="#E84F4F" stroke-width="10" stroke-linecap="round"/></g>
    <g transform="translate(860 1440)"><rect x="-40" y="-110" width="80" height="110" rx="14" fill="#F2C94C" stroke="#1A1210" stroke-width="5"/><rect x="-16" y="-136" width="32" height="30" fill="#9AA4AC" stroke="#1A1210" stroke-width="4"/><text x="0" y="-40" text-anchor="middle" font-family="Arial Black" font-size="18" fill="#1A1210">SOAP</text></g>`,
  pantry: `<rect x="-20" y="1440" width="1120" height="44" rx="10" fill="#E9E1D0" stroke="#1A1210" stroke-width="6"/><rect x="0" y="1480" width="1080" height="440" fill="#A97A4A"/><path d="M 0 1540 H 1080" stroke="#7A5434" stroke-width="6"/>
    <g transform="translate(150 1444)"><rect x="-80" y="-120" width="160" height="120" rx="8" fill="#C0392B" stroke="#1A1210" stroke-width="6"/><text x="0" y="-62" text-anchor="middle" font-family="Arial Black" font-size="26" fill="#FFF">3-in-1</text><text x="0" y="-28" text-anchor="middle" font-family="Arial Black" font-size="20" fill="#FFD66B">COFFEE</text></g>
    <g transform="translate(940 1444)"><path d="M -34 0 L -38 -70 L 38 -70 L 34 0 Z" fill="#FFF" stroke="#1A1210" stroke-width="6"/><path d="M 36 -56 q 28 0 26 20 q -2 18 -28 16" fill="none" stroke="#1A1210" stroke-width="6"/><rect x="-38" y="-48" width="76" height="20" fill="#2F7DD1"/></g>`,
  party: `<g><rect x="-20" y="1440" width="1120" height="44" rx="10" fill="#C0392B" stroke="#1A1210" stroke-width="6"/><rect x="0" y="1480" width="1080" height="440" fill="#8A2424"/>
    ${[...Array(14)].map((_, i) => `<path d="M ${i * 80} 1484 l 40 60 l 40 -60" fill="#F2C94C" stroke="#1A1210" stroke-width="4"/>`).join('')}
    <g transform="translate(220 1444)"><ellipse cx="0" cy="-20" rx="120" ry="30" fill="#FFF" stroke="#1A1210" stroke-width="6"/><path d="M -90 -34 q 30 -50 90 -40 q 60 -10 90 40" fill="#E8B04A" stroke="#1A1210" stroke-width="5"/><text x="0" y="-60" text-anchor="middle" font-family="Arial Black" font-size="22" fill="#7A4A10">PANCIT</text></g>
    <g transform="translate(860 1444)"><rect x="-90" y="-120" width="180" height="120" rx="6" fill="#2E8A3A" stroke="#1A1210" stroke-width="6"/><rect x="-14" y="-120" width="28" height="120" fill="#F2C94C"/><path d="M -90 -60 H 90" stroke="#F2C94C" stroke-width="24"/><path d="M 0 -120 q -50 -50 -60 -10 q 30 10 60 10 q 30 0 60 -10 q -10 -40 -60 10" fill="#F2C94C" stroke="#1A1210" stroke-width="5"/></g>
    <g id="steve-g" transform="translate(560 1446) scale(1.05)" opacity="0">${steveSVG({ id: 'pt' })}</g></g>`,
  office: '', board: '',
};

const NAMES = { bruno: 'BRUNO', 'sir-ramos': 'SIR RAMOS', nanay: 'NANAY', 'ms-leng': 'MS. LENG', kevin: 'KEVIN' };

export async function createEpisode({ code, set = 'desk', next }) {
  const style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
  document.body.insertAdjacentHTML('afterbegin', `<div id="frame">
    <div id="world" class="layer"><svg id="set" class="layer" width="1080" height="1920" viewBox="0 0 1080 1920">${SET_DEFS}<g id="setg">${SETS[set] || ''}</g></svg>
      <div id="cast" class="layer"></div>
      <svg id="front" class="layer" width="1080" height="1920" viewBox="0 0 1080 1920">${SET_DEFS.replace(/id="/g, 'id="f-').replace(/url\(#/g, 'url(#f-')}<g id="frontg">${FRONTS[set] || ''}</g></svg>
      <div id="props" class="layer"></div></div>
    <div id="tint" class="layer"></div><div id="flash" class="layer"></div>
    <div id="insert" class="layer"></div><div id="pops" class="layer"></div><div id="subs"></div>
    <div id="black" class="layer"></div><div id="cards" class="layer"></div><div id="brand" class="layer"></div>
  </div><div class="controls" id="controls"></div>`);
  const $ = id => document.getElementById(id);
  const fixFront = () => { $('frontg').innerHTML = $('frontg').innerHTML.replace(/url\(#(?!f-)/g, 'url(#f-'); };
  fixFront();
  const EP = new URL('../', location.href).pathname;
  const RENDER = new URLSearchParams(location.search).has('render');
  if (!RENDER) document.body.classList.add('preview');
  const lines = (await (await fetch(EP + 'audio/dialogue/temp/lines.json')).json()).lines;
  const info = await (await fetch(EP + 'episode.json')).json();
  const getJ = u => fetch(u).then(r => r.ok ? r.json() : null).catch(() => null);
  let nextInfo = next === null ? null : await getJ(next || EP + `../episode-${String(info.episode + 1).padStart(3, '0')}/episode.json`);
  if (!nextInfo && next === undefined) nextInfo = await getJ(EP + `../../season-${String(info.season + 1).padStart(2, '0')}/episode-001/episode.json`);
  await buildIntro();
  const outro = await buildOutro($('brand'), { next: nextInfo ? `${nextInfo.season !== info.season ? 'S' + nextInfo.season + ' ' : ''}Ep. ${nextInfo.episode} · ${nextInfo.title}` : null, finale: nextInfo && nextInfo.season !== info.season });
  const title = titleCard($('cards'), info);

  const pops = [], timed = [], typers = [];
  const K = {
    $, EP, info, lines, code, W, H, _set: set, title,
    id: (sc, ln) => `${code}_scene${String(sc).padStart(2, '0')}_line${String(ln).padStart(2, '0')}`,
    scheduler: () => (K.S = scheduler(lines, 0)),
    async cast(name, opts = {}) { return actor($(opts.layer || 'cast'), name, { anchor: opts.anchor || [0, 500] }); },
    /** Big outlined pop text near the top, auto-timed (at, dur, y). */
    pop(text, cls, at, dur, y = 260) { const e = el('div', 'pop ' + cls, $('pops'), text); e.style.top = y + 'px'; pops.push({ e, at, dur }); return e; },
    /** Sticky-note card (on-screen text the script calls out). Show it with K.show(e, a, b, {anim:'drop'}). */
    sticky(html, y = 250, cls = '') { const e = el('div', 'sticky ' + cls, $('pops'), html); e.style.top = y + 'px'; return e; },
    emoji(text) { return el('div', 'emoji', $('pops'), text); },
    overlay(cls, html, parent = 'pops') { return el('div', cls, $(parent), html); },
    /** Chat phone (Nanay is text-only). msgs: [{text, me, at}] -> bubbles pop in at their times; phone shows a..b. av = avatar emoji. */
    chat(name, sub, msgs, a, b, av = '👩') {
      const ph = el('div', 'k-phone', $('insert'), `<div class="app"><div class="av">${av}</div><div>${name}<small>${sub}</small></div></div><div class="body"></div>`);
      const body = ph.querySelector('.body');
      for (const m of msgs) { const e = el('div', 'msg' + (m.me ? ' me' : ''), body, m.text + (m.time ? `<i>${m.time}</i>` : '')); timed.push({ e, a: m.at, b: 1e9, anim: 'pop' }); }
      timed.push({ e: ph, a, b, anim: 'slide', from: 400 });
      return ph;
    },
    /** Generic phone screen (GCash list, voice note, email, comments): app bar + free HTML body, shown a..b. */
    phone(title, sub, bodyHTML, a, b, { color = '#2F7DD1', av = '📱' } = {}) {
      const ph = el('div', 'k-phone', $('insert'), `<div class="app" style="background:${color}"><div class="av" style="background:#fff3">${av}</div><div>${title}<small>${sub}</small></div></div><div class="body">${bodyHTML}</div>`);
      timed.push({ e: ph, a, b, anim: 'slide', from: 400 });
      return ph;
    },
    /** Show an element between a and b. o: {box: css, anim: 'pop'|'slide'|'slideX'|'fade'|'drop', from: px, base: transform prefix} */
    show(e, a, b, o = {}) { timed.push({ e, a, b, ...o }); return e; },
    type(e, text, a, dur) { typers.push({ e, text, a, dur }); return e; },
    /** Swap the set mid-episode (desk | office | jeepney | board | meeting), front layer follows. */
    setScene(name) { if (K._set !== name) { $('setg').innerHTML = SETS[name] || ''; $('frontg').innerHTML = FRONTS[name] || ''; fixFront(); K._set = name; } },
    steve() { return $('frontg').querySelector('#steve-g'); },
  };

  /** cfg: { end, cast: {name: {actor, pos(t)->[x,y,k,opacity?], seed, mouth, bob, state(t)}}, keys, dir,
   *  shots: [{t, shot}], cam(t)->[fx,fy,z], shake(t), tint(t)->css, flash(t), inserts: {shotName: element}, frame(t, c), sfx, music, subsTop(shot) } */
  K.run = function run(cfg) {
    const { cues } = K.S;
    const T_END = cfg.end;
    const EPDUR = T_END + (cfg.tail ?? 0.6);
    const DURATION = INTRO + EPDUR + OUTRO;
    const keys = cfg.keys;
    for (const d of cfg.dir || []) (keys[d[0]] ||= []).push({ t: d[1].start - 0.15, expr: d[2], pose: d[3], look: d[4] || [0, 0] });
    for (const k of Object.values(keys)) k.sort((a, b) => a.t - b.t);
    const MOUTH = {};
    for (const c of cues) (MOUTH[c.character] ||= []).push(...lipSyncFromText(c.text, c.start, c.end));
    for (const k of Object.values(MOUTH)) k.sort((a, b) => a.t - b.t);
    const shotAt = t => step(cfg.shots.map(s => ({ t: s.t, v: s.shot })), t, 'room');

    function charState(name, t, seed, mouthName) {
      const ks = keys[name] || [{ t: 0, expr: 'neutral', pose: 'idle', look: [0, 0] }]; let i = -1;
      for (let j = 0; j < ks.length; j++) if (ks[j].t <= t) i = j;
      const cur = ks[Math.max(0, i)], prev = ks[i - 1];
      let pose = cur.pose; const dt = t - cur.t;
      if (prev && dt < 0.3 && prev.pose !== cur.pose) pose = { from: prev.pose, to: cur.pose, k: ease.inOut(dt / 0.3) };
      return { pose, expression: cur.expr, look: cur.look, mouth: mouthAt(MOUTH[mouthName] || [], t), blink: blinkAt(t, seed) };
    }

    function epFrame(t) {
      const shot = shotAt(t);
      cfg.scene?.(t, shot);
      let [fx, fy, z] = cfg.cam(t);
      if (cfg.clamp !== false) { z = Math.max(1, z); fx = clamp(fx, W / 2 / z, W - W / 2 / z); fy = clamp(fy, H / 2 / z, H - H / 2 / z); }
      const shake = cfg.shake ? cfg.shake(t) : 0;
      $('world').style.transform = `translate(${W / 2 + shake}px, ${H / 2}px) scale(${z}) translate(${-fx}px, ${-fy}px)`;
      $('world').style.display = shot === 'room' ? '' : 'none';
      const pos = {};
      for (const [name, c] of Object.entries(cfg.cast)) {
        const p = typeof c.pos === 'function' ? c.pos(t) : c.pos; pos[name] = p;
        c.actor.place(p[0], p[1], p[2], p[3] ?? 1);
        if ((p[3] ?? 1) <= 0) continue;
        const st = charState(name, t, c.seed || 1, c.mouth || name);
        c.actor.p.apply({ ...st, y: (c.bob ?? 1) * idleBob(t + (c.seed || 0) * 0.3), ...(c.state ? c.state(t, st) : {}) });
      }
      const toScreen = (wx, wy) => [W / 2 + (wx - fx) * z, H / 2 + (wy - fy) * z];
      $('tint').style.background = cfg.tint ? cfg.tint(t) : '';
      $('flash').style.opacity = cfg.flash ? cfg.flash(t) : 0;
      for (const [name, e] of Object.entries(cfg.inserts || {})) e.style.display = shot === name ? 'block' : 'none';
      for (const p of pops) apply(p.e, popStyle(t, p.at, p.dur));
      for (const m of timed) {
        let o = t > m.a && t < m.b ? Math.min(prog(t, m.a, 0.25), 1 - prog(t, m.b - 0.25, 0.25)) : 0;
        if (m.onlyShot && shot !== m.onlyShot) o = 0;
        const k = m.anim === 'drop' ? ease.back(prog(t, m.a, 0.4)) : ease.out(prog(t, m.a, 0.35));
        const tr = m.anim === 'slide' ? `translateY(${(1 - k) * (m.from ?? 300)}px)` : m.anim === 'slideX' ? `translateX(${(1 - k) * (m.from ?? -600)}px)`
          : m.anim === 'drop' ? `rotate(${(m.rot ?? -2) + (1 - k) * -8}deg) scale(${0.6 + 0.4 * k})` : m.anim === 'fade' ? '' : `scale(${0.85 + 0.15 * ease.back(prog(t, m.a, 0.35))})`;
        apply(m.e, { ...(m.box || {}), opacity: o, transform: (m.base || '') + ' ' + tr });
      }
      for (const y of typers) { const n = Math.floor(y.text.length * prog(t, y.a, y.dur)); const tx = y.e.querySelector('.tx') || y.e; tx.textContent = y.text.slice(0, n); }
      title.frame(t);
      cfg.frame?.(t, { shot, fx, fy, z, toScreen, pos });
      const cue = cues.find(c => t >= c.start - 0.05 && t < c.end + 0.15);
      $('subs').innerHTML = cue && shot !== 'black' && !(cfg.noSubs && cfg.noSubs(t)) ? `<span class="pill"><span class="who">${NAMES[cue.character] || cue.character.toUpperCase()}</span>${cue.text}</span>` : '';
      $('subs').style.top = (cfg.subsTop ? cfg.subsTop(shot, t) : 1600) + 'px';
      $('black').style.opacity = shot === 'black' ? 1 : 0;
    }
    function frame(t) {
      if (t >= INTRO + EPDUR) { outro.frame(t - INTRO - EPDUR); return; }
      outro.hide(); epFrame(t - INTRO);
    }
    const fx = x => ({ ...x, t: +(x.t + INTRO).toFixed(3) });
    window.__ep = {
      duration: DURATION, fps: 30,
      timeline: { duration: DURATION, intro: INTRO, outro_start: +(INTRO + EPDUR).toFixed(3),
        cues: cues.map(c => ({ id: c.id, character: c.character, start: +(c.start + INTRO).toFixed(3), end: +(c.end + INTRO).toFixed(3), wav: c.temp_wav, text: c.text })),
        sfx: (cfg.sfx || []).filter(x => x.t >= 0).map(fx),
        music: [{ t: 0, mood: 'none' }, ...(cfg.music || []).map(fx), { t: +(INTRO + EPDUR).toFixed(3), mood: 'none' }],
        stems: [{ t: +(INTRO + EPDUR).toFixed(3), wav: PROJECT + 'brand/kit/audio/outro.wav' }],
        marks: cfg.marks || {} },
      seek(t) { frame(t); return true; },
    };
    if (!RENDER) {
      const fit = Math.min(0.9, (innerHeight - 70) / 1920); document.body.style.setProperty('--fit', fit);
      const c = $('controls');
      c.innerHTML = `<button id="pp">▶ Play</button><input type="range" id="sc" min="0" max="${DURATION}" step="0.01" value="0"><span id="tt"></span>`;
      let playing = false, t0 = 0, p = 0;
      const audio = new Audio(EP + `renders/${code}_temp_mix.wav`); audio.preload = 'auto';
      $('pp').onclick = () => { playing = !playing; $('pp').textContent = playing ? '❚❚ Pause' : '▶ Play'; t0 = performance.now() / 1000 - p;
        if (playing) { audio.currentTime = p; audio.play().catch(() => {}); } else audio.pause(); };
      $('sc').oninput = e => { p = +e.target.value; t0 = performance.now() / 1000 - p; audio.currentTime = p; };
      const loop = () => { if (playing) { p = performance.now() / 1000 - t0; if (p > DURATION) { playing = false; audio.pause(); } $('sc').value = p; }
        frame(p); $('tt').textContent = p.toFixed(2) + ' / ' + DURATION.toFixed(1) + ' s'; requestAnimationFrame(loop); };
      loop();
    } else frame(0);
    document.title = 'ready';
  };
  return K;
}
