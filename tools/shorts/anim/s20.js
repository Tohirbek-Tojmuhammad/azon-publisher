// Short 20 — Ayollarni kamsitmang (86.2s)
const SPEAKER = [[23.5, 28.0], [44.2, 50.0], [71.0, 76.0]];
const night = () => darkBg('#2f4a52', '#173037');
const hijabi = (x, y, s, t, o = {}) => person(x, y, Object.assign({ s, face: 1, t, woman: true, coat: '#6b5a7a', scarf: '#E9E4D6' }, o));
const badge = (x, y, s, title, sub, t, a) => pop(t, a, `<circle r="92" fill="${C.gold}"/><circle r="74" fill="none" stroke="${C.cream}" stroke-width="6"/>${crescent(0, -6, .5, C.cream)}` + label(title, 0, 150, 34, C.cream, C.teal) + label(sub, 0, 225, 30, C.gold, C.ink), x, y, s);
const kid = (x, y, t, i) => person(x, y, { s: .36, face: 1, t, coat: [C.blue, C.red, C.goldD][i % 3], cap: i % 2 == 0 });
const SCENES = [
 { a: 0, b: 23.5, d: (t, l) => night() + pop(t, 0.1, label('AYOLLARNI PASTGA URMANG', 0, 0, 40, C.red, C.cream), 480, 160) +
   (t < 10.7 ? pop(t, 3.6, book(0, 0, 1.5, C.teal, true) + label('NISO SURASI', 0, 150, 40, C.gold, C.ink) + label('"AYOLLAR"', 0, 225, 32, C.cream, C.teal), 480, 620) +
       (t > 7 ? pop(t, 7.2, label('"ERKAKLAR" SURASI YÖQ', 0, 0, 38, C.cream, C.ink), 480, 1100) : '')
     : badge(250, 560, 1, 'BIRINÇI MUSULMON', 'XADIÇA ONAMIZ', t, 10.8) + badge(710, 560, 1, 'BIRINÇI ŞAHID', 'SUMAYYA', t, 13.9) +
       (t > 17.2 ? pop(t, 17.3, label('MANA SIZLARNING OBRÖYINGIZ!', 0, 0, 36, C.gold, C.ink), 480, 1040) + sparkles(t, [[150, 420], [810, 420], [480, 360]]) : '') +
       (t > 20.4 ? pop(t, 20.5, label('KAMSITIŞ — XATO', 0, 0, 40, C.red, C.cream), 480, 1160) : '')) },
 { a: 28.0, b: 44.2, d: (t, l) => (t < 30.2 ? sky('#F4E6CA', '#E2C79A') + ground(1100) + hijabi(480, 1240, 1, t, { arm: 'hold' }) + `<g transform="translate(480,840)"><ellipse rx="70" ry="50" fill="${C.cream}"/><circle cx="-30" cy="-20" r="28" fill="${C.skin}"/></g>` +
       pop(t, 28.1, label('BIZNI AYOL DUNYOGA KELTIRGAN', 0, 0, 34, C.cream, C.teal), 480, 170)
     : night() + card(480, 420, 820, ['Baʼzilar aytadi:', '"Ayollar aqli va', 'dini noqis deyilgan-ku"'], 40, t, 30.3) +
       (t > 38.2 ? pop(t, 38.3, label('PASTGA URIŞ NIYATIDA EMAS', 0, 0, 36, C.red, C.cream), 480, 760) + pop(t, 40.0, label('XILQATINI BAYON QILGANLAR', 0, 0, 36, C.gold, C.ink), 480, 870) : '')) },
 { a: 50.0, b: 71.0, d: (t, l) => (t < 57 ? sky('#F4E6CA', '#E2C79A') + ground(1100) + hijabi(380, 1240, .95, t, { arm: 'open' }) + kid(600, 1250, t, 0) + kid(700, 1250, t, 1) + kid(800, 1250, t, 2) + heart(380, 640, .6 + .05 * Math.sin(t * 4)) +
       pop(t, 50.1, label('SABR VA TARBIYA', 0, 0, 44, C.gold, C.ink), 480, 170) + (t > 53.7 ? pop(t, 53.8, label('ÖZIGA MUNOSIB SIFAT', 0, 0, 40, C.cream, C.teal), 480, 280) : '')
     : t < 65.5 ? night() + calendar(480, 700, 'UZR', 'PAYTI', 1) + pop(t, 57.2, label('NAMOZ VA RÖZADAN OZOD', 0, 0, 38, C.cream, C.teal), 480, 220) + (t > 62.6 ? pop(t, 62.7, label('ALLOH YOZGAN', 0, 0, 44, C.gold, C.ink), 480, 1060) : '')
       : night() + pop(t, 65.6, label('"AQLI NOQIS" NIMA?', 0, 0, 44, C.gold, C.ink), 480, 200) +
         pop(t, 66.8, hijabi(-70, 0, .5, t) + hijabi(70, 0, .5, t) + label('2 AYOL', 0, 70, 32), 250, 1000) + pop(t, 67.6, txt('=', 0, 0, 120, C.cream), 480, 860) +
         pop(t, 68.2, person(0, 0, { s: .5, face: -1, t, coat: C.teal }) + label('1 ERKAK', 0, 70, 32), 720, 1000) + pop(t, 69.0, label('GUVOHLIKDA', 0, 0, 40, C.cream, C.teal), 480, 320)) },
 { a: 76.0, b: 86.3, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1100) + lightBeam(480, .25) +
   [0, 1, 2].map(i => hijabi(260 + i * 220, 1240, .7, t, { coat: ['#6b5a7a', C.tealD, C.redD][i], scarf: ['#E9E4D6', '#f3f3f3', '#d8cfbb'][i] })).join('') +
   pop(t, 76.1, label('KAMSITSAK — ONAMIZ HAM KIRADI', 0, 0, 32, C.red, C.cream), 480, 170) +
   (t > 79.4 ? pop(t, 79.5, label('MÖMINLARNING ONALARI HAM', 0, 0, 36, C.gold, C.ink), 480, 280) : '') +
   (t > 83 ? pop(t, 83.1, label('EHTIYOT BÖLAYLIK', 0, 0, 48, C.teal, C.cream), 480, 400) : '') },
];
