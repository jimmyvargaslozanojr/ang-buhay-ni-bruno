// Ang Buhay ni Bruno brand kit: logo, title card and outro, shared by every episode so they never drift.
// The series' fixed intro ("Ako si Bruno. 9-to-5… at may kape pa ako.") is acted inside each episode, so the
// brand pre-roll is 0 s; the logo comes in as a title card over that first shot (titleCard below).
// Each builder returns { duration, frame(t), hide() }, a pure function of time like the rest of the studio.
import { ease, prog, el } from '/studio/engine.js';

export const BRAND = {
  cream: '#F6EBD9', coffee: '#6B4426', espresso: '#2A1C14', cup: '#C0392B', polo: '#5E9CC8', note: '#FFD66B', ink: '#1A1210',
  name: 'Ang Buhay ni Bruno', tagline: '9-to-5… at may kape pa ako.', signoff: 'If you know, you know.',
};
export const INTRO_DURATION = 0;
export const OUTRO_DURATION = 3.2;

const CSS = `
.bb-root { position: absolute; inset: 0; overflow: hidden; font-family: "Segoe UI Black", "Arial Black", Arial, sans-serif; color: #fff; }
.bb-bg { position: absolute; inset: 0; background: radial-gradient(80% 55% at 50% 40%, #8A5A36 0%, #4A2E1E 55%, #20140E 100%); }
.bb-rings { position: absolute; inset: 0; background: repeating-radial-gradient(circle at 50% 40%, rgba(255,235,200,.05) 0 30px, transparent 30px 60px); }
.bb-logo { position: absolute; left: 50%; transform-origin: 50% 50%; }
.bb-next { position: absolute; left: 90px; right: 90px; top: 1060px; border-radius: 30px; background: ${'#F6EBD9'}; border: 6px solid #1A1210; color: #1A1210;
  padding: 24px 30px; text-align: center; box-shadow: 0 12px 0 #1A1210; }
.bb-next small { display: block; font: 800 32px "Segoe UI", Arial; letter-spacing: 5px; color: #C0392B; }
.bb-next b { display: block; font-size: 58px; margin-top: 6px; line-height: 1.05; }
.bb-follow { position: absolute; left: 50%; width: 660px; margin-left: -330px; top: 1340px; text-align: center; border-radius: 999px; padding: 24px 0;
  background: #C0392B; color: #fff; font-size: 52px; border: 6px solid #1A1210; box-shadow: 0 10px 0 #1A1210; }
.bb-title { position: absolute; left: 50%; top: 150px; width: 820px; margin-left: -410px; text-align: center; opacity: 0; }
.bb-title .ep { display: inline-block; margin-top: 4px; font: 900 40px "Segoe UI Black", Arial; letter-spacing: 4px; color: #1A1210; background: #FFD66B;
  border: 5px solid #1A1210; border-radius: 14px; padding: 6px 22px; transform: rotate(-2deg); box-shadow: 0 6px 0 #1A1210; }
`;

