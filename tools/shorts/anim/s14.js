// Short 14 — Mingta talabali madrasa (91.5s)
const SPEAKER = [[8.9, 16.0], [39.1, 42.5], [55.1, 60.5], [86.5, 89.2]];
const night = () => darkBg('#2f4a52', '#173037');
const madrasa = (x, y, s = 1, rise = 1) => `<g transform="translate(${x},${y}) scale(${s},${s * rise})">${pishtaq(0, 0, 300, 420)}${dome(-260, -260, 120)}${dome(260, -260, 120)}<rect x="-380" y="-260" width="240" height="260" fill="${C.sand}"/><rect x="140" y="-260" width="240" height="260" fill="${C.sand}"/>${[-330, -260, -190, 190, 260, 330].map(i => `<path d="M${i - 20},-40 L${i - 20},-150 Q${i},-180 ${i + 20},-150 L${i + 20},-40Z" fill="${C.tealD}"/>`).join('')}${minaret(-420, 0, 520)}${minaret(420, 0, 520)}</g>`;
const kid = (x, y, t, i) => person(x, y, { s: .32, face: 1, t, coat: [C.teal, C.redD, C.goldD, C.blue][i % 4], cap: true });
const cave = (open, t) => `<rect width="960" height="1280" fill="#5a4c3c"/><path d="M0,0 L960,0 L960,1280 L0,1280Z" fill="#6b5a47"/><path d="M220,1120 L220,640 Q480,380 740,640 L740,1120Z" fill="#14100c"/>` +
  `<circle cx="${480 + open * 330}" cy="${lerp(-200, 900, 1) }" r="250" fill="#8a7a66"/><circle cx="${480 + open * 330 - 60}" cy="840" r="60" fill="#9a8a76" opacity=".6"/>` + `<rect y="1120" width="960" height="160" fill="#4a3e31"/>`;
