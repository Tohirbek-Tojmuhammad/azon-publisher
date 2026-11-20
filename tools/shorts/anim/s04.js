// Short 04 — Islom O'rta Osiyoga majburan kirmagan (149.2s)
const SPEAKER = [[0, 3.7], [38.0, 40.5], [81.1, 83.8], [96.6, 100.1], [145.4, 149.3]];
const sepia = inner => `<g style="filter:sepia(.7) saturate(.8)">${inner}</g>`;
const SCENES = [
 { a: 3.7, b: 13.4, d: (t, l) => darkBg('#2f4a52', '#173037') + blob(480, 620, 1.5, '#E2C38E', '') + label('MARKAZIY OSIYO', 480, 640, 48, C.teal, C.cream) +
   pop(t, 5.9, crescent(0, 0, 1.2), 480, 360) + pop(t, 3.8, label('TURKIYADA NOTÖĞRI TUŞUNILADI', 0, 0, 34, C.red, C.cream), 480, 200) +
   (l > 7.2 ? pop(t, 11.0, bubble(0, 0, 'Majburan!', 0, 40, C.cream, C.red, 1), 260, 1000) + pop(t, 11.5, bubble(0, 0, 'Yöq!', 0, 40, C.teal, C.cream, -1), 720, 1050) + pop(t, 11.2, label('BAHS', 0, 0, 44, C.gold, C.ink), 480, 1180) : '') },
 { a: 13.4, b: 27.3, d: (t, l) => sepia(sky('#E7D3AE', '#C9A877') + ground(1000, '#6c5a3d') +
   [0, 1, 2, 3].map(i => person(lerp(-120 - i * 140, 420 - i * 140, ease(prog(t, 13.6, 4))), 1180 - (i % 2) * 30, { s: .7, face: 1, t, walk: l < 4 ? t * 9 + i : undefined, coat: '#5b4a3a', cap: false, turban: '#8a7a5c' }) + sword(lerp(-80 - i * 140, 460 - i * 140, ease(prog(t, 13.6, 4))), 860 - (i % 2) * 30, .5, 20)).join('') +
   pop(t, 15.7, label('QUTAYBA', 0, 0, 52, C.cream, C.ink), 480, 260) + pop(t, 18.6, label('«QIRĞIN QILGAN»', 0, 0, 40, C.ink, C.cream), 480, 380) +
   (l > 8.8 ? pop(t, 22.2, label('«MAJBURLAB MUSULMON QILGAN»', 0, 0, 36, C.ink, C.cream), 480, 480) : '')) +
   stamp(480, 700, 'NOTÖĞRI', t, 25.8) },
 { a: 27.3, b: 38.0, d: (t, l) => darkBg('#3a3a33', '#1a1c1a') + blob(480, 640, 1.6, '#8a7a5c', '') +
   pop(t, 27.5, `<circle r="20" fill="${C.red}"/>` + label('TOLQON', 0, -60, 36), 330, 600) + pop(t, 28.3, `<circle r="20" fill="${C.red}"/>` + label('JURJON', 0, -60, 36), 640, 700) +
   (l > 4.6 ? flame(330, 640, .5, t) + flame(640, 740, .5, t) : '') +
   (l > 10.7 ? '' : '') + (l > 10.6 ? stamp(480, 1000, 'FIKR, MAʼLUMOT EMAS', t, 37.9, -6) : pop(t, 34.9, label('«BUTUNLAY QIRIB TAŞLAGAN»', 0, 0, 36, C.cream, C.ink), 480, 1050)) },
 { a: 40.5, b: 47.8, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1060) + person(480, 1240, { s: 1.15, face: 1, t, coat: C.teal }) +
   `<g transform="translate(480,860)">${heart(0, 0, 1.3)}</g>` +
   pop(t, 42.0, `<g transform="translate(480,830) scale(.8)"><rect x="-70" y="-10" width="140" height="110" rx="14" fill="${C.goldD}"/><path d="M-45,-10 L-45,-50 A45,45 0 0 1 45,-50 L45,-10" stroke="${C.goldD}" stroke-width="18" fill="none"/><circle cx="0" cy="40" r="14" fill="${C.ink}"/></g>`, 0, 0) +
   pop(t, 45.4, label('DINGA MAJBURLAB BÖLMAYDI', 0, 0, 40, C.red, C.cream), 480, 240) },
 { a: 47.8, b: 60.4, d: (t, l) => sky('#EFDDB6', '#D6B47E') + ground(1060) +
   person(lerp(980, 720, ease(prog(t, 47.9, 1.6))), 1220, { s: 1, face: -1, t, walk: l < 1.6 ? t * 9 : undefined, coat: '#5E5A55', cap: false, turban: '#7a6a55', arm: l > 10.5 ? 'down' : 'point' }) +
   (l > 10.5 ? '' : sword(lerp(900, 640, ease(prog(t, 47.9, 1.6))), 820, .7, -70)) +
   person(260, 1220, { s: 1, face: 1, t, coat: C.teal }) +
   pop(t, 51.4, bubble(0, 0, 'Xristian böl!', 0, 44, '#5E5A55', C.cream, 1), 700, 330) + pop(t, 54.0, bubble(0, 0, 'Xöp…', 0, 44, C.cream, C.ink, -1), 260, 380) +
   (l > 9 ? `<g transform="translate(260,860)">${heart(0, 0, 1.1)}</g>` + pop(t, 56.9, crescent(0, 0, .5, C.cream), 260, 860) + pop(t, 57.0, label('QALB QABUL QILMAYDI', 0, 0, 34, C.gold, C.ink), 480, 200) : '') +
   (l > 10.5 ? `<g opacity="${.5 + .5 * Math.sin(t * 6)}">${crescent(260, 860, .7, C.gold)}</g>` : '') },
 { a: 60.4, b: 73.1, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1060) + pop(t, 60.6, label('TARIXDA BUNDAY QILGANLAR KÖP', 0, 0, 34, C.cream, C.teal), 480, 200) +
   mosqueSil(780, 1060, .55, '#8A8370') + pop(t, 63.8, label('USMONLILAR', 0, 0, 34), 780, 690) +
   person(300, 1240, { s: .95, face: 1, t, coat: '#4A5560', cap: false, arm: 'hold' }) +
   pop(t, 67.0, `<g><path d="M-60,0 Q-80,-120 0,-130 Q80,-120 60,0Z" fill="${C.goldD}"/>${txt('SOLIQ', 0, -40, 30, C.cream, 800)}</g>`, 560, 1160) +
   pop(t, 69.0, '' , 300, 560) + pop(t, 69.2, label('MUSULMON BÖLIB KÖRINGAN', 0, 0, 34, C.gold, C.ink), 480, 330) +
   (l > 10.2 ? pop(t, 70.6, scales(0, 0, .8, Math.sin(t * 2) * 6), 700, 520) : '') },
 { a: 73.1, b: 81.1, d: (t, l) => darkBg('#2f4a52', '#173037') + pop(t, 73.2, label('MAJBURAN QABUL QILMADIK', 0, 0, 40, C.gold, C.ink), 480, 220) +
   `<rect x="120" y="700" width="720" height="24" rx="12" fill="${C.cream}" opacity=".3"/><rect x="120" y="700" width="${720 * ease(prog(t, 76.6, 4))}" height="24" rx="12" fill="${C.gold}"/>` +
   ['VIII', 'IX', 'X', 'XI', 'XII'].map((c, i) => `<circle cx="${120 + i * 180}" cy="712" r="22" fill="${prog(t, 76.6, 4) * 4 >= i ? C.gold : '#55666b'}"/>` + txt(c, 120 + i * 180, 800, 36, C.cream, 800)).join('') +
   crescent(lerp(120, 840, ease(prog(t, 76.6, 4))), 600, .6) + pop(t, 79.9, label('JARAYON', 0, 0, 56, C.cream, C.teal), 480, 1000) },
 { a: 83.8, b: 96.6, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1080) +
   `<rect x="680" y="620" width="40" height="460" fill="#6b4a2a"/><circle cx="700" cy="560" r="200" fill="#6E8B4E"/><circle cx="600" cy="640" r="120" fill="#7E9B5A"/><circle cx="820" cy="640" r="120" fill="#7E9B5A"/>` +
   person(700, 1200, { s: .95, face: -1, t, robe: true, turban: true, beard: true, coat: C.tealD }) + book(560, 860, .55, C.red, true) +
   [0, 1, 2].map(i => person(140 + i * 140, 1220, { s: .55, face: 1, t, coat: [C.teal, C.redD, C.goldD][i] })).join('') +
   pop(t, 84.0, label('SEKIN-ASTA ÖRGANIŞ', 0, 0, 40, C.cream, C.teal), 480, 180) + pop(t, 89.8, label('AHMAD YASSAVIY', 0, 0, 40, C.gold, C.ink), 300, 290) + pop(t, 94.3, label('NAQŞBANDIYLAR', 0, 0, 40, C.gold, C.ink), 640, 290) },
 { a: 100.1, b: 113.4, d: (t, l) => sky('#F2DEB4', '#D7B37A') + registan(480, 1000, .62) + ground(1000) +
   pop(t, 100.3, label('MADANIYAT QURGAN ŞAXSLAR', 0, 0, 36, C.cream, C.teal), 480, 180) +
   pop(t, 104.7, book(0, 0, .9, C.red) + label('BUXORIY', 0, 120, 34), 260, 1060) + pop(t, 105.5, book(0, 0, .9, C.teal) + label('TERMIZIY', 0, 120, 34), 700, 1060) +
   (l > 7.5 ? pop(t, 107.6, label('MAʼNAVIY YETAKÇILAR', 0, 0, 44, C.gold, C.ink), 480, 300) + sparkles(t, [[160, 500], [800, 520], [480, 430]]) : '') },
 { a: 113.4, b: 130.4, d: (t, l) => sky('#E2D3B5', '#BFA57A') + ground(1060) + church(560, 1060, .9) +
   pop(t, 117.2, label('BOLQON', 0, 0, 52, C.cream, C.teal), 480, 200) +
   (l > 7.6 ? pop(t, 121.0, `<rect x="-6" y="0" width="12" height="300" fill="#5b3a22"/><path d="M6,0 L180,0 L180,120 L6,120Z" fill="${C.red}"/>${crescent(95, 60, .45, C.cream)}`, 150, 600) : '') +
   [0, 1].map(i => person(820 + i * 90, 1220, { s: .55, face: -1, t, coat: ['#6b6157', '#4A5560'][i], cap: false })).join('') +
   (l > 9.4 ? pop(t, 122.8, crossSym(0, 0, .5, C.cream), 860, 700) : '') +
   (l > 13.9 ? pop(t, 127.3, label('«FATH»', 0, 0, 52, C.gold, C.ink), 330, 470) : '') },
 { a: 130.4, b: 145.4, d: (t, l) => (l < 4.4 ? darkBg('#2f4a52', '#173037') + church(480, 1000, .7) + crossSym(480, 400, .9, C.cream) +
     pop(t, 130.5, label('HALI HAM XRISTIAN', 0, 0, 44, C.cream, C.ink), 480, 200) + stamp(480, 900, 'MAJBURIYAT BILAN BÖLMAYDI', t, 132.6, -5)
   : sky('#F4E6CA', '#E2C79A') + ground(1080) + person(300, 1220, { s: 1.05, face: 1, t, robe: true, turban: true, beard: true, coat: C.tealD, arm: 'open' }) +
     [0, 1, 2].map(i => person(560 + i * 130, 1230, { s: .6, face: -1, t, coat: [C.teal, C.redD, C.goldD][i] })).join('') +
     pop(t, 134.8, label('ÖRGANIŞ, ÖRGATIŞ', 0, 0, 44, C.cream, C.teal), 480, 200) + pop(t, 139.1, label('OQSOQOLLAR', 0, 0, 52, C.gold, C.ink), 480, 320) +
     (l > 15 ? '' : '') + pop(t, 142.7, crescent(0, 0, .8), 760, 560)) },
];
