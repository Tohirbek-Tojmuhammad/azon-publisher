// Short 24 — Qalbingizni tirnaydigan narsani tark qiling (40 Hadis · 11-dars, src 297.99–399.25, 81.0s)
const SPEAKER = [[0, 4.2], [39.2, 43.6], [61.0, 66.8], [77.5, 81.05]];
const qcard = (x, y, lines, t, a, size = 46) => card(x, y, 820, lines, size, t, a);
const door = (x, y, col, lab, open = 0) => `<g transform="translate(${x},${y})"><rect x="-120" y="-330" width="240" height="330" rx="120" ry="120" fill="#2a3a40"/>
  <rect x="-105" y="-315" width="210" height="315" rx="105" fill="${col}" transform="scale(${1 - open * .6},1)"/>${label(lab, 0, 70, 36, C.cream, col)}</g>`;
const heartScr = (x, y, s, t) => heart(x, y, s) + `<g stroke="${C.cream}" stroke-width="${6 * s}" stroke-linecap="round">${[0, 1, 2].map(i => `<path d="M${x + (-30 + i * 22) * s},${y - 28 * s} l${(10 + 4 * Math.sin(t * 9 + i)) * s},${40 * s}"/>`).join('')}</g>`;
const SCENES = [
 { a: 4.2, b: 11.3, d: (t, l) => darkBg('#2f4a52', '#173037') + book(480, 760, 2.0, C.teal, true) + sparkles(t, [[260, 600], [700, 600], [480, 470]]) +
   pop(t, 4.3, label('BU HADISNI RIVOYAT QILGAN', 0, 0, 36, C.cream, C.ink), 480, 200) +
   pop(t, 4.9, label('IMOM HASAN (R.A.)', 0, 0, 52, C.gold, C.ink), 480, 320) +
   (t > 6.3 ? pop(t, 6.4, label('"RASULULLOHDAN YOD OLDIM"', 0, 0, 34, C.teal, C.cream), 480, 1040) : '') },
 { a: 11.3, b: 29.4, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1100) +
   pop(t, 11.4, label('BOŞQA RIVOYATDA', 0, 0, 40, C.cream, C.ink), 480, 170) +
   (t < 20.8 ? [['"APADADA"', 260, 520, 13.0], ['"DADA"', 700, 470, 14.5]].map(([w, x, y, a]) => pop(t, a, bubble(0, 0, w, 0, 42, C.cream, C.ink, x < 480 ? 1 : -1), x, y)).join('') +
     (t > 17.9 ? pop(t, 18.0, label('HAR XIL LAHJALARDA', 0, 0, 40, C.teal, C.cream), 480, 300) : '') +
     [0, 1, 2, 3].map(i => person(170 + i * 210, 1240, { s: .6, face: i % 2 ? -1 : 1, t, coat: ['#5E5A55', C.teal, '#6b6157', '#4A5560'][i], turban: i === 2 ? '#e8e0cc' : false })).join('')
   : pop(t, 20.9, label('"APADADAM" KIM?', 0, 0, 50, C.cream, C.ink), 480, 360) +
     (t > 23.2 ? pop(t, 23.3, nameCardL('RASULULLOH', 'SOLLALLOHU ALAYHI VASALLAM'), 480, 560) : '') +
     (t > 26.2 ? pop(t, 26.3, label('ONA TOMONDAN BOBOLARI', 0, 0, 38, C.gold, C.ink), 480, 760) : '') + sparkles(t, [[240, 560], [720, 560]])) },
 { a: 29.4, b: 39.2, d: (t, l) => darkBg('#2f4a52', '#173037') + lightBeam(480, .18) +
   pop(t, 29.5, label('YOD OLGAN SÖZLARI', 0, 0, 42, C.cream, C.ink), 480, 200) +
   (t > 33.7 ? pop(t, 33.8, txt('"Daʼ ma yaribuka', 0, 0, 62, C.gold, 900), 480, 560) : '') +
   (t > 35.0 ? pop(t, 35.1, txt('ila ma la yaribuka"', 0, 0, 62, C.gold, 900), 480, 660) : '') +
   (t > 36.4 ? pop(t, 36.5, label('BOR-YÖĞI BIR SATR', 0, 0, 38, C.teal, C.cream), 480, 860) : '') },
 { a: 43.6, b: 61.0, d: (t, l) => {
   const walk = t > 58.4 ? ease(prog(t, 58.4, 2.4)) : 0;
   return sky('#F4E6CA', '#E2C79A') + ground(1100) +
     door(250, 900, C.red, 'ŞUBHALI', t > 45.6 ? ease(prog(t, 45.7, .6)) * 0 : 0) + door(710, 900, C.teal, 'XOTIRJAM') +
     heartScr(250, 470, 2.0, t) +
     (t > 45.6 ? bigX(250, 720, 1.2) + pop(t, 45.7, label('TARK QILING', 0, 0, 40, C.red, C.cream), 250, 300) : '') +
     (t > 46.8 ? arrowPath('M380,640 Q480,560 600,640', t, 46.9, .8, C.teal, 12) + pop(t, 47.0, label('ALMAŞTIRING', 0, 0, 38, C.teal, C.cream), 710, 300) : '') +
     (t > 51.0 ? pop(t, 51.1, check(710, 600, .9), 0, 0) : '') +
     (t > 54.9 ? pop(t, 55.0, label('YESA, IÇSA, AMAL QILSA', 0, 0, 34, C.cream, C.ink), 480, 170) : '') +
     person(lerp(480, 700, walk), 1240, { s: .7, face: 1, t, coat: C.teal, walk: t > 58.4 ? t * 8 : undefined }) +
     (t > 58.3 ? pop(t, 58.4, label('AMALLARGA YUZLANING', 0, 0, 36, C.gold, C.ink), 480, 1170 - 120) : '');
 } },
 { a: 66.8, b: 77.5, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 66.9, label('PAYĞAMBARIMIZ TAVSIYASI', 0, 0, 38, C.gold, C.ink), 480, 200) +
   qcard(480, 520, ['Sizni şubhaga soladigan', 'narsalarni tark qiling'], t, 69.6, 44) +
   (t > 73.0 ? qcard(480, 860, ['Şubhaga solmaydigan', 'narsalarga almaştiring'], t, 73.1, 44) : '') +
   (t > 75.5 ? sparkles(t, [[160, 700], [800, 700]]) : '') },
];
function nameCardL(name, sub) { const w = Math.max(300, name.length * 30 + 60, sub.length * 15 + 50); return `<rect x="${-w / 2}" y="-70" width="${w}" height="140" rx="16" fill="${C.teal}"/>${txt(name, 0, 0, 46, C.cream)}${txt(sub, 0, 46, 24, C.gold, 800, 'middle', 'Inter')}`; }
