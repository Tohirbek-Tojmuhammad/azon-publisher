// Short 10 — 30 yillik namozimni qazo qildim (102.7s)
const SPEAKER = [[0.4, 6.0], [15.9, 19.4], [60.4, 67.4], [96.4, 103.0]];
const amalBox = (x, y, s = 1, glow = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="120" fill="#FFF1C8" opacity="${.35 * glow}"/><rect x="-70" y="-60" width="140" height="120" rx="16" fill="${C.gold}"/><rect x="-70" y="-60" width="140" height="30" rx="10" fill="${C.goldD}"/><rect x="-12" y="-60" width="24" height="120" fill="${C.cream}" opacity=".8"/>${txt('AMAL', 0, 30, 30, C.ink)}</g>`;
const safe = (x, y, s = 1, open = 0) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-180" width="300" height="300" rx="20" fill="#4a5459"/><rect x="-130" y="-160" width="260" height="260" rx="12" fill="#2c3438"/>${open > 0 ? '' : `<circle r="50" fill="#8a949a"/><circle r="12" fill="#2c3438"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="-4" y="-62" width="8" height="18" fill="#2c3438" transform="rotate(${i * 60})"/>`).join('')}`}<rect x="-130" y="120" width="40" height="20" fill="#333"/><rect x="90" y="120" width="40" height="20" fill="#333"/></g>`;
const coin = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="40" ry="40" fill="${C.gold}"/><ellipse rx="28" ry="28" fill="none" stroke="${C.goldD}" stroke-width="6"/></g>`;
const think = (x, y, s, col = C.cream, fg = C.ink) => `<g transform="translate(${x},${y})"><ellipse rx="${s.length * 13 + 50}" ry="54" fill="${col}"/><circle cx="-40" cy="70" r="14" fill="${col}"/><circle cx="-60" cy="98" r="8" fill="${col}"/>${txt(s, 0, 12, 34, fg, 800)}</g>`;
const mihrab = () => `<rect width="960" height="720" fill="#E2D3B5"/><path d="M330,720 L330,420 Q480,260 630,420 L630,720Z" fill="#E9DCC0"/><path d="M370,720 L370,440 Q480,320 590,440 L590,720Z" fill="${C.teal}" opacity=".85"/><rect y="720" width="960" height="560" fill="#7a4b3a"/>${[0, 1, 2, 3].map(i => `<rect y="${800 + i * 130}" width="960" height="8" fill="#9a6b55"/>`).join('')}`;
const row = (y, n, t, s, hl = -1, skip = -1) => Array.from({ length: n }, (_, i) => i == skip ? '' : person(120 + i * (720 / (n - 1)), y, { s, face: 1, t, coat: i == hl ? C.gold : [C.teal, '#E9E4D6', C.tealD, '#5E5A55'][i % 4], cap: true })).join('');
const night = () => darkBg('#2f4a52', '#173037');
const SCENES = [
 { a: 0, b: 1.0, d: (t, l) => darkBg() + amalBox(480, 640, 1.4) },
 // the only thing we take to the next world
 { a: 6.6, b: 16.5, d: (t, l) => sky('#F2DEB4', '#D7B37A') + ground(1080) + lightBeam(840, .4) +
   `<rect x="760" y="560" width="160" height="520" rx="80" fill="#FFF6D8" opacity=".8"/>` +
   (l < 5 ? `<g opacity="${1 - ease(prog(t, 9.5, 1))}">` + car(170, 1060, .8, C.red) + coin(120, 900, 1) + coin(200, 880, .9) + coin(160, 830, .8) + `</g>` : '') +
   person(lerp(300, 620, ease(prog(t, 7, 3))), 1230, { s: .9, face: 1, t, walk: t < 10 ? t * 9 : undefined, coat: C.teal, arm: 'hold' }) +
   amalBox(lerp(300, 620, ease(prog(t, 7, 3))) + 10, 900, .8, .7 + .3 * Math.sin(t * 4)) +
   pop(t, 6.7, label('NARIGI DUNYOGA OLIB KETADIGAN', 0, 0, 34, C.cream, C.teal), 480, 160) +
   pop(t, 8.2, label('YAGONA BOYLIK', 0, 0, 50, C.gold, C.ink), 480, 270) +
   (l > 5 ? pop(t, 11.8, label('QABUL BÖLIŞI — IXLOSGA BOĞLIQ', 0, 0, 34, C.teal, C.cream), 480, 400) + pop(t, 13.0, heart(0, 0, .8, C.red), 300, 600) : '') },
 { a: 20.0, b: 23.5, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1080) +
   person(lerp(160, 600, ease(prog(t, 20, 3))), 1230, { s: .9, face: 1, t, walk: t * 9, coat: C.teal, arm: 'hold' }) + amalBox(lerp(160, 600, ease(prog(t, 20, 3))) + 10, 900, .8) +
   pop(t, 20.1, label('SOĞ-SALOMAT OLIB KETIŞ', 0, 0, 40, C.gold, C.ink), 480, 200) + pop(t, 21.2, label('HAM KERAK', 0, 0, 40, C.cream, C.teal), 480, 310) },
 // 30 years in the first row
 { a: 23.5, b: 34.2, d: (t, l) => mihrab() +
   (t < 31.0 ? row(1000, 5, t, .45, 2) + row(1200, 5, t, .5) : row(1000, 5, t, .45, -1) + row(1200, 5, t, .5, 2) ) +
   pop(t, 23.6, calendar(0, 0, '30', 'YIL', .7), 160, 300) + pop(t, 25.6, label('BIRINÇI SAFDA', 0, 0, 44, C.gold, C.ink), 640, 240) +
   (t > 31.0 ? pop(t, 31.1, label('BIR KUN KEÇIKDI…', 0, 0, 40, C.red, C.cream), 480, 120) + pop(t, 32.2, label('IKKINÇI SAF', 0, 0, 36, C.cream, C.ink), 480, 1260) : '') },
 // embarrassment
 { a: 34.2, b: 43.2, d: (t, l) => mihrab() + row(1000, 5, t, .45) +
   `<g transform="translate(${Math.sin(t * 30) * (t > 41.8 ? 2 : 0)},0)">${person(480, 1240, { s: .62, face: 1, t, coat: C.gold, cap: true, arm: t > 41.8 ? 'head' : 'down' })}</g>` +
   `<ellipse cx="480" cy="${1240 - 520 * .62 * 1.28 + 10}" rx="34" ry="14" fill="${C.red}" opacity="${.3 + .2 * Math.sin(t * 5)}"/>` +
   pop(t, 34.3, label('XIJOLAT', 0, 0, 52, C.red, C.cream), 480, 150) +
   pop(t, 36.8, think(0, 0, 'Unga nima böldi?'), 280, 420) + pop(t, 38.2, think(0, 0, 'Doim birinçi safda edi…'), 640, 560) +
   (t > 41.8 ? pop(t, 41.9, label('ÖZIDAN XAFA BÖLDI', 0, 0, 40, C.gold, C.ink), 480, 260) : '') },
 // realization
 { a: 43.2, b: 53.8, d: (t, l) => darkBg() + person(300, 1220, { s: 1, face: 1, t, coat: C.gold, cap: true, arm: 'head' }) +
   meter(720, 1100, lerp(.05, .7, ease(prog(t, 44.5, 4))), 'ODAMLAR FIKRI', C.red) +
   pop(t, 43.3, label('30 YIL IBODATIMGA…', 0, 0, 40, C.cream, C.teal), 480, 160) +
   pop(t, 46.0, label('ODAMLAR FIKRI HAM TAʼSIR QILGAN', 0, 0, 34, C.red, C.cream), 480, 270) +
   (l > 7 ? pop(t, 50.4, label('KUÇ BERGAN EKAN', 0, 0, 44, C.gold, C.ink), 480, 380) : '') },
 { a: 53.8, b: 61.0, d: (t, l) => darkBg('#3a3a33', '#1a1c1a') + calendar(480, 760, '30', 'YIL NAMOZ', 1.1) +
   stamp(480, 960, 'QAZO', t, 57.6, -12) + pop(t, 54.0, label('ÖZIDAN XAFA BÖLIB…', 0, 0, 40, C.cream, C.ink), 480, 200) +
   (t > 59.6 ? pop(t, 59.7, label('SUBHANALLOH', 0, 0, 52, C.gold, C.ink), 480, 1180) : '') },
 // we protect valuables
 { a: 68.0, b: 77.3, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1100) + safe(480, 980, 1.3) +
   [0, 1, 2, 3].map(i => { const k = ease(prog(t, 70.0 + i * .5, 1)); return coin(lerp(120 + i * 240, 480, k), lerp(300, 950, k), lerp(1, .3, k)); }).join('') +
   pop(t, 68.2, label('PUL, OLTIN', 0, 0, 50, C.gold, C.ink), 480, 170) + pop(t, 72.0, label('SEYFGA, BANKKA', 0, 0, 40, C.cream, C.teal), 480, 280) +
   (l > 8.6 ? pop(t, 76.8, label('TALABGORLAR KÖP', 0, 0, 40, C.red, C.cream), 480, 400) : '') },
 // shaytan's main target: your deeds
 { a: 77.3, b: 91.5, d: (t, l) => (l < 7.2 ? night() + amalBox(480, 760, 1.3, .8 + .2 * Math.sin(t * 4)) +
       (()=>{const k=ease(prog(t, 78.5, 3)); const x=lerp(-150,230,k); return `<g transform="translate(${x},${1000+Math.sin(t*3)*15})"><path d="M-120,60 Q-140,-90 -40,-120 Q0,-170 50,-120 Q150,-90 120,60 Q60,30 0,70 Q-60,30 -120,60Z" fill="#0b1114" opacity=".92"/><ellipse cx="-30" cy="-50" rx="12" ry="7" fill="#c0392b"/><ellipse cx="30" cy="-50" rx="12" ry="7" fill="#c0392b"/></g>`})() +
       pop(t, 77.4, label('ŞAYTONNING ASOSIY NIŞONI', 0, 0, 38, C.red, C.cream), 480, 170) + pop(t, 80.0, label('QILGAN AMALING', 0, 0, 48, C.gold, C.ink), 480, 290)
     : sky('#F4E6CA', '#E2C79A') + ground(1100) + person(320, 1240, { s: 1, face: 1, t, coat: C.teal, arm: 'open' }) + book(700, 900, 1.1, C.teal, true) + pop(t, 85.0, check(0, 0, 1.2), 700, 700) +
       pop(t, 84.7, think(0, 0, 'Yozildi, endi öçmaydi'), 420, 420) + (l > 11 ? pop(t, 88.5, label('ADAŞAMIZ', 0, 0, 48, C.red, C.cream), 480, 170) : '')) },
 { a: 91.5, b: 97.0, d: (t, l) => night() + `<g transform="translate(480,820)">${amalBox(0, 0, 1.4, .4)}${t > 95.2 ? `<path d="M-60,-80 L-10,-10 L-40,30 L20,90" stroke="#111" stroke-width="10" fill="none"/>` : ''}</g>` +
   pop(t, 91.6, label('MINNAT', 0, 0, 44, C.red, C.cream), 220, 330) + pop(t, 95.0, label('AZIYAT', 0, 0, 44, C.red, C.cream), 740, 330) + pop(t, 96.0, label('ÖZIDAN AJABLANIŞ', 0, 0, 40, C.red, C.cream), 480, 480) },
];

// clip start shifted: move scenes by 0.6s
SCENES.forEach(s => { const d = s.d; s.a -= 0.6; s.b -= 0.6; s.d = (t, l) => d(t + 0.6, l); });
