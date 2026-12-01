// Shared art for Ang Buhay ni Bruno: Steve the office plant, the office backdrop, desk clutter.
// Everything is an SVG string in a 1080-wide world unless noted, so episodes, banners and thumbnails draw the same things.

/** Steve: potted snake-plant-ish office plant with a name label. Origin = bottom centre of the pot; ~220 wide, ~330 tall.
 *  Leaves sit in <g class="steve-leaves"> (rotate it around 0,-120 for a "reaction" tilt). opts.title adds a nameplate. */
export function steveSVG({ id = 'st', title = '', water = false } = {}) {
  const leaf = (x, h, r, c1) => `<path d="M ${x} -120 Q ${x - 34} ${-120 - h * 0.55} ${x + r} ${-120 - h} Q ${x + 30} ${-120 - h * 0.5} ${x + 14} -120 Z" fill="${c1}" stroke="#1E3A14" stroke-width="6" stroke-linejoin="round"/>
    <path d="M ${x + 6} -126 Q ${x - 4} ${-120 - h * 0.5} ${x + r * 0.8} ${-120 - h * 0.92}" fill="none" stroke="#B9E07A" stroke-width="4" opacity="0.6"/>`;
  return `<g class="steve">
    <ellipse cx="0" cy="4" rx="120" ry="14" fill="#000" opacity="0.25"/>
    <g class="steve-leaves">
      ${leaf(-60, 150, -40, '#4E9A3A')}${leaf(-30, 210, -16, '#5FB043')}${leaf(-4, 250, 10, '#4E9A3A')}${leaf(26, 200, 40, '#68BA4A')}${leaf(52, 140, 64, '#4E9A3A')}
    </g>
    <path d="M -96 -130 L 96 -130 L 76 -6 Q 74 4 62 4 L -62 4 Q -74 4 -76 -6 Z" fill="#C8693C" stroke="#1A1210" stroke-width="8" stroke-linejoin="round"/>
    <rect x="-104" y="-146" width="208" height="30" rx="8" fill="#D9804E" stroke="#1A1210" stroke-width="8"/>
    <rect x="-56" y="-98" width="112" height="44" rx="8" fill="#FFF8EC" stroke="#1A1210" stroke-width="5"/>
    <text x="0" y="-66" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-weight="900" font-size="28" fill="#1A1210">STEVE</text>
    ${title ? `<g transform="translate(0 40)"><rect x="-130" y="-22" width="260" height="44" rx="6" fill="#D4A72C" stroke="#1A1210" stroke-width="5"/>
      <text x="0" y="10" text-anchor="middle" font-family="Segoe UI Black, Arial Black" font-weight="900" font-size="24" fill="#1A1210">${title}</text></g>` : ''}
    ${water ? `<g class="steve-drops" fill="#7FC8FF" stroke="#1A5A8A" stroke-width="3">${[[-40, -170], [10, -200], [50, -160]].map(([x, y]) => `<path d="M ${x} ${y} q 10 16 0 22 q -10 -6 0 -22 Z"/>`).join('')}</g>` : ''}
  </g>`;
}

/** Office backdrop for a W x H canvas: warm wall, window band with a Manila skyline at golden hour, cubicle panels, ceiling lights. */
export function officeBackdrop(W, H, { horizon = 0.5, id = 'ob', seed = 3 } = {}) {
  let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const wy = H * 0.1, wh = H * horizon - wy;
  let city = ''; { let x = -10; while (x < W) { const w = 40 + rnd() * 110, h = wh * (0.25 + rnd() * 0.55); city += `<rect x="${x}" y="${wy + wh - h}" width="${w}" height="${h}" fill="#6A4A6E" opacity="${0.55 + rnd() * 0.3}"/>`;
    for (let yy = wy + wh - h + 14; yy < wy + wh - 10; yy += 26) for (let xx = x + 10; xx < x + w - 12; xx += 22) if (rnd() < 0.3) city += `<rect x="${xx}" y="${yy}" width="9" height="12" fill="#FFE29A" opacity="0.8"/>`;
    x += w + 4; } }
  const mullions = [...Array(Math.ceil(W / 300) + 1)].map((_, i) => `<rect x="${i * 300 - 8}" y="${wy}" width="16" height="${wh}" fill="#D8CDBE"/>`).join('');
  const lights = [...Array(Math.ceil(W / 520) + 1)].map((_, i) => `<rect x="${i * 520 + 120}" y="${H * 0.03}" width="300" height="${H * 0.025}" rx="8" fill="#FFFDF2" stroke="#BDB3A4" stroke-width="4"/>`).join('');
  return `<defs>
    <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7EC0E8"/><stop offset="0.55" stop-color="#F6C78A"/><stop offset="1" stop-color="#F29A6A"/></linearGradient>
    <linearGradient id="${id}-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFE6D6"/><stop offset="1" stop-color="#D9CBB4"/></linearGradient>
    <linearGradient id="${id}-cub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7C9AA8"/><stop offset="1" stop-color="#5E7C8A"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#${id}-wall)"/>
  <rect y="${wy}" width="${W}" height="${wh}" fill="url(#${id}-sky)"/>
  <circle cx="${W * 0.78}" cy="${wy + wh * 0.62}" r="${wh * 0.16}" fill="#FFE8A6" opacity="0.9"/>
  ${city}${mullions}
  <rect y="${wy - 10}" width="${W}" height="16" fill="#C9BBA6"/><rect y="${wy + wh - 6}" width="${W}" height="18" fill="#C9BBA6"/>
  <rect y="0" width="${W}" height="${H * 0.08}" fill="#F7F2EA"/>${lights}`;
}

/** A cubicle partition panel (fabric, aluminium top) from x0..x1 with top edge at y, down to y+h. */
export function cubicle(x0, x1, y, h, id = 'ob') {
  return `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${h}" fill="url(#${id}-cub)" stroke="#2A3A44" stroke-width="6"/>
    <rect x="${x0}" y="${y - 12}" width="${x1 - x0}" height="16" rx="6" fill="#C9D2D8" stroke="#2A3A44" stroke-width="5"/>
    <path d="M ${x0} ${y + h * 0.5} H ${x1}" stroke="#2A3A44" stroke-width="3" opacity="0.25"/>`;
}
