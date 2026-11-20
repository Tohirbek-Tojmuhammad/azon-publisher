// Short 13 — Amallarini yashirganlar (90.9s)
const SPEAKER = [[13.92, 15.9], [34.1, 39.0], [71.6, 78.0], [83.0, 87.0]];
const night = () => darkBg('#2f4a52', '#173037');
const house = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-300" width="400" height="300" fill="#E9DCC0"/><path d="M-230,-300 L0,-440 L230,-300Z" fill="${C.redD}"/><rect x="-50" y="-170" width="100" height="170" fill="#6b4a2a"/><rect x="90" y="-230" width="80" height="80" fill="#9fd3e6"/></g>`;
const lying = (x, y, s, o) => `<g transform="translate(${x},${y}) rotate(-90)">${person(0, 0, Object.assign({ s, face: 1 }, o))}</g>`;
const kaaba = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160,0 L-160,-300 L0,-340 L160,-300 L160,0 L0,30Z" fill="#141414"/><path d="M-160,-230 L0,-268 L160,-230 L160,-205 L0,-243 L-160,-205Z" fill="${C.gold}"/><path d="M0,-340 L0,30" stroke="#222" stroke-width="3"/></g>`;
const SCENES = [
 // 20 years of hidden fasting
 { a: 0, b: 13.92, d: (t, l) => { const ev = t > 9.0; return sky(ev ? '#E8B37A' : '#F2DEB4', ev ? '#8a5a4a' : '#D7B37A') + (ev ? sun(780, 300, 60, '#F6C26B') : sun(160, 220, 60)) + ground(1080) + house(220, 1080, .8) +
   (t < 9 ? person(320, 1230, { s: .7, face: 1, t, woman: true, coat: '#6b5a7a', scarf: '#E9E4D6' }) : '') +
   (t < 5.5 ? person(lerp(380, 600, ease(prog(t, 1.5, 3))), 1240, { s: .85, face: 1, t, walk: t * 9, coat: C.teal, arm: 'hold' }) + bread(lerp(380, 600, ease(prog(t, 1.5, 3))) + 20, 900, .45)
     : t < 9 ? person(560, 1240, { s: .85, face: 1, t, coat: C.teal, arm: 'point' }) + person(800, 1250, { s: .75, face: -1, t, coat: '#7a6a55', cap: false, arm: 'hold' }) + bread(lerp(620, 760, ease(prog(t, 6.0, 1))), 900, .45)
       : person(lerp(800, 420, ease(prog(t, 9, 2))), 1240, { s: .85, face: -1, t, walk: t < 11 ? t * 9 : undefined, coat: C.teal }) + (t > 11 ? plovDish(560, 1000, .5) + crescent(820, 200, .6) : '')) +
   pop(t, 0.3, label('20 YIL RÖZA TUTDI', 0, 0, 48, C.gold, C.ink), 480, 160) + pop(t, 2.6, label('AYOLI BILMADI', 0, 0, 40, C.red, C.cream), 480, 270) +
   (t > 5.5 && t < 9 ? pop(t, 6.0, label('OVQATINI SADAQA QILARDI', 0, 0, 36, C.cream, C.teal), 480, 380) : '') +
   (t > 9 ? pop(t, 9.8, label('KEÇQURUN — IFTOR', 0, 0, 40, C.cream, C.teal), 480, 380) : ''); } },
 // hidden tahajjud
 { a: 15.9, b: 33.92, d: (t, l) => { const morning = t > 30.3; return (morning ? sky('#F4E6CA', '#E2C79A') : night() + `<rect x="680" y="200" width="200" height="220" fill="#9fb8c8" opacity=".5"/><circle cx="780" cy="300" r="50" fill="#E8E2C8"/>`) +
   `<rect x="80" y="1040" width="520" height="90" rx="20" fill="#7a5a4a"/><rect x="80" y="1010" width="520" height="40" rx="14" fill="#cbb8a0"/>` +
   lying(500, 1000, .55, { t, woman: true, coat: '#6b5a7a', scarf: '#E9E4D6' }) +
   (t < 24.0 || (t > 27.5 && t < 31) || morning ? lying(500, 940, .55, { t, coat: C.teal, cap: false }) : person(760, 1220, { s: .85, face: -1, t, coat: C.teal, cap: true, arm: 'pray' }) + lightBeam(760, .15)) +
   (morning ? '' : pop(t, 16.0, label('TAHAJJUD', 0, 0, 52, C.gold, C.ink), 480, 160) + pop(t, 17.6, label('AYOLI BILMAS EDI', 0, 0, 40, C.cream, C.teal), 480, 270)) +
   (t > 21.2 && t < 27.5 ? pop(t, 21.3, label('UXLAŞINI KUTARDI', 0, 0, 38, C.cream, C.ink), 480, 380) : '') +
   (t > 27.5 && !morning ? pop(t, 27.6, label('SEKIN YANA YOTIB OLARDI', 0, 0, 36, C.red, C.cream), 480, 380) : '') +
   (morning ? pop(t, 30.4, bubble(0, 0, '"Mm… uyqudaman…"', 0, 40, C.cream, C.ink, -1), 520, 600) + pop(t, 31.0, label('UYQUSIRAGAN OVOZ', 0, 0, 40, C.gold, C.ink), 480, 300) : ''); } },
 // the friend whose dua is accepted
 { a: 39.0, b: 52.9, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1100) + person(300, 1240, { s: .95, face: 1, t, coat: C.redD, cap: true, arm: t < 42.9 ? 'point' : 'open' }) + person(660, 1240, { s: .95, face: -1, t, coat: C.teal, cap: false, turban: '#f3f3f3', arm: t < 42.9 ? 'pray' : 'down' }) +
   (t < 42.9 ? pop(t, 39.1, label('DUOSI DOIM QABUL', 0, 0, 44, C.gold, C.ink), 480, 170) + pop(t, 40.4, bubble(0, 0, '"Bizga duo qil!"', 0, 40, C.cream, C.ink, 1), 320, 330) + lightBeam(660, .25)
     : t < 45.5 ? pop(t, 43.0, bubble(0, 0, '"Bunga qanday erişding?"', 0, 38, C.cream, C.ink, 1), 380, 300)
       : pop(t, 45.6, bubble(0, 0, '"Bir şart bilan aytaman…"', 0, 38, C.cream, C.teal, -1), 600, 300) + pop(t, 47.6, label('TIRIKLIGIMDA HEÇ KIMGA AYTMA', 0, 0, 32, C.red, C.cream), 480, 450) +
         pop(t, 49.0, `<g><rect x="-50" y="-10" width="100" height="80" rx="12" fill="${C.goldD}"/><path d="M-30,-10 L-30,-40 A30,30 0 0 1 30,-40 L30,-10" stroke="${C.goldD}" stroke-width="14" fill="none"/></g>`, 480, 620)) },
 // Masjid al-Haram
 { a: 52.9, b: 71.6, d: (t, l) => sky('#E9E2D0', '#CFC3A6') + `<rect y="900" width="960" height="380" fill="#F3EFE6"/>` + kaaba(480, 900, .9) +
   [0, 1, 2, 3, 4].map(i => person(90 + i * 190, 1000 - (i % 2) * 20, { s: .3, face: 1, t, coat: '#f3f3f3', cap: false })).join('') +
   lying(720, 1180, .55, { t, woman: true, coat: '#4a4a5a', scarf: '#2a2a3a' }) +
   (t > 61.0 ? `<rect x="400" y="1135" width="340" height="70" rx="30" fill="#E9E4D6" opacity="${ease(prog(t, 61.2, .8))}"/>` : '') +
   person(t > 61 ? 300 : lerp(-60, 300, ease(prog(t, 55.6, 2.5))), 1250, { s: .8, face: 1, t, coat: '#E9E4D6', cap: false, walk: t < 58 ? t * 9 : undefined, arm: t > 60.5 && t < 63 ? 'point' : t > 67.5 ? 'pray' : 'down' }) +
   pop(t, 53.0, label('MASJIDUL HAROM', 0, 0, 48, C.gold, C.ink), 480, 160) +
   (t > 55.6 && t < 63.8 ? pop(t, 55.7, label('UXLAB QOLGAN AYOLNI KÖRDI', 0, 0, 34, C.cream, C.teal), 480, 270) : '') +
   (t > 63.8 ? pop(t, 63.9, label('FAQAT ALLOH ROZILIGI UÇUN', 0, 0, 36, C.teal, C.cream), 480, 270) : '') +
   (t > 67.9 ? pop(t, 68.0, bubble(0, 0, '"Allohim, öşa amalim haqqi…"', 0, 34, C.cream, C.ink, -1), 520, 400) : '') },
 { a: 78.0, b: 83.0, d: (t, l) => sky('#F2DEB4', '#D7B37A') + ground(1100) +
   [0, 1, 2, 3, 4].map(i => person(110 + i * 185, 1240, { s: .6, face: i < 2 ? 1 : -1, t, coat: i == 2 ? '#8a7a66' : [C.teal, C.redD, C.goldD, C.tealD, C.blue][i], cap: i != 2, turban: i == 2 ? '#d8cfbb' : false })).join('') +
   lightBeam(480, .35 + .1 * Math.sin(t * 3)) + sparkles(t, [[400, 620], [560, 600], [480, 520]]) +
   pop(t, 78.1, label('ORAMIZDA HAM BOR', 0, 0, 44, C.cream, C.teal), 480, 170) + pop(t, 79.4, label('DUOSI QABUL XOLIS BANDALAR', 0, 0, 34, C.gold, C.ink), 480, 280) },
 { a: 87.0, b: 93.4, d: (t, l) => sky('#F2DEB4', '#D7B37A') + registan(480, 1060, .6) + ground(1060) +
   `<path d="M60,1060 Q480,${lerp(1060, 380, ease(prog(t, 87.1, 1.2)))} 900,1060" stroke="${C.gold}" stroke-width="12" fill="#FFF3D0" fill-opacity=".25"/>` +
   [0, 1, 2].map(i => pop(t, 88.0 + i * .3, bolt0(0, 0), 200 + i * 280, 250)).join('') +
   pop(t, 87.2, label('OFATLAR ŞULAR SABABLI QAYTARILAR', 0, 0, 30, C.teal, C.cream), 480, 1180) },
];
function bolt0(x, y) { return `<path transform="translate(${x},${y}) scale(.6)" d="M0,0 L-40,110 L-5,110 L-30,220 L50,80 L12,80 L35,0Z" fill="#5d6a74"/>`; }
