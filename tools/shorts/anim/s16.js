// Short 16 — Toqatingga yarasha qil (125.0s)
const SPEAKER = [[0, 3.5], [32.4, 37.0], [85.0, 89.0], [102.4, 107.0], [119.5, 126.3]];
const night = () => darkBg('#2f4a52', '#173037');
const stop = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-62,-150 L62,-150 L150,-62 L150,62 L62,150 L-62,150 L-150,62 L-150,-62Z" fill="${C.red}" stroke="${C.cream}" stroke-width="12"/>${txt('TÖXTA', 0, 18, 58, C.cream)}</g>`;
const orphan = (x, y, t, o = {}) => person(x, y, Object.assign({ s: .5, face: -1, t, coat: '#8a7a66', cap: false }, o));
const mansion = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-220" y="-320" width="440" height="320" fill="#E9DCC0"/><path d="M-250,-320 L0,-440 L250,-320Z" fill="${C.goldD}"/>${[-150, -50, 50, 150].map(x => `<rect x="${x - 25}" y="-260" width="50" height="80" fill="#9fd3e6"/><rect x="${x - 12}" y="-160" width="24" height="160" fill="#d8cfbb"/>`).join('')}</g>`;
const SCENES = [
 // stop completely
 { a: 3.5, b: 18.2, d: (t, l) => night() + stop(480, 700, 1.3 + .05 * Math.sin(t * 6)) +
   pop(t, 3.6, label('HAROM', 0, 0, 44, C.red, C.cream), 250, 300) + pop(t, 4.6, label('QILMA', 0, 0, 44, C.red, C.cream), 700, 300) +
   (t > 8 ? pop(t, 8.1, label('BATAMOM TÖXTA', 0, 0, 48, C.gold, C.ink), 480, 170) : '') +
   (t > 14.8 ? pop(t, 14.9, label('"IMKON QADAR"', 0, 0, 36, C.cream, C.ink) + `<g transform="scale(.5)">${bigX(0, 0, 1)}</g>`, 260, 1080) + pop(t, 16.0, label('"KUÇ YETGANIÇA"', 0, 0, 36, C.cream, C.ink) + `<g transform="scale(.5)">${bigX(0, 0, 1)}</g>`, 700, 1150) : '') },
 // commands require effort
 { a: 18.2, b: 32.4, d: (t, l) => (t < 23 ? night() + stop(480, 700, 1.1) + pop(t, 18.3, label('QAYTARIQ — BATAMOM', 0, 0, 40, C.red, C.cream), 480, 200)
     : sky('#F4E6CA', '#E2C79A') + `<path d="M0,1280 L0,1150 L960,850 L960,1280Z" fill="${C.ground}"/>` +
       `<g transform="translate(${lerp(260, 440, prog(t, 23, 9))},${lerp(1110, 1050, prog(t, 23, 9))}) rotate(-17)">${person(0, 0, { s: .8, face: 1, t, walk: t * 6, coat: C.teal, arm: 'point' })}<rect x="60" y="-260" width="160" height="160" rx="10" fill="${C.sandD}"/></g>` +
       pop(t, 23.1, label('BUYRUQ — HARAKAT', 0, 0, 44, C.teal, C.cream), 480, 170) + pop(t, 25.6, label('MEHNAT', 0, 0, 36, C.gold, C.ink), 250, 290) + pop(t, 27.4, label('MAŞAQQAT', 0, 0, 36, C.gold, C.ink), 680, 290)) },
 // according to ability
 { a: 37.0, b: 53.0, d: (t, l) => (t < 48.3 ? sky('#F4E6CA', '#E2C79A') + ground(1100) + pop(t, 37.1, label('TOQATIGA YARAŞA', 0, 0, 48, C.gold, C.ink), 480, 160) +
       [['SOĞ', C.teal, .95, 37.4, {}], ['MUQIM', C.blue, .85, 39.0, {}], ['BOY', C.goldD, .9, 41.4, { coat: C.gold }], ['KASAL', '#8a7a66', .35, 43.6, { arm: 'head' }]].map(([n, c, v, a, o], i) =>
         pop(t, a, person(0, 0, Object.assign({ s: .5, face: 1, t, coat: c }, o)) + meter(0, -340, v, n, c), 120 + i * 240, 1230)).join('')
     : night() + `<rect x="200" y="1000" width="560" height="80" rx="16" fill="#7a5a4a"/>` + person(420, 1010, { s: .7, face: 1, t, coat: '#8a7a66', cap: true, arm: 'pray' }) +
       pop(t, 48.4, label('KASAL — KASALLIGIGA YARAŞA', 0, 0, 34, C.cream, C.teal), 480, 200)) },
 // orphan, poor vs rich
 { a: 53.0, b: 70.8, d: (t, l) => (t < 60.9 ? sky('#F4E6CA', '#E2C79A') + ground(1100) + person(360, 1240, { s: .9, face: 1, t, coat: C.teal, arm: 'point' }) + orphan(560, 1240, t) + heart(560, 820, .5) +
       pop(t, 53.1, label('YETIMNING BOŞINI SILAŞ', 0, 0, 38, C.cream, C.teal), 480, 170) + pop(t, 56.6, label('MISKINLARGA SADAQA', 0, 0, 38, C.gold, C.ink), 480, 280)
     : night() + scales(480, 820, 1, Math.sin(t * 2) * 10) + pop(t, 61.0, label('KAMBAĞAL', 0, 0, 34, '#8a7a66', C.cream), 230, 980) + pop(t, 61.6, label('BOY', 0, 0, 34, C.gold, C.ink), 730, 980) +
       pop(t, 61.2, label('TENG BÖLA OLADIMI?', 0, 0, 44, C.cream, C.teal), 480, 200) + (t > 67 ? pop(t, 67.1, label('YÖQ', 0, 0, 64, C.red, C.cream), 480, 330) : '')) },
 // the poor man's bread
 { a: 70.8, b: 85.0, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1100) + `<rect x="60" y="760" width="300" height="340" fill="#cbb89a"/><path d="M40,760 L210,640 L380,760Z" fill="#8a6b4a"/>` +
   person(320, 1240, { s: .85, face: 1, t, coat: '#7a6a55', cap: true, arm: 'point' }) + orphan(620, 1240, t) + bread(lerp(380, 560, ease(prog(t, 75.5, 1.5))), 900, .45) +
   pop(t, 70.9, label('TOQAT DAVRAGA KIRADI', 0, 0, 40, C.cream, C.teal), 480, 170) + pop(t, 76.0, label('BIR BURDA NON', 0, 0, 44, C.gold, C.ink), 480, 280) +
   (t > 79.5 ? pop(t, 79.6, label('UNING TOQATI ŞU EDI', 0, 0, 40, C.teal, C.cream), 480, 390) + heart(480, 560, .7 + .05 * Math.sin(t * 5)) : '') },
 // the rich man's stale bread
 { a: 89.0, b: 102.4, d: (t, l) => sky('#EFE0C0', '#D9BB86') + mansion(250, 1100, .8) + ground(1100) +
   person(500, 1240, { s: .9, face: 1, t, coat: C.gold, cap: true, arm: 'point' }) + orphan(740, 1240, t) + `<g opacity=".8">${bread(620, 900, .3)}</g>` +
   pop(t, 89.1, label('QOTGAN NON?', 0, 0, 48, C.red, C.cream), 480, 170) +
   (t > 94.6 ? meter(860, 760, .95, 'TOQATI', C.gold) + meter(100 + 0, 760, .1, 'BERGANI', C.red) + pop(t, 94.7, label('SIZNING TOQATINGIZ YUQORIDA EDI', 0, 0, 32, C.cream, C.teal), 480, 280) : '') },
 // no excuse in haram, ability counts in deeds
 { a: 107.0, b: 119.5, d: (t, l) => night() + `<rect x="478" y="300" width="4" height="900" fill="${C.cream}" opacity=".3"/>` +
   pop(t, 107.1, stop(0, 0, .7) + label('HAROMDA', 0, 220, 36, C.red, C.cream) + label('UZR YÖQ', 0, 300, 36, C.cream, C.ink), 250, 640) +
   (t > 113.6 ? pop(t, 113.7, meter(0, 60, .6 + .1 * Math.sin(t * 2), 'IMKON', C.teal) + label('AMALDA', 0, 220 - 20 + 40, 36, C.teal, C.cream) + label('IMKONGA YARAŞA', 0, 320, 34, C.gold, C.ink), 710, 640) : '') },
];
