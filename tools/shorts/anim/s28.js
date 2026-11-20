// Short 28 — Shishadan bo'lgan uyda yashagan (Siyrat 5-qism, src 809.08–899.15, 72.06s)
const SPEAKER = [[0, 4.0], [21.3, 24.6], [44.2, 47.2], [66.5, 72.1]];
const glassHouse = (x, y, s, t) => `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-220,0 L-220,-260 L0,-420 L220,-260 L220,0Z" fill="#CFE8EE" opacity=".55" stroke="#FFFFFF" stroke-width="10"/>
  <path d="M-220,-260 L220,-260 M0,-420 L0,0 M-110,-340 L-110,0 M110,-340 L110,0" stroke="#FFFFFF" stroke-width="6" opacity=".9"/>
  <path d="M-170,-230 L-120,-300" stroke="#fff" stroke-width="12" opacity="${.5 + .3 * Math.sin(t * 3)}" stroke-linecap="round"/>
  <rect x="-60" y="-120" width="40" height="120" fill="${C.goldD}" opacity=".8"/><circle cx="60" cy="-80" r="34" fill="${C.gold}" opacity=".85"/></g>`;
const chest = (x, y, s, t, lock) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-180" y="-120" width="360" height="200" rx="16" fill="#1d1f22"/><path d="M-180,-120 Q0,-220 180,-120Z" fill="#2a2d31"/>
  <rect x="-180" y="-40" width="360" height="16" fill="#3a3f44"/>${lock ? `<rect x="-26" y="-60" width="52" height="60" rx="8" fill="${C.goldD}"/><path d="M-16,-60 v-20 a16,16 0 0 1 32,0 v20" stroke="${C.goldD}" stroke-width="8" fill="none"/>` : ''}</g>`;
const SCENES = [
 { a: 4.0, b: 21.3, d: (t, l) => darkBg('#2f4a52', '#173037') + book(480, 1050, 1.6, C.teal, true) +
   pop(t, 4.1, label('SIYRAT DARSI', 0, 0, 52, C.gold, C.ink), 480, 170) +
   [['300', 220, 420, 9.0], ['1000', 700, 380, 9.6], ['70', 300, 650, 10.4], ['3 YIL', 680, 620, 11.0], ['12 000', 480, 520, 12.3]].map(([n, x, y, a]) => pop(t, a, `<circle r="78" fill="${C.cream}"/>${txt(n, 0, 16, n.length > 3 ? 40 : 54, C.ink)}`, x, y)).join('') +
   (t > 15.5 ? bigX(480, 520, 2.3) + pop(t, 15.6, label('FAQAT RAQAMLAR EMAS', 0, 0, 44, C.red, C.cream), 480, 820) : '') },
 { a: 24.6, b: 44.2, d: (t, l) => {
   if (t < 35.1) return sky('#F4E6CA', '#E2C79A') + ground(1100) + mosqueSil(480, 1100, 1.4, '#B8A27A') +
     pop(t, 24.7, label('U ZOT BILAN YAŞAŞ', 0, 0, 48, C.teal, C.cream), 480, 180) +
     pop(t, 25.2, label('IBRAT OLIŞ', 0, 0, 48, C.gold, C.ink), 480, 300) +
     (t > 30.3 ? pop(t, 30.4, label('HATTO MUSULMON BÖLMAGAN', 0, 0, 34, C.cream, C.ink), 480, 470) + pop(t, 30.9, label('TARIXÇILAR AYTADI:', 0, 0, 34, C.cream, C.ink), 480, 560) : '');
   return sky('#F4E6CA', '#E2C79A') + ground(1100) + glassHouse(480, 1100, 1.4, t) +
     pop(t, 35.2, label('"ŞIŞADAN BÖLGAN UYDA', 0, 0, 40, C.cream, C.teal), 480, 180) + pop(t, 35.7, label('YAŞAGAN"', 0, 0, 52, C.gold, C.ink), 480, 300) +
     (t > 38.6 ? pop(t, 38.7, label('HAMMASI KÖRINIB TURADI', 0, 0, 36, C.teal, C.cream), 480, 420) : '');
 } },
 { a: 47.2, b: 66.5, d: (t, l) => {
   if (t < 60.3) return darkBg('#2f4a52', '#173037') +
     pop(t, 47.3, label('SAHOBALAR SÖRAŞGAN', 0, 0, 40, C.cream, C.ink), 480, 180) +
     pop(t, 47.9, bubble(0, 0, '"Uyda nima qilardilar?"', 0, 42, C.cream, C.ink, 1), 480, 360) +
     (t > 51.5 ? pop(t, 51.6, bubble(0, 0, '"Mana bunday, ana bunday…"', 0, 38, C.gold, C.ink, -1), 520, 520) : '') +
     (t > 53.8 ? pop(t, 53.9, label('HAMMASI RIVOYAT QILINGAN', 0, 0, 40, C.teal, C.cream), 480, 760) : '') +
     (t > 57.9 ? pop(t, 58.0, label('ŞAFFOF · OÇIQ', 0, 0, 56, C.gold, C.ink), 480, 920) : '');
   return darkBg('#2f4a52', '#173037') + chest(480, 760, 1.4, t, t > 62.8) +
     pop(t, 60.4, label('BOŞQA BUYUK INSONLARDA', 0, 0, 38, C.cream, C.ink), 480, 200) +
     pop(t, 61.0, label('"QORA SANDIQ" BOR', 0, 0, 52, C.red, C.cream), 480, 320) +
     (t > 63.9 ? pop(t, 64.0, label('YAŞIRIN GAPLAR, HOLATLAR', 0, 0, 34, C.cream, C.ink), 480, 1000) : '');
 } },
];
