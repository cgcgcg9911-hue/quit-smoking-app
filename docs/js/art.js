const PATHS = {
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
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

/** mood: calm | happy | breathing | protected | low */
export const flame = (mood, width, scale = 1) =>
  `<img src="img/flame-${mood}.svg" alt="" width="${width}" height="${Math.round(width * 1.1)}"${scale === 1 ? '' : ` style="transform:scale(${scale.toFixed(2)})"`}>`;

const SCALLOP = Array.from({ length: 144 }, (_, i) => {
  const a = (i / 144) * Math.PI * 2;
  const r = 47 + 3 * Math.cos(a * 12);
  return `${(50 + r * Math.sin(a)).toFixed(1)},${(50 - r * Math.cos(a)).toFixed(1)}`;
}).join(' ');
export const badge = (n, size, color = 'var(--flame)') =>
  `<span class="badge" style="width:${size}px;height:${size}px;font-size:${size * 0.4}px"><svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="${SCALLOP}" fill="${color}"/></svg><span>${n}</span></span>`;
