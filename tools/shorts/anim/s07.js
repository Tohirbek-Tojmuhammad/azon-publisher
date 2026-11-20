// Short 07 — O'zbekistonda meni titratgan duo (119.8s)
const SPEAKER = [[0, 2.1], [30.9, 35.3], [68.3, 73.4], [86.6, 91.5], [113.0, 115.4]];
const dua = (x, y, s, t, o = {}) => person(x, y, Object.assign({ s, face: 1, t, arm: 'pray', coat: C.teal }, o));
const SCENES = [
 { a: 2.1, b: 8.4, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1060) + lightBeam(480, .25) +
   (l < 2 ? `<rect x="330" y="1020" width="300" height="40" rx="10" fill="${C.redD}"/>` + dua(480, 1180, 1, t, { s: 1 }) + pop(t, 2.2, label('ÖTIRSA HAM DUO', 0, 0, 44, C.gold, C.ink), 480, 220)
     : l < 4 ? dua(480, 1220, 1, t) + pop(t, 4.1, label('TURSA HAM DUO', 0, 0, 44, C.gold, C.ink), 480, 220)
       : person(lerp(200, 700, (l - 4) / 2.3), 1220, { s: 1, face: 1, t, walk: t * 9, coat: C.teal }) + label('KETSA HAM, KELSA HAM DUO', 480, 220, 40, C.gold, C.ink)) },
 { a: 8.4, b: 15.2, d: (t, l) => sky('#F6E9CC', '#E6CDA0') + ground(1080) + lightBeam(480, .35 + .1 * Math.sin(t * 3)) +
   dua(480, 1240, 1.15, t) + pop(t, 9.1, label('ALLOHDAN QÖRQIŞ', 0, 0, 48, C.cream, C.teal), 480, 220) +
   (l > 4.5 ? pop(t, 13.0, label('HAR ODAM QILA OLMAYDI', 0, 0, 38, C.gold, C.ink), 480, 330) : '') },
 { a: 15.2, b: 30.9, d: (t, l) => sky('#E2D3B5', '#BFA57A') + ground(1080) + mosqueSil(780, 1080, .6, '#8A8370') + pop(t, 15.3, label('TURKIYADA', 0, 0, 40, C.ink, C.cream), 480, 180) +
   (l < 8.8 ? person(330, 1240, { s: 1.05, face: 1, t, coat: C.redD }) + pop(t, 15.8, bubble(0, 0, '«Alloh bersin»', 0, 40, C.cream, C.ink, -1), 330, 340) +
       meter(780, 760, lerp(.85, .4, ease(prog(t, 17.2, 2.5))), 'MAʼNAVIYAT', C.gold) + (l > 5.4 ? pop(t, 20.6, label('UNUTYAPMIZ', 0, 0, 40, C.red, C.cream), 330, 470) : '')
     : `<rect x="140" y="900" width="680" height="30" fill="${C.redD}"/><rect x="160" y="930" width="18" height="250" fill="${C.redD}"/><rect x="782" y="930" width="18" height="250" fill="${C.redD}"/>` +
       [0, 1, 2].map(i => person(260 + i * 220, 1240, { s: .75, face: 1, t, coat: [C.redD, C.teal, C.goldD][i], arm: 'hold' })).join('') + plovDish(480, 880, .7) + bread(280, 870, .5) + cup(680, 890, .8) +
       pop(t, 24.0, label('NAMOZDA BOR', 0, 0, 40, C.cream, C.teal), 480, 330) + pop(t, 27.8, bigX(0, 0, .9), 480, 560) + pop(t, 28.2, label('DASTURXONDA DUO YÖQ', 0, 0, 38, C.red, C.cream), 480, 440)) },
 { a: 35.3, b: 51.2, d: (t, l) => (l < 9.8 ? sky('#F4E6CA', '#E2C79A') + ground(1080) + person(330, 1240, { s: 1.1, face: 1, t, coat: C.teal }) +
     meter(760, 900, lerp(.35, .95, ease(prog(t, 35.6, 3))), 'MAʼNAVIYAT', C.teal) + pop(t, 35.4, label('ÖZBEKISTONDA YUKSALDI', 0, 0, 40, C.gold, C.ink), 480, 200) + sparkles(t, [[600, 360], [880, 380], [760, 300]])
   : darkBg('#2f4a52', '#173037') + blob(480, 640, 1.9, '#E2C38E', '') + label('ZIYORATLAR', 480, 240, 48, C.gold, C.ink) +
     [[300, 560], [480, 700], [650, 600], [560, 480], [380, 760]].map(([x, y], i) => pop(t, 45.4 + i * .5, `<circle r="18" fill="${C.red}"/><circle r="7" fill="${C.cream}"/>`, x, y)).join('') +
     arrowPath('M300,560 L560,480 L650,600 L480,700 L380,760', t, 46.0, 4, C.teal, 8)) },
 { a: 51.2, b: 68.3, d: (t, l) => sky('#F2DEB4', '#D7B37A') + mausoleum(480, 900, .9) + ground(900) +
   pop(t, 51.3, label('BUXORO', 0, 0, 40, C.cream, C.teal), 480, 170) + pop(t, 53.4, label('IMOM BUXORIY MAQBARASI', 0, 0, 34, C.gold, C.ink), 480, 260) +
   (l > 5 ? person(320, 1230, { s: .95, face: 1, t, woman: true, coat: '#5a4a6a', scarf: '#F3EEE2', arm: 'pray' }) : '') +
   (l > 5 ? `<g transform="translate(${680 + (l > 9.6 ? Math.sin(t * 40) * 3 : 0)},0)">${person(0, 1230, { s: 1, face: -1, t, coat: C.teal })}</g>` : '') +
   (l > 9.6 ? pop(t, 60.8, label('TITRAB KETDIM', 0, 0, 40, C.red, C.cream), 680, 420) : '') +
   (l > 14.3 ? `<path transform="translate(330,${700 + ((t * 120) % 120)})" d="M0,-20 Q14,0 0,12 Q-14,0 0,-20Z" fill="#9fd3e6"/>` + pop(t, 65.6, label('SAMIMIY DUO', 0, 0, 36, C.gold, C.ink), 480, 520) : '') },
 { a: 73.4, b: 77.8, d: (t, l) => sky('#E2D3B5', '#BFA57A') + ground(1080) + mosqueSil(760, 1080, .6, '#8A8370') + label('TURKIYA', 760, 1160, 34) +
   person(lerp(100, 420, ease(prog(t, 73.4, 2))), 1240, { s: 1, face: 1, t, walk: l < 2 ? t * 9 : undefined, coat: C.teal }) +
   `<g opacity="${.5 + .4 * Math.sin(t * 5)}">${heart(lerp(100, 420, ease(prog(t, 73.4, 2))), 840, .9, C.gold)}</g>` + pop(t, 75.5, label('BOŞQAÇA TUŞUNÇA', 0, 0, 44, C.cream, C.teal), 480, 220) },
 { a: 77.8, b: 86.6, d: (t, l) => sky('#EADBB8', '#CBB283') + `<rect y="900" width="960" height="380" fill="#4b5459"/><rect y="1080" width="960" height="12" fill="#E9DCC0" opacity=".6"/>` +
   car(220, 1020, 1, C.red) + car(740, 1020, 1, C.blue, -1) + car(220, 1240, .9, C.gold) + car(740, 1240, .9, C.teal, -1) +
   pop(t, 77.9, label('PROBKA', 0, 0, 52, C.ink, C.cream), 480, 220) +
   (l > 5 ? person(400, 1060, { s: .7, face: 1, t, coat: C.redD, arm: 'point' }) + person(560, 1060, { s: .7, face: -1, t, coat: C.tealD, arm: 'point' }) + pop(t, 83.2, bubble(0, 0, '!!', 0, 60, C.red, C.cream, 1), 480, 420) : '') },
 { a: 91.5, b: 100.1, d: (t, l) => sky('#EADBB8', '#CBB283') + `<rect y="900" width="960" height="380" fill="#4b5459"/>` +
   car(lerp(220, l > 6.2 ? -400 : 220, ease(prog(t, 97.9, 2))), 1020, 1, C.red) + car(lerp(740, l > 6.2 ? 1360 : 740, ease(prog(t, 97.9, 2))), 1020, 1, C.blue, -1) +
   (l < 6.2 ? person(410, 1180, { s: .85, face: 1, t, coat: C.redD, arm: l > 2.8 ? 'open' : 'down' }) + person(550, 1180, { s: .85, face: -1, t, coat: C.tealD, arm: l > 2.8 ? 'open' : 'down' }) : '') +
   pop(t, 94.3, bubble(0, 0, 'Aka, uzr!', 0, 40, C.cream, C.teal, -1), 300, 360) + pop(t, 96.3, bubble(0, 0, 'Men ham uzr!', 0, 40, C.cream, C.teal, 1), 660, 480) + (l > 3 ? heart(480, 640, .8) : '') },
 { a: 100.1, b: 113.0, d: (t, l) => darkBg('#3a3a33', '#1a1c1a') + mosqueSil(480, 1080, .9, '#4a4a42') +
   pop(t, 100.2, label('TURKIYADA', 0, 0, 40, C.cream, C.ink), 480, 180) +
   person(330, 1240, { s: .95, face: 1, t, coat: '#5E5A55', arm: 'point' }) + person(630, 1240, { s: .95, face: -1, t, coat: '#4A5560', arm: 'point' }) +
   (l > 2.9 ? pop(t, 103.0, `<g>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0,0 L${Math.cos(i) * 90},${Math.sin(i) * 90}" stroke="${C.gold}" stroke-width="10"/>`).join('')}<circle r="30" fill="${C.red}"/></g>`, 480, 640) + pop(t, 105.3, label('JANJAL', 0, 0, 48, C.red, C.cream), 480, 300) : '') +
   (l > 10 ? meter(830, 1000, lerp(.6, .15, ease(prog(t, 110.2, 2))), 'MAʼNAVIYAT', C.red) + pop(t, 110.3, label('KAMAYIB KETDI', 0, 0, 36, C.red, C.cream), 480, 410) : '') },
 { a: 115.4, b: 119.9, d: (t, l) => sky('#F2DEB4', '#D7B37A') + registan(400, 1000, .55) + ground(1000) + meter(820, 1000, lerp(.4, .95, ease(prog(t, 115.5, 2))), 'MAʼNAVIYAT', C.teal) +
   pop(t, 115.5, label('SIZLARDA YUQORI', 0, 0, 48, C.gold, C.ink), 480, 220) + sparkles(t, [[180, 420], [620, 380], [420, 300]]) },
];
