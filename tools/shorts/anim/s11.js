// Short 11 — Bahlul masjidi (71.7s)
const SPEAKER = [[0, 2.14], [33.24, 37.8]];
const night = () => darkBg('#2f4a52', '#173037');
const bahlul = (x, y, s, t, o = {}) => person(x, y, Object.assign({ s, face: 1, t, coat: '#8a6b4a', shirt: '#c9a46a', cap: false, turban: '#d8cfbb', beard: '#5a4a3a' }, o));
const plaque = (x, y, txtS, col = C.cream) => `<g transform="translate(${x},${y})"><rect x="-210" y="-48" width="420" height="96" rx="10" fill="#5b3a22"/><rect x="-196" y="-36" width="392" height="72" rx="6" fill="${col}"/>${txt(txtS, 0, 14, 38, C.ink)}</g>`;
const bigMosque = (dark) => `<rect y="1050" width="960" height="230" fill="${dark ? '#1d2a2f' : C.ground}"/><g fill="${dark ? '#55605c' : '#E9DCC0'}"><rect x="160" y="640" width="640" height="410"/><path d="M290,640 Q290,400 480,380 Q670,400 670,640Z"/><rect x="100" y="420" width="50" height="630"/><rect x="810" y="420" width="50" height="630"/><path d="M95,420 L125,330 L155,420Z M805,420 L835,330 L865,420Z"/></g><path d="M400,1050 L400,860 Q480,780 560,860 L560,1050Z" fill="${dark ? '#0e1517' : C.tealD}"/>`;
const photo = (x, y, s, inner) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-160" width="260" height="320" fill="#6b4a2a"/><rect x="-112" y="-142" width="224" height="284" fill="#EADBB8"/><g transform="translate(0,130)">${inner}</g></g>`;
const SCENES = [
 { a: 0, b: 0.6, d: (t, l) => sky('#F2DEB4', '#D7B37A') + bigMosque(false) },
 // who was Bahlul
 { a: 3.0, b: 10.2, d: (t, l) => sky('#F2DEB4', '#D7B37A') + ground(1080) + bahlul(480, 1230, 1.1, t, { arm: t > 7.6 ? 'point' : 'down' }) + `<rect x="${590}" y="760" width="14" height="480" fill="#5b3a22"/>` +
   pop(t, 3.1, label('BAHLUL', 0, 0, 64, C.gold, C.ink), 480, 170) + pop(t, 5.0, label('TARIXDA ÖTGAN ODAM', 0, 0, 36, C.cream, C.teal), 480, 280) +
   (t > 7.6 ? pop(t, 7.7, label('HAQIQATNI GAPIRARDI', 0, 0, 40, C.teal, C.cream), 480, 390) : '') },
 // the plaque swap
 { a: 10.2, b: 18.6, d: (t, l) => { const n = t > 12.6; return (n ? night() + `<circle cx="780" cy="200" r="60" fill="#E8E2C8"/>` : sky('#F2DEB4', '#D7B37A')) + bigMosque(n) +
   (t < 15.4 ? plaque(480, 720, 'FALONÇI MASJIDI') : t < 16.2 ? plaque(480, 720, '', '#d8cfbb') : plaque(480, 720, 'BAHLUL MASJIDI', C.gold)) +
   (n ? bahlul(lerp(120, 300, ease(prog(t, 12.8, 1.5))), 1230, .8, t, { walk: t < 14.3 ? t * 9 : undefined, arm: t > 14.3 ? 'up' : 'down' }) : person(300, 1230, { s: .8, face: 1, t, coat: C.gold, cap: true, arm: 'point' })) +
   pop(t, 10.4, label('MASJID QURIB, ISMINI YOZDI', 0, 0, 36, C.cream, C.teal), 480, 160) +
   (n ? pop(t, 12.7, label('KEÇASI…', 0, 0, 40, C.cream, C.ink), 480, 270) : '') +
   (t > 16.2 ? pop(t, 16.3, label('ÖZ ISMINI YOZIB QÖYDI', 0, 0, 38, C.gold, C.ink), 480, 380) : ''); } },
 // morning, anger
 { a: 18.6, b: 27.0, d: (t, l) => sky('#F2DEB4', '#D7B37A') + bigMosque(false) + plaque(480, 720, 'BAHLUL MASJIDI', C.gold) +
   [0, 1, 2].map(i => person(140 + i * 150, 1240, { s: .62, face: 1, t, coat: [C.gold, C.redD, C.tealD][i], cap: i == 0, arm: 'point' })).join('') +
   (t > 24 ? bahlul(800, 1240, .62, t, { face: -1 }) : '') +
   pop(t, 19.0, bubble(0, 0, '"Kim yozdi?!"', 0, 44, C.cream, C.red, -1), 300, 330) + pop(t, 21.0, label('BAHLUL!', 0, 0, 56, C.red, C.cream), 480, 180) +
   (t > 24 ? pop(t, 24.1, label('JAZOLAMOQÇI BÖLIŞDI', 0, 0, 36, C.cream, C.ink), 480, 470) + pop(t, 25.2, bubble(0, 0, '"Nega yozding?"', 0, 40, C.cream, C.ink, 1), 420, 580) : '') },
 // Bahlul's answer
 { a: 27.0, b: 34.1, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1080) + lightBeam(560, .3) + bahlul(560, 1240, 1.05, t, { face: -1, arm: 'open' }) +
   person(220, 1240, { s: .9, face: 1, t, coat: C.gold, cap: true }) +
   pop(t, 27.1, bubble(0, 0, '"Sen isming nega yozding?"', 0, 36, C.cream, C.ink, 1), 520, 200) +
   (t > 29.5 ? pop(t, 29.6, bubble(0, 0, '"Alloh uçun qilgan bölsang…"', 0, 36, C.gold, C.ink, 1), 520, 340) : '') +
   (t > 31.4 ? pop(t, 31.5, bubble(0, 0, '"…kimning ismi — nima farqi bor?"', 0, 34, C.teal, C.cream, 1), 480, 480) : '') },
 // showing off acquaintances
 { a: 43.2, b: 53.6, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1100) + `<rect x="180" y="960" width="600" height="40" fill="${C.redD}"/>` +
   person(480, 1100, { s: .7, face: 1, t, coat: C.gold, cap: true, arm: 'open' }) +
   [0, 1, 2, 3, 4].map(i => pop(t, 43.4 + i * .3, person(0, 0, { s: .42, face: i < 2 ? 1 : -1, t, coat: [C.teal, C.redD, C.tealD, '#5E5A55', C.blue][i] }), 110 + i * (740 / 4), 1270)).join('') +
   pop(t, 43.3, label('MENI BUTUN ŞAHAR TANIYDI', 0, 0, 36, C.cream, C.teal), 480, 160) +
   (t > 46.3 ? pop(t, 46.4, label('OLIMLAR UYIMGA KELADI', 0, 0, 36, C.gold, C.ink), 480, 270) : '') +
   (t > 50.3 ? pop(t, 50.8, label('RIYO ARALAŞIŞI MUMKIN', 0, 0, 40, C.red, C.cream), 480, 400) : '') },
 // photos with scholars
 { a: 53.6, b: 60.7, d: (t, l) => `<rect width="960" height="1280" fill="#d9c9a6"/><rect y="1080" width="960" height="200" fill="#8a6b4a"/>` +
   [[260, 420], [700, 420], [480, 820]].map(([x, y], i) => pop(t, 53.8 + i * .9, photo(0, 0, .95, person(-50, 0, { s: .36, face: 1, t, coat: C.gold, cap: true }) + person(50, 0, { s: .36, face: -1, t, coat: '#E9E4D6', robe: true, turban: true, beard: true })), x, y)).join('') +
   (Math.sin(t * 4) > .9 ? `<rect width="960" height="1280" fill="#fff" opacity=".35"/>` : '') +
   pop(t, 57.2, qmark(0, 0, 1.1, C.red), 820, 900) + pop(t, 57.4, label('NIMA MAQSADDA?', 0, 0, 44, C.red, C.cream), 480, 1180) },
 // don't judge intentions
 { a: 60.7, b: 67.9, d: (t, l) => `<rect width="960" height="720" fill="#E2D3B5"/><path d="M330,720 L330,420 Q480,260 630,420 L630,720Z" fill="#E9DCC0"/><rect y="720" width="960" height="560" fill="#7a4b3a"/>` +
   person(560, 1180, { s: .8, face: 1, t, coat: C.teal, cap: true, arm: 'pray' }) + `<path transform="translate(548,${700 + ((t * 90) % 90)})" d="M0,-16 Q11,0 0,10 Q-11,0 0,-16Z" fill="#9fd3e6"/>` +
   person(200, 1220, { s: .8, face: 1, t, coat: '#5E5A55', cap: false, arm: 'point' }) +
   pop(t, 60.8, label('TOBEINLARDAN BIRI', 0, 0, 40, C.cream, C.teal), 480, 150) +
   (t > 64.5 ? pop(t, 64.6, bubble(0, 0, '"Riyo qilyapti"', 0, 40, C.cream, C.ink, -1), 260, 380) : '') +
   (t > 66.4 ? pop(t, 66.5, label('BIR YIL YIĞLAŞDAN MAHRUM BÖLDI', 0, 0, 32, C.red, C.cream), 480, 260) : '') },
];

// clip start shifted: move scenes by 0.856s
SCENES.forEach(s => { const d = s.d; s.a -= 0.856; s.b -= 0.856; s.d = (t, l) => d(t + 0.856, l); });
