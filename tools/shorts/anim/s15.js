// Short 15 — Avvalgi qavmlarni halok qilgan narsa (123.9s)
const SPEAKER = [[0, 2.56], [52.56, 57.56], [85.06, 91.06], [110.56, 115.56], [119.06, 122.5]];
const night = () => darkBg('#2f4a52', '#173037');
const ruin = (x, y, s = 1, col = '#8a7a66') => `<g transform="translate(${x},${y}) scale(${s})" fill="${col}"><rect x="-90" y="-160" width="34" height="160"/><rect x="-20" y="-110" width="34" height="110"/><rect x="50" y="-190" width="34" height="190"/><rect x="-110" y="-10" width="220" height="14"/><path d="M-100,-160 L-40,-175 L-46,-160Z"/></g>`;
const qcard = (x, y, name, icon, t, a) => pop(t, a, `<rect x="-190" y="-170" width="380" height="300" rx="20" fill="${C.cream}"/>${icon}${label(name, 0, 100, 34, C.teal, C.cream)}`, x, y);
const iconWind = t => [0, 1, 2].map(i => `<path d="M-120,${-90 + i * 40} q60,-30 120,0 t120,0" stroke="${C.blue}" stroke-width="10" fill="none" transform="translate(${Math.sin(t * 3 + i) * 15},0)"/>`).join('');
const iconRock = `<path d="M-130,40 L-100,-80 L-30,-110 L40,-90 L120,-40 L130,40Z" fill="#a08a6a"/><path d="M-10,-100 L5,-40 L-15,0 L10,40" stroke="${C.ink}" stroke-width="6" fill="none"/>`;
const iconCity = `<g transform="rotate(180,0,-30)">${[-90, -30, 30, 90].map((x, i) => `<rect x="${x - 22}" y="${-80 - i % 2 * 30}" width="44" height="${110 + i % 2 * 30}" fill="#8a6b4a"/>`).join('')}</g>`;
const iconFlood = t => `<path d="M-150,${-20 + Math.sin(t * 3) * 8} Q-75,-60 0,-20 T150,-20 L150,40 L-150,40Z" fill="${C.blue}"/><path d="M-60,-50 L60,-50 L40,-20 L-40,-20Z" fill="#6b4a2a"/>`;
const signBoard = (x, y, s, text, col) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-8" y="0" width="16" height="200" fill="#5b3a22"/><rect x="-130" y="-90" width="260" height="100" rx="14" fill="${col}"/>${txt(text, 0, -25, 50, C.cream)}</g>`;
const SCENES = [
 // destroyed nations
 { a: 4.0, b: 20.7, d: (t, l) => night() + pop(t, 4.1, label('HALOK BÖLGAN QAVMLAR', 0, 0, 44, C.gold, C.ink), 480, 170) +
   qcard(260, 480, 'OD QAVMI', iconWind(t), t, 8.6) + qcard(700, 480, 'SAMUD QAVMI', iconRock, t, 9.8) + qcard(260, 860, 'LUT QAVMI', iconCity, t, 11.0) + qcard(700, 860, 'NUH QAVMI', iconFlood(t), t, 12.0) +
   (t > 15.2 ? pop(t, 15.3, label('… VA YANA KÖPLARI', 0, 0, 40, C.cream, C.teal), 480, 1160) : '') },
 { a: 20.7, b: 30.5, d: (t, l) => sky('#D9C6A0', '#A8916A') + `<rect y="1000" width="960" height="280" fill="#7a6a52"/>` +
   Array.from({ length: 14 }, (_, i) => pop(t, 20.8 + i * .15, ruin(0, 0, .45 + (i % 3) * .1), 70 + (i % 7) * 137, 1010 + Math.floor(i / 7) * 150)).join('') +
   pop(t, 20.8, label('YUZLARÇA QAVM', 0, 0, 52, C.cream, C.ink), 480, 200) + (t > 24.3 ? pop(t, 24.4, label('ENG ASOSIY SABAB?', 0, 0, 44, C.gold, C.ink), 480, 330) + pop(t, 25, qmark(0, 0, 1.6, C.gold), 480, 640) : '') },
 // questions to defeat the messenger (messenger shown only as light)
 { a: 30.5, b: 54.0, d: (t, l) => night() + `<circle cx="760" cy="620" r="${150 + 10 * Math.sin(t * 2)}" fill="#FFF3D0" opacity=".25"/><circle cx="760" cy="620" r="80" fill="#FFF6D8" opacity=".7"/>` +
   [0, 1, 2, 3].map(i => person(110 + i * 110, 1240, { s: .55, face: 1, t, coat: ['#5E5A55', '#6b6157', '#4A5560', '#5b4a3a'][i], cap: false, turban: '#8a7a5c', arm: t > 40.9 ? 'point' : 'down' })).join('') +
   (t > 40.9 ? Array.from({ length: 8 }, (_, i) => { const k = ((t - 41 + i * .45) % 3.6) / 3.6; return `<g transform="translate(${lerp(300, 720, k)},${lerp(800, 640, k) - Math.sin(k * 3.14) * 160})" opacity="${1 - k * .6}">${txt('?', 0, 0, 80, C.red)}</g>`; }).join('') : '') +
   pop(t, 30.6, txt('"Kasratu masoilihim vaxtilofuhum alo anbiyoihim"', 480, 180, 28, C.cream, 700, 'middle', 'Inter'), 0, 0) +
   (t > 35.6 ? pop(t, 35.7, label('PAYĞAMBARLARIGA XILOF', 0, 0, 40, C.red, C.cream), 480, 290) : '') +
   (t > 40.9 ? pop(t, 41.0, label('YÖQ YERDAGI SAVOLLAR', 0, 0, 40, C.gold, C.ink), 480, 400) : '') +
   (t > 49.2 ? pop(t, 49.3, label('OJIZ QOLDIRIŞ UÇUN', 0, 0, 38, C.cream, C.teal), 480, 1180 - 600) : '') },
 // the trap question
 { a: 59.0, b: 86.5, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1100) + person(300, 1240, { s: .9, face: 1, t, coat: C.teal, turban: true, beard: '#3a2a20', robe: true }) +
   person(680, 1240, { s: .9, face: -1, t, coat: '#5E5A55', cap: false, arm: 'point' }) +
   (t < 68.5 ? pop(t, 59.8, bubble(0, 0, '"Bu nima?"', 0, 40, C.cream, C.ink, 1), 680, 300) + pop(t, 61.8, bubble(0, 0, '"Javobi nima?"', 0, 40, C.cream, C.ink, 1), 640, 440) + pop(t, 64.6, bubble(0, 0, '"Hukmi qanaqa?"', 0, 40, C.cream, C.ink, 1), 600, 580)
     : t < 76 ? stamp(480, 420, 'IMTIHON', t, 68.6, -8) + pop(t, 70.0, label('ÖRGANIŞ UÇUN EMAS', 0, 0, 38, C.red, C.cream), 480, 600)
       : `<g transform="translate(300,1250)"><path d="M-140,0 A140,60 0 0 1 140,0" fill="none" stroke="#555" stroke-width="10"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${-120 + i * 30},-10 l10,-40 l10,40" fill="#777"/>`).join('')}</g>` +
         pop(t, 76.2, label('TUZOQ', 0, 0, 60, C.red, C.cream), 480, 300) + pop(t, 79.2, label('XATOINGIZNI UŞLAMOQÇI', 0, 0, 36, C.cream, C.ink), 480, 420)) },
 // causes of destruction
 { a: 92.5, b: 112.0, d: (t, l) => (t < 100.8 ? sky('#D9C6A0', '#A8916A') + registan(480, 1060, .5) + `<rect y="1060" width="960" height="220" fill="#7a6a52"/>` +
       Array.from({ length: 18 }, (_, i) => { const k = ease(prog(t, 93 + i * .3, .8)); return `<g transform="translate(${80 + (i * 167) % 820},${lerp(-100, 900 + (i % 3) * 60, k)})">${txt('?', 0, 0, 110, C.red)}</g>`; }).join('') +
       pop(t, 92.6, label('SAVOLLARNING KÖPLIGI', 0, 0, 44, C.cream, C.ink), 480, 170)
     : sky('#F4E6CA', '#E2C79A') + ground(1100) + signBoard(260, 760, 1, 'QIL ✓', C.teal) + signBoard(700, 760, 1, 'QILMA ✗', C.red) +
       [0, 1, 2].map(i => person(330 + i * 150, 1240, { s: .55, face: -1, t, coat: ['#5E5A55', '#6b6157', '#4A5560'][i], cap: false, walk: t * 8 + i })).join('') +
       pop(t, 100.9, label('ITOAT QILMADILAR', 0, 0, 48, C.red, C.cream), 480, 200)) },
 { a: 117.0, b: 120.5, d: (t, l) => night() + lightBeam(480, .35) + book(480, 760, 1.6, C.teal, true) + sparkles(t, [[300, 600], [660, 580], [480, 460]]) +
   pop(t, 117.1, label('PAYĞAMBAR SÖZI', 0, 0, 44, C.cream, C.teal), 480, 200) + pop(t, 118.0, label('MAʼSUM VAHIY', 0, 0, 52, C.gold, C.ink), 480, 320) },
];

// clip start shifted: move scenes by 1.44s
SCENES.forEach(s => { const d = s.d; s.a -= 1.44; s.b -= 1.44; s.d = (t, l) => d(t + 1.44, l); });
