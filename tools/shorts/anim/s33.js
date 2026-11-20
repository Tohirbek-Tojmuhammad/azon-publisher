// Short 33 — 3000 ga qarshi 200 000 (Siyrat 5-qism, Muʼta jangi, src 2478.55–2546.55, 54.4s)
const SPEAKER = [[0, 3.9], [24.3, 27.7], [35.4, 37.8]];
const soldier = (x, y, s, c, sp = '#cfd4d6') => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-9" y="-30" width="18" height="30" rx="5" fill="${c}"/><circle cx="0" cy="-38" r="9" fill="${c}"/><path d="M12,-58 L12,0" stroke="${sp}" stroke-width="3"/></g>`;
const horde = (n, t, a, c = '#7b2e2e') => { let s = ''; const cols = 24; for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), k = i % cols; const sc = .55 + r * .09;
  const x = 20 + k * 40 + (r % 2) * 20, y = 640 + r * 46; s += pop(t, a + r * .12, soldier(0, 0, sc, c), x, y, 1, .25); } return s; };
const band = (n, x0, y0, c = C.teal) => Array.from({ length: n }, (_, i) => soldier(x0 + (i % 6) * 34, y0 + Math.floor(i / 6) * 40, .8, c)).join('');
const bar = (x, h, t, a, n, name, col) => { const k = ease(prog(t, a, .7)); if (k <= 0) return '';
  return `<rect x="${x - 70}" y="${1050 - h * k}" width="140" height="${h * k}" rx="10" fill="${col}"/>` + txt(n, x, 1030 - h * k, 46, C.cream) + txt(name, x, 1110, 34, C.cream, 800); };
const counter = (t, a, d, v0, v1) => Math.round(lerp(v0, v1, ease(prog(t, a, d)))).toLocaleString('ru-RU').replace(/ /g, ' ');
const SCENES = [
 { a: 3.9, b: 11.1, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 3.95, label('MUSULMONLAR QÖŞINI', 0, 0, 44, C.gold, C.ink), 480, 180) +
   `<rect x="60" y="1050" width="840" height="6" fill="${C.cream}" opacity=".6"/>` +
   bar(170, 30, t, 4.0, '300', 'BADR', C.teal) + bar(380, 100, t, 4.3, '1000', 'UHUD', C.teal) +
   bar(590, 300, t, 5.4, '3000', 'XANDAQ', C.teal) + bar(800, 140, t, 7.3, '1400', 'XAYBAR', C.teal) +
   (t > 8.2 ? pop(t, 8.3, label('5–7 MINGGA HAM YETMAGAN', 0, 0, 38, C.cream, C.ink), 480, 320) : '') },
 { a: 11.1, b: 24.3, d: (t, l) => { const big = t > 16.0;
   return sky('#E9D7B0', '#CDB083') + `<rect y="600" width="960" height="680" fill="#B9925E"/>` +
     horde(big ? 24 * 13 : 24 * 7, t, big ? 16.1 : 11.3) +
     (t < 20.9 ? pop(t, 13.5, `<rect x="-300" y="-80" width="600" height="160" rx="20" fill="${C.cream}"/>${txt(counter(t, 13.5, big ? 6.5 : 2, 0, big ? 200000 : 100000), 0, 30, 96, C.redD)}`, 480, 300) : '') +
     pop(t, 11.2, label('RUM QÖŞINI', 0, 0, 52, C.red, C.cream), 480, 130) +
     (t > 16.0 && t < 20.9 ? pop(t, 16.1, label('+ ARAB QABILALARI', 0, 0, 40, C.cream, C.ink), 480, 460) : '') +
     (t > 20.8 ? pop(t, 20.9, `<rect x="-380" y="-110" width="760" height="220" rx="24" fill="${C.cream}"/>${txt('200 000', 0, -10, 80, C.redD)}${txt('qarşi', 0, 40, 34, C.ink, 800, 'middle', 'Inter')}${txt('3000 TAGINA', 0, 90, 50, C.teal)}`, 480, 330) : '');
 } },
 { a: 27.7, b: 35.4, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 27.8, label('3000  vs  200 000', 0, 0, 56, C.gold, C.ink), 480, 170) +
   pop(t, 27.9, soldier(0, 0, 3.2, C.teal), 200, 900) +
   (t > 30.4 ? Array.from({ length: t > 32.7 ? 70 : 60 }, (_, i) => pop(t, (i < 60 ? 30.6 : 32.8) + (i % 60) * .015, soldier(0, 0, .9, '#a23b3b'), 400 + (i % 10) * 52, 640 + Math.floor(i / 10) * 70, 1, .2)).join('') : '') +
   (t > 30.4 ? pop(t, 30.5, label(t > 32.7 ? '1 KIŞIGA 70 TA' : '1 KIŞIGA 60 TA', 0, 0, 48, C.red, C.cream), 480, 320) : '') +
   (t > 32.7 ? pop(t, 32.8, label('MUʼTA JANGI', 0, 0, 44, C.cream, C.teal), 480, 450) : '') },
 { a: 37.8, b: 43.7, d: (t, l) => sky('#E9D7B0', '#CDB083') + ground(1100) +
   [0, 1, 2, 3, 4].map(i => person(130 + i * 175, 1240, { s: .62, face: i < 2 ? 1 : -1, t, coat: ['#5E5A55', C.teal, '#6b6157', '#4A5560', '#5b4a3a'][i], turban: '#e8e0cc', beard: '#2a2018', robe: true })).join('') +
   pop(t, 37.9, label('MASLAHAT', 0, 0, 52, C.gold, C.ink), 480, 170) +
   card(480, 400, 840, ['Xat yozib, qöşimça', 'askar söraylikmi?'], 42, t, 38.0) +
   (t > 41.4 ? pop(t, 41.5, `<rect x="-360" y="-70" width="720" height="140" rx="18" fill="${C.cream}"/>${txt('ABDULLOH IBN RAVOHA', 0, 10, 46, C.teal)}${txt('ROZIYALLOHU ANHU', 0, 50, 24, C.goldD, 800, 'middle', 'Inter')}`, 480, 640) : '') },
 { a: 43.7, b: 53.2, d: (t, l) => darkBg('#2f4a52', '#173037') + lightBeam(480, .2) +
   pop(t, 43.8, bubble(0, 0, '"Nima uçun çiqdik?"', 0, 48, C.cream, C.ink, 1), 480, 220) +
   (t > 46.3 ? pop(t, 46.4, label('DINNI YETKAZIŞ', 0, 0, 48, C.teal, C.cream), 480, 420) : '') +
   (t > 47.0 ? pop(t, 47.1, txt('yoki', 480, 0, 40, C.cream, 800, 'middle', 'Inter'), 0, 520) : '') +
   (t > 47.9 ? pop(t, 48.0, label('ŞAHIDLIK', 0, 0, 52, C.gold, C.ink), 480, 620) : '') +
   (t > 49.4 ? pop(t, 49.5, label('BORIMIZ BILAN JANG QILAMIZ!', 0, 0, 44, C.red, C.cream), 480, 860) : '') },
 { a: 53.2, b: 54.5, d: (t, l) => sky('#E9D7B0', '#CDB083') + `<rect y="900" width="960" height="380" fill="#B9925E"/>` +
   band(18, 60, 1060) + Array.from({ length: 60 }, (_, i) => soldier(380 + (i % 15) * 38, 1000 + Math.floor(i / 15) * 44, .7, '#7b2e2e')).join('') +
   stamp(480, 560, 'JANGGA KIRIŞDILAR', t, 53.25, -6) },
];
