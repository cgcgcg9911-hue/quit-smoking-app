const PATHS = {
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  walk: '<circle cx="13" cy="4.5" r="1.7"/><path d="M8 21l3.5-6-2-3L11 8l3 2.5 3 1M12.5 15.5L15 21M7.5 11.5L11 8"/>',
  play: '<path d="M7.5 8h9A5 5 0 0121 14.8a2.4 2.4 0 01-4.2.7L15.5 14h-7l-1.3 1.5a2.4 2.4 0 01-4.2-.7A5 5 0 017.5 8zM8 9.8v2.4M6.8 11h2.4M15.8 11h.01"/>',
  hobby: '<path d="M4 20l1.2-4.4L15.6 5.2a2.2 2.2 0 013.2 3.2L8.4 18.8zM13.6 7.2l3.2 3.2"/>',
  cigarette: '<path d="M3 14h13v4H3zM12 14v4M20 14v4M20 10.5c0-2.5-2.5-2-2.5-4.5"/>',
  puzzle: '<path d="M4 8h4.2a2.3 2.3 0 114.6 0H17v4.2a2.3 2.3 0 110 4.6V20H4z"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-1 .7-1.5 1.2-1.5 2.2M12 16.8h.01"/>',
  chart: '<path d="M5 20v-7M12 20V4M19 20v-11"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  home: '<path d="M4 10.5L12 4l8 6.5V20H4zM9.5 20v-6h5v6"/>',
  wallet: '<path d="M18 8V5H5.5a1.5 1.5 0 000 3H20v11H5.5A1.5 1.5 0 014 17.5V6.5M20 11.5h-4a2 2 0 000 4h4"/>',
  wind: '<path d="M3 9h10a2.5 2.5 0 10-2.4-3.2M3 13h15a2.5 2.5 0 11-2.4 3.2M3 17h7a2 2 0 11-1.9 2.6"/>',
  back: '<path d="M9 5l7 7-7 7"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  heart: '<path d="M12 20S4 15 4 9.3A4.3 4.3 0 0112 7a4.3 4.3 0 018 2.3C20 15 12 20 12 20z"/>',
  gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
};
export const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${PATHS[name]}</svg>`;

// Drawn over the calm, happy and breathing flames, on the same 200 x 220 canvas.
const WEAR = {
  glasses: '<path d="M64 147h72" stroke="#10324A" stroke-width="5"/><rect x="66" y="144" width="30" height="20" rx="8" fill="#10324A"/><rect x="104" y="144" width="30" height="20" rx="8" fill="#10324A"/><path d="M73 150l7-3M111 150l7-3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  bow: '<path d="M100 200L74 188v24zM100 200l26-12v24z" fill="#0B6E8F"/><circle cx="100" cy="200" r="7" fill="#10324A"/>',
  crown: '<path d="M72 128l-6-30 18 13 16-21 16 21 18-13-6 30z" fill="#fff" stroke="#10324A" stroke-width="4" stroke-linejoin="round"/><circle cx="100" cy="116" r="4" fill="#0B6E8F"/>',
  flower: '<g transform="translate(140 128)"><circle cx="0" cy="-9" r="7" fill="#F7A8C4"/><circle cx="9" cy="-2" r="7" fill="#F7A8C4"/><circle cx="5" cy="8" r="7" fill="#F7A8C4"/><circle cx="-5" cy="8" r="7" fill="#F7A8C4"/><circle cx="-9" cy="-2" r="7" fill="#F7A8C4"/><circle r="6" fill="#fff"/></g>',
  wings: '<path d="M30 150C2 120-22 124-26 136c6 2 8 6 6 10-8 0-10 6-6 12 8 0 12 2 12 8 14 4 32 2 44-6zM170 150c28-30 52-26 56-14-6 2-8 6-6 10 8 0 10 6 6 12-8 0-12 2-12 8-14 4-32 2-44-6z" fill="#fff" stroke="#8FD3F4" stroke-width="4" stroke-linejoin="round"/>',
  stars: [[22, 60, 1], [176, 48, 1.2], [188, 96, 0.7], [10, 104, 0.7]].map(([x, y, k]) =>
    `<path transform="translate(${x} ${y}) scale(${k})" d="M0-12L3.5-3.5 12 0 3.5 3.5 0 12-3.5 3.5-12 0-3.5-3.5z" fill="#FFC83D"/>`).join(''),
};

/** mood: calm | happy | breathing | protected | low. worn: ids from REWARDS. */
export function flame(mood, width, scale = 1, worn = []) {
  const extras = ['protected', 'low'].includes(mood) ? '' : worn.map((id) => WEAR[id] ?? '').join('');
  return `<span class="flame" style="width:${width}px${scale === 1 ? '' : `;transform:scale(${scale.toFixed(2)})`}">`
    + `<img src="img/flame-${mood}.svg" alt="" width="200" height="220">`
    + `${extras && `<svg viewBox="0 0 200 220" fill="none" aria-hidden="true">${extras}</svg>`}</span>`;
}

const SCALLOP = Array.from({ length: 144 }, (_, i) => {
  const a = (i / 144) * Math.PI * 2;
  const r = 47 + 3 * Math.cos(a * 12);
  return `${(50 + r * Math.sin(a)).toFixed(1)},${(50 - r * Math.cos(a)).toFixed(1)}`;
}).join(' ');
export const badge = (n, size, color = 'var(--flame)') =>
  `<span class="badge" style="width:${size}px;height:${size}px;font-size:${size * 0.4}px"><svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="${SCALLOP}" fill="${color}"/></svg><span>${n}</span></span>`;