const SCENES = [
 // the big madrasa
 { a: 0, b: 8.9, d: (t, l) => sky('#F2DEB4', '#D7B37A') + ground(1000) + madrasa(480, 1000, .95, ease(prog(t, 0, 1.6))) +
   Array.from({ length: 12 }, (_, i) => pop(t, 2.2 + i * .12, kid(0, 0, t, i), 90 + (i % 6) * 156, 1150 + Math.floor(i / 6) * 90)).join('') +
   pop(t, 0.2, label('1000 TALABALI MADRASA', 0, 0, 44, C.cream, C.teal), 480, 150) +
   (l > 4.9 ? pop(t, 5.0, label('ISLOMIY ILMLAR', 0, 0, 36, C.gold, C.ink), 260, 260) + pop(t, 6.0, label('MAOŞLAR', 0, 0, 36, C.gold, C.ink), 640, 260) + pop(t, 7.2, label('HAMMASI ÖZ HISOBIDAN', 0, 0, 38, C.teal, C.cream), 480, 360) : '') },
 // fame
 { a: 16.0, b: 23.6, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1100) + lightBeam(480, .35) + `<rect x="330" y="980" width="300" height="120" fill="${C.redD}"/>` +
   person(480, 990, { s: .85, face: 1, t, coat: C.gold, cap: true, arm: 'wave' }) +
   [0, 1, 2, 3].map(i => person(120 + i * 240 + (i > 1 ? 40 : -40), 1260, { s: .45, face: i < 2 ? 1 : -1, t, coat: [C.teal, C.redD, C.tealD, '#5E5A55'][i], arm: Math.sin(t * 10 + i) > 0 ? 'open' : 'hold' })).join('') +
   pop(t, 16.4, bubble(0, 0, '"Boy, saxiy!"', 0, 40, C.cream, C.ink, 1), 220, 300) + pop(t, 17.2, bubble(0, 0, '"Mashhur!"', 0, 40, C.cream, C.ink, -1), 740, 380).replace('Mashhur', 'Maşhur') +
   pop(t, 16.2, label('NIYAT: MAŞHUR BÖLIŞ', 0, 0, 40, C.red, C.cream), 480, 150) +
   (l > 4.5 ? meter(860, 1000, lerp(.8, 0, ease(prog(t, 20.5, 2))), 'SAVOB', C.red) + pop(t, 21.4, label('SAVOBDAN MAHRUM', 0, 0, 44, C.red, C.cream), 480, 400) : '') },
 // the scale
 { a: 23.6, b: 30.3, d: (t, l) => night() + (() => { const tilt = lerp(0, -14, ease(prog(t, 28.0, 1.4))); return `<g transform="translate(480,820)"><rect x="-10" y="0" width="20" height="360" fill="${C.goldD}"/><g transform="rotate(${tilt})"><rect x="-320" y="-8" width="640" height="16" rx="8" fill="${C.gold}"/><g transform="translate(-300,0) rotate(${-tilt})"><path d="M0,0 L-90,160 L90,160Z" fill="none" stroke="${C.gold}" stroke-width="4"/><rect x="-110" y="160" width="220" height="20" rx="10" fill="${C.gold}"/>${madrasa(0, 160, .2)}</g><g transform="translate(300,0) rotate(${-tilt})"><path d="M0,0 L-90,160 L90,160Z" fill="none" stroke="${C.gold}" stroke-width="4"/><rect x="-110" y="160" width="220" height="20" rx="10" fill="${C.gold}"/>${t > 28 ? heart(0, 110, .5, C.red) : ''}</g></g></g>`; })() +
   pop(t, 23.7, label('ALLOH HUZURIDAGI MEZON', 0, 0, 40, C.gold, C.ink), 480, 170) + pop(t, 25.0, label('AMALNING KATTALIGI EMAS', 0, 0, 36, C.cream, C.ink), 480, 280) +
   (t > 28 ? pop(t, 28.3, label('IXLOSNING QANÇALIGI', 0, 0, 44, C.teal, C.cream), 480, 400) : '') },
 // small deed grows
 { a: 30.3, b: 39.1, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1100) + (() => { const g = ease(prog(t, 31.5, 5)); return `<rect x="${480 - 12 * g - 4}" y="${1100 - 420 * g}" width="${24 * g + 8}" height="${420 * g}" fill="#6b4a2a"/><circle cx="480" cy="${1100 - 460 * g}" r="${30 + 230 * g}" fill="#6E8B4E"/><circle cx="${480 - 150 * g}" cy="${1100 - 380 * g}" r="${10 + 130 * g}" fill="#7E9B5A"/><circle cx="${480 + 150 * g}" cy="${1100 - 380 * g}" r="${10 + 130 * g}" fill="#7E9B5A"/>` + (g > .8 ? sparkles(t, [[300, 600], [660, 560], [480, 440]]) : ''); })() +
   pop(t, 30.4, label('OZGINA AMAL', 0, 0, 44, C.cream, C.teal), 480, 160) + pop(t, 32.6, label('BARAKALI BÖLADI', 0, 0, 40, C.gold, C.ink), 480, 270) +
   (l > 5 ? pop(t, 35.6, label('IXLOS UNI KATTA QILADI', 0, 0, 40, C.teal, C.cream), 480, 1190) : '') },
 // Ibn al-Mubarak's saying
 { a: 42.5, b: 55.0, d: (t, l) => night() + txt('Abdulloh ibn Muborak', 480, 150, 40, C.gold, 800, 'middle', 'Inter') +
   (l < 3.6 ? card(480, 420, 820, ['Qanča kičik amal borki,', 'uni niyat katta qiladi'].map(x => x.replace(/č/g, 'ç')), 44, t, 42.6) + amalBox0(480, 900, lerp(.4, 1.3, ease(prog(t, 43.3, 1.5))))
     : card(480, 420, 820, ['Qanča katta amal borki,', 'niyat uni kičik qiladi'].map(x => x.replace(/č/g, 'ç')), 44, t, 46.1) + amalBox0(480, 900, lerp(1.3, .3, ease(prog(t, 48.0, 2.5)))) +
       (l > 7 ? pop(t, 50.0, label('NOTÖĞRI NIYAT', 0, 0, 40, C.red, C.cream), 480, 1180) : '')) },
 // cave hadith
 { a: 60.5, b: 74.8, d: (t, l) => { const close = ease(prog(t, 64.0, 2.2)); return `<rect width="960" height="1280" fill="#6b5a47"/><path d="M200,1120 L200,620 Q480,340 760,620 L760,1120Z" fill="${close > .9 ? '#0d0a07' : '#1b1610'}"/>` +
   [0, 1, 2].map(i => person(lerp(-100 - i * 120, 380 + i * 100, ease(prog(t, 60.6, 2.5))), 1110, { s: .5, face: 1, t, walk: t < 63 ? t * 9 + i : undefined, coat: [C.teal, C.redD, C.goldD][i], cap: false, turban: true, arm: t > 68.5 ? 'pray' : undefined })).join('') +
   `<circle cx="${lerp(1250, 480, close)}" cy="${lerp(600, 870, close)}" r="250" fill="#8a7a66" transform="rotate(${close * -200},${lerp(1250, 480, close)},${lerp(600, 870, close)})"/><circle cx="${lerp(1250, 480, close) - 70}" cy="${lerp(600, 870, close) - 60}" r="50" fill="#9a8a76"/>` +
   `<rect y="1120" width="960" height="160" fill="#4a3e31"/>` +
   pop(t, 60.6, label('MAŞHUR HADIS', 0, 0, 44, C.cream, C.teal), 480, 150) + pop(t, 62.4, label('UÇ KIŞI ĞORGA KIRDI', 0, 0, 38, C.gold, C.ink), 480, 260) +
   (t > 64.5 ? pop(t, 64.6, label('TOŞ YÖLNI YOPDI!', 0, 0, 44, C.red, C.cream), 480, 370) : '') +
   (t > 68.3 ? pop(t, 68.5, bubble(0, 0, '"Xolis amalimiz bilan duo qilaylik"', 0, 32, C.cream, C.ink, 1), 480, 500) : ''); } },
 { a: 74.8, b: 86.5, d: (t, l) => { const st = Math.min(3, Math.floor((t - 75.6) / 2.6) + 1); const k = ease(prog(t, 75.6 + Math.max(0, st - 1) * 2.6, 1)); const open = Math.max(0, (st - 1 + k) / 3);
   return `<rect width="960" height="1280" fill="#0d0a07"/>` + `<path d="M${480 - 180 * open},760 L${480 + 180 * open},760 L${480 + 400 * open},1280 L${480 - 400 * open},1280Z" fill="#FFF6D8" opacity="${.5 * open}"/>` +
   [0, 1, 2].map(i => person(330 + i * 150, 1150, { s: .55, face: 1, t, coat: [C.teal, C.redD, C.goldD][i], cap: false, turban: true, arm: 'pray' })).join('') +
   `<path d="M300,760 L300,560 Q480,360 660,560 L660,760Z" fill="#FFF6D8"/><g transform="translate(${480 + 380 * open},600)"><circle r="190" fill="#8a7a66"/><circle cx="-50" cy="-50" r="40" fill="#9a8a76"/></g><path d="M0,0 L960,0 L960,1280 L0,1280Z M300,760 L300,560 Q480,360 660,560 L660,760Z" fill="#0d0a07" fill-rule="evenodd" opacity="0"/>` +
   [1, 2, 3].map(i => t > 75.6 + (i - 1) * 2.6 ? pop(t, 75.6 + (i - 1) * 2.6, label(i + '-AMAL', 0, 0, 36, C.gold, C.ink), 180 + (i - 1) * 300, 170) : '').join('') +
   pop(t, 74.9, label('XOLIS ALLOH UÇUN', 0, 0, 40, C.cream, C.teal), 480, 280) +
   (t > 83 ? pop(t, 83.1, label('QUTQARILDILAR', 0, 0, 52, C.teal, C.cream), 480, 400) + sparkles(t, [[200, 560], [760, 520], [480, 640]]) : ''); } },
 { a: 89.2, b: 91.6, d: (t, l) => night() + lightBeam(480, .35) + sparkles(t, [[260, 560], [700, 520], [480, 420]]) + pop(t, 89.3, label('XOLIS AMAL', 0, 0, 56, C.gold, C.ink), 480, 560) + pop(t, 89.8, label('QUTQARADI', 0, 0, 56, C.cream, C.teal), 480, 690) },
];
function amalBox0(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><circle r="120" fill="#FFF1C8" opacity=".3"/><rect x="-70" y="-60" width="140" height="120" rx="16" fill="${C.gold}"/><rect x="-70" y="-60" width="140" height="30" rx="10" fill="${C.goldD}"/><rect x="-12" y="-60" width="24" height="120" fill="${C.cream}" opacity=".8"/>${txt('AMAL', 0, 30, 30, C.ink)}</g>`; }