export function injectCSS() {
  if (document.getElementById('bb-css')) return;
  const s = document.createElement('style'); s.id = 'bb-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Series logo as an SVG string (viewBox 1000x560): red "ANG BUHAY NI" label, big cream BRUNO, steaming KAPE cup. */
export function logoSVG({ id = 'lg', cup = true } = {}) {
  return `<svg viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="${id}-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8EC"/><stop offset="1" stop-color="#F0DCBC"/></linearGradient>
  <linearGradient id="${id}-cup" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4DCCF"/></linearGradient></defs>
  <g class="logo-label" transform="rotate(-3 300 90)">
    <rect x="60" y="40" width="500" height="100" rx="16" fill="#C0392B" stroke="#1A1210" stroke-width="12"/>
    <text x="310" y="114" text-anchor="middle" font-family="Segoe UI Black, Arial Black, Arial" font-weight="900" font-size="60" textLength="430" lengthAdjust="spacingAndGlyphs" fill="#FFF8EC">ANG BUHAY NI</text>
  </g>
  <g class="logo-word">
    <text x="${cup ? 400 : 500}" y="384" text-anchor="middle" font-family="Segoe UI Black, Arial Black, Arial" font-weight="900" font-size="230" textLength="${cup ? 660 : 820}" lengthAdjust="spacingAndGlyphs"
      fill="url(#${id}-w)" stroke="#1A1210" stroke-width="30" stroke-linejoin="round" paint-order="stroke fill">BRUNO</text>
    <text x="${cup ? 400 : 500}" y="384" text-anchor="middle" font-family="Segoe UI Black, Arial Black, Arial" font-weight="900" font-size="230" textLength="${cup ? 660 : 820}" lengthAdjust="spacingAndGlyphs"
      fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.6" transform="translate(-4 -6)">BRUNO</text>
  </g>
  ${cup ? `<g class="logo-cup" transform="translate(862 296) rotate(8) scale(0.92)">
    <path class="logo-steam" d="M -26 -150 q -18 -26 0 -52 q 18 -26 0 -52 M 10 -144 q -18 -26 0 -52 q 18 -26 0 -52" fill="none" stroke="#FFF8EC" stroke-width="12" stroke-linecap="round" opacity="0.85"/>
    <path d="M -76 -110 L 76 -110 L 62 100 Q 58 124 34 124 L -34 124 Q -58 124 -62 100 Z" fill="url(#${id}-cup)" stroke="#1A1210" stroke-width="14" stroke-linejoin="round"/>
    <rect x="-80" y="-20" width="160" height="70" fill="#C0392B" stroke="#1A1210" stroke-width="8"/>
    <text x="0" y="30" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-weight="900" font-size="46" fill="#FFF8EC">KAPE</text>
    <path d="M 70 -70 Q 132 -66 128 -6 Q 124 54 66 50" fill="none" stroke="#1A1210" stroke-width="26"/><path d="M 70 -70 Q 132 -66 128 -6 Q 124 54 66 50" fill="none" stroke="#FFFFFF" stroke-width="10"/>
    <rect x="-88" y="-130" width="176" height="30" rx="12" fill="#E8E0D4" stroke="#1A1210" stroke-width="12"/></g>` : ''}
  <g class="logo-sub"><rect x="250" y="432" width="500" height="92" rx="46" fill="#1A1210"/>
    <text x="500" y="494" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-weight="900" font-size="44" textLength="420" lengthAdjust="spacingAndGlyphs" fill="#FFD66B">9-TO-5 · MAY KAPE</text></g>
</svg>`;
}

/** Title card over the episode's fixed intro shot: logo drops in, episode tag slaps on, both leave at `out`. */
export function titleCard(parent, { season, episode, title, type }) {
  injectCSS();
  const box = el('div', 'bb-title', parent, `${logoSVG({ id: 'tc' })}<div class="ep">${season > 1 ? 'S' + season + ' · ' : ''}${type === 'bonus' ? 'BONUS' : 'EP. ' + episode} · ${(title || '').toUpperCase()}</div>`);
  const ep = box.querySelector('.ep');
  return {
    el: box,
    frame(t, at = 0.15, out = 3.1) {
      const on = t > at && t < out + 0.4;
      box.style.display = on ? '' : 'none'; if (!on) return;
      const k = ease.back(prog(t, at, 0.4)), o = 1 - prog(t, out, 0.35);
      box.style.opacity = Math.min(prog(t, at, 0.15), o);
      box.style.transform = `translateY(${(1 - k) * -200 - (1 - o) * 120}px) scale(${0.85 + 0.15 * k})`;
      const e = ease.back(prog(t, at + 0.45, 0.35));
      ep.style.transform = `rotate(-2deg) scale(${e})`;
    },
  };
}

export async function buildIntro() { return { duration: 0, frame() {}, hide() {} }; }

/** Outro (3.2 s): logo settles, "Next episode" card, follow button. */
export async function buildOutro(parent, { next, finale } = {}) {
  injectCSS();
  const root = el('div', 'bb-root', parent);
  el('div', 'bb-bg', root); el('div', 'bb-rings', root);
  const logo = el('div', 'bb-logo', root, logoSVG({ id: 'out' }));
  logo.style.width = '880px'; logo.style.marginLeft = '-440px'; logo.style.top = '380px';
  const card = el('div', 'bb-next', root, next ? `<small>${finale ? 'SUSUNOD NA SEASON' : 'NEXT EPISODE'}</small><b>${next}</b>` : `<small>SALAMAT SA PANONOOD</small><b>Hanggang sa susunod!</b>`);
  const follow = el('div', 'bb-follow', root, 'FOLLOW');
  const steam = logo.querySelector('.logo-steam');
  root.style.display = 'none';
  return {
    duration: OUTRO_DURATION, root,
    hide() { root.style.display = 'none'; },
    frame(t) {
      root.style.display = '';
      const k = ease.back(prog(t, 0, 0.45));
      logo.style.transform = `scale(${0.6 + 0.4 * k}) rotate(${(1 - k) * -6}deg)`; logo.style.opacity = prog(t, 0, 0.2);
      if (steam) steam.style.transform = `translateY(${-6 * Math.sin(t * 4)}px)`;
      const c = ease.out(prog(t, 0.5, 0.4)); card.style.opacity = c; card.style.transform = `translateY(${(1 - c) * 80}px)`;
      const f = ease.back(prog(t, 0.9, 0.4)); follow.style.transform = `scale(${f * (1 + 0.03 * Math.sin(t * 8))})`;
      root.style.opacity = 1 - prog(t, OUTRO_DURATION - 0.25, 0.25);
    },
  };
}
