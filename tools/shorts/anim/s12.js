// Short 12 — Imom Movardiyning yashirin kitoblari (94.9s)
const SPEAKER = [[40.0, 47.8], [62.4, 69.0], [89.0, 93.5]];
const night = () => darkBg('#2f4a52', '#173037');
const imam = (x, y, s, t, o = {}) => person(x, y, Object.assign({ s, face: 1, t, robe: true, turban: true, beard: '#d8d8d0', coat: C.tealD }, o));
const chest = (x, y, s = 1, lid = 0) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-170" y="-150" width="340" height="150" rx="10" fill="#7a4b2a"/><rect x="-170" y="-110" width="340" height="16" fill="${C.goldD}"/><g transform="translate(-170,-150) rotate(${-lid * 70})"><path d="M0,0 L340,0 L340,-40 Q170,-90 0,-40Z" fill="#8a5b3a"/></g><rect x="-20" y="-120" width="40" height="40" rx="6" fill="${C.gold}"/></g>`;
const hands = (sq, open) => `<g transform="translate(480,760) scale(1.5)"><rect x="-420" y="-40" width="300" height="80" rx="40" fill="${C.tealD}"/><rect x="120" y="-40" width="300" height="80" rx="40" fill="#E9E4D6"/><g transform="scale(${1 - sq * .12},${1 + sq * .05})"><ellipse cx="-70" cy="0" rx="${open ? 70 : 90}" ry="62" fill="${C.skin}"/><ellipse cx="${open ? 90 : 60}" cy="0" rx="90" ry="58" fill="#c99872"/></g></g>`;
const SCENES = [
 // who was he
 { a: 0, b: 12.3, d: (t, l) => sky('#EFE0C0', '#D9BB86') + `<rect y="1080" width="960" height="200" fill="#7a4b3a"/><rect x="420" y="980" width="440" height="40" fill="#6b4a2a"/>` + imam(300, 1230, 1, t) +
   Array.from({ length: 20 }, (_, i) => pop(t, 4.6 + i * .08, `<rect x="-26" y="-18" width="52" height="18" rx="3" fill="${[C.red, C.teal, C.gold, C.redD][i % 4]}"/>`, 520 + (i % 2) * 70 + 140 * Math.floor(i / 10), 975 - (i % 10) * 18 - 0)).join('') +
   pop(t, 0.2, label('IMOM MOVARDIY', 0, 0, 56, C.gold, C.ink), 480, 160) + pop(t, 2.1, label('IROQ · ŞOFEIY OLIMI', 0, 0, 36, C.cream, C.teal), 480, 270) +
   (t > 4.5 ? pop(t, 4.6, label('"AL-HOVIY" — 20 TOM', 0, 0, 40, C.teal, C.cream), 640, 600) : '') +
   (t > 8 ? pop(t, 8.2, label('"ADABUD-DUNYO VAD-DIN"', 0, 0, 36, C.gold, C.ink), 480, 380) : '') },
 // hidden in a chest
 { a: 12.3, b: 26.8, d: (t, l) => night() + `<rect y="1080" width="960" height="200" fill="#1c2a2f"/>` + chest(480, 1080, 1.4, t < 15 ? 1 - ease(prog(t, 14, 1)) : 0) +
   (t < 15 ? [0, 1, 2].map(i => { const k = ease(prog(t, 12.5 + i * .5, .9)); return book(lerp(200 + i * 280, 480, k), lerp(600, 960, k), lerp(.8, .3, k), [C.red, C.teal, C.gold][i]); }).join('') : '') +
   pop(t, 12.4, label('VAFOTIGAÇA EʼLON QILMADI', 0, 0, 38, C.gold, C.ink), 480, 160) +
   (t > 16.2 ? imam(230, 1200, .75, t, { arm: 'point' }) + person(760, 1200, { s: .75, face: -1, t, coat: '#E9E4D6', cap: false, turban: '#f3f3f3' }) + pop(t, 16.4, label('ENG YAQIN DÖSTI', 0, 0, 34, C.cream, C.teal), 760, 680) : '') +
   (t > 19.3 ? pop(t, 19.4, bubble(0, 0, '"Içiga riyo aralaşgan bölsa…"', 0, 34, C.cream, C.ink, -1), 420, 300) : '') +
   (t > 22.8 ? pop(t, 22.9, label('QABUL QILINMASLIGIDAN QÖRQDI', 0, 0, 32, C.red, C.cream), 480, 430) : '') },
 // the handshake sign
 { a: 26.8, b: 40.0, d: (t, l) => night() + (t < 30.3 ? hands(0, false) + pop(t, 26.9, label('ÖLIM PAYTIDA QÖLINGIZNI UŞLAYMAN', 0, 0, 30, C.cream, C.teal), 480, 220)
     : t < 36.2 ? hands(.5 + .5 * Math.sin(t * 12), false) + pop(t, 30.4, label('QATTIQ SIQSAM', 0, 0, 48, C.red, C.cream), 480, 200) +
       pop(t, 31.6, flame(0, 0, .8, t) + label('YOQIB YUBORING', 0, 90, 30, C.red, C.cream), 270, 1150) + pop(t, 33.0, `<path d="M-130,0 Q-65,-30 0,0 T130,0" stroke="${C.blue}" stroke-width="22" fill="none"/>` + label('DAJLAGA TAŞLANG', 0, 90, 30, C.blue, C.cream), 690, 1110)
     : hands(0, true) + pop(t, 36.3, label('MAYIN OÇSAM', 0, 0, 48, C.teal, C.cream), 480, 200) + pop(t, 37.6, book(0, 0, 1.1, C.gold, true) + label('NAŞR QILING', 0, 120, 34, C.gold, C.ink), 480, 1060) + sparkles(t, [[300, 980], [660, 960], [480, 900]])) },
 // read until today
 { a: 47.8, b: 58.4, d: (t, l) => sky('#F4E6CA', '#E2C79A') + `<rect x="80" y="420" width="800" height="640" fill="#6b4a2a"/>` +
   [0, 1, 2, 3].map(r => `<rect x="80" y="${560 + r * 160}" width="800" height="14" fill="#4b321c"/>` + Array.from({ length: 12 }, (_, i) => pop(t, 48 + r * .4 + i * .05, `<rect x="0" y="-120" width="52" height="120" fill="${[C.red, C.teal, C.gold, C.redD, C.blue, C.tealD][(i + r) % 6]}"/>`, 110 + i * 62, 560 + r * 160)).join('')).join('') +
   pop(t, 47.9, label('BUGUNGAÇA ÖQILADI', 0, 0, 48, C.gold, C.ink), 480, 200) + (t > 53.3 ? pop(t, 53.4, label('TARJIMA QILINGAN', 0, 0, 40, C.cream, C.teal), 480, 310) : '') },
 { a: 58.4, b: 62.4, d: (t, l) => night() + warn(480, 720, 1.4) + pop(t, 58.5, label('ŞAYTONNING ENG KATTA HUJUMI', 0, 0, 34, C.red, C.cream), 480, 200) + pop(t, 59.6, label('OLIMLARGA', 0, 0, 56, C.gold, C.ink), 480, 320) },
 // the jealous teacher
 { a: 69.0, b: 89.0, d: (t, l) => { const mv = ease(prog(t, 70.0, 2.5)); return sky('#F4E6CA', '#E2C79A') + ground(1100) +
   imam(220, 1200, .85, t, { arm: t < 72.5 ? 'open' : 'down', beard: '#3a2a20', coat: C.teal }) + imam(760, 1200, .85, t, { arm: 'open', beard: '#3a2a20', coat: C.redD }) +
   [0, 1, 2, 3].map(i => person(lerp(330 + i * 70, 560 + i * 50, i < 3 ? mv : 0), 1260, { s: .52, face: i < 3 && mv > .5 ? 1 : -1, t, walk: mv > 0 && mv < 1 && i < 3 ? t * 9 + i : undefined, coat: [C.blue, C.goldD, C.tealD, C.red][i] })).join('') +
   pop(t, 69.2, label('SIZDAN OLIMROQ ODAM ÇIQSA', 0, 0, 34, C.cream, C.teal), 480, 160) +
   (t > 73.2 && t < 77.4 ? pop(t, 73.3, label('XAFA BÖLSANGIZ —', 0, 0, 40, C.red, C.cream), 480, 270) + pop(t, 74.6, label('AMALINGIZDA MUAMMO BOR', 0, 0, 36, C.red, C.cream), 480, 370) : '') +
   (t > 77.4 ? pop(t, 77.5, label('XOLIS USTOZGA FARQI YÖQ', 0, 0, 40, C.teal, C.cream), 480, 200) + pop(t, 79.8, bubble(0, 0, '"Kimning qöli bilan bölsa ham…"', 0, 32, C.cream, C.ink, -1), 330, 340) : '') +
   (t > 84 ? pop(t, 84.1, label('MUHIMI — ODAMLAR SAODATI', 0, 0, 38, C.gold, C.ink), 480, 460) + sparkles(t, [[200, 600], [760, 580], [480, 680]]) : ''); } },
];
