// Short 02 — Ota yurt va ona yurt (109.7s)
const SPEAKER = [[0, 3.3], [23.9, 28.2], [67.4, 71.0], [87.1, 92.0]];
const R = (t, s = .55) => person(0, 0, { s, face: -1, t, coat: C.redD, cap: true });
const SCENES = [
 { a: 3.3, b: 9.0, d: (t, l) => darkBg('#2f4a52', '#173037') + `<rect x="0" y="980" width="960" height="300" fill="${C.teal}" opacity=".5"/>` +
   pop(t, 3.4, blob(0, 0, 1.6, C.sand, ''), 480, 560) + mosqueSil(480, 610, .9, C.sandD) +
   pop(t, 3.8, label('ANADOLU', 0, 0, 64, C.cream, C.teal), 480, 820) + pop(t, 5.5, label('«Anatolia»', 0, 0, 40, C.ink, C.cream), 480, 940) +
   pop(t, 7.3, label('ONA YURT', 0, 0, 52, C.gold, C.ink), 480, 260) },
 { a: 9.0, b: 18.1, d: (t, l) => sky('#F4E6CA', '#E5C99A') + ground(980) + sun(760, 260, 60) +
   person(400, 1180, { s: 1.15, face: 1, t, woman: true, coat: C.red, scarf: C.cream, arm: 'open' }) +
   person(lerp(800, 560, ease(prog(t, 9.3, 1.5))), 1180, { s: .62, face: -1, t, walk: l < 1.5 ? t * 10 : undefined, coat: C.teal }) +
   pop(t, 10.8, heart(0, 0, 1.6), 470, 380) + (l > 2 ? `<g opacity="${.4 + .3 * Math.sin(t * 5)}">${heart(470, 380, 2.4, C.gold)}</g>` : '') +
   pop(t, 14.8, bubble(0, 0, 'ONA TILI', 0, 52, C.teal, C.cream, 1), 300, 240) + pop(t, 15.8, book(0, 0, 1, C.teal, true), 700, 260) },
 { a: 18.1, b: 23.9, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1000) +
   `<path d="M120,560 L480,280 L840,560Z" fill="${C.redD}"/><rect x="170" y="560" width="620" height="440" fill="#E3CFA4"/>` +
   person(480, 1000, { s: 1.0, face: 1, t, robe: true, turban: true, beard: true, coat: C.tealD, shirt: C.gold, arm: 'up' }) +
   (l > 4 ? `<rect x="452" y="560" width="56" height="0" fill="${C.gold}"/><g opacity="${.3 + .3 * Math.sin(t * 6)}"><rect x="420" y="300" width="120" height="700" fill="#FFF3D0"/></g>` : '') +
   pop(t, 20.6, label('YETAKÇI', 0, 0, 44), 220, 760) + pop(t, 22.2, label('UYNING USTUNI', 0, 0, 44, C.gold, C.ink), 480, 200) },
 { a: 28.2, b: 34.6, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 28.3, blob(0, 0, 1, C.sand, ''), 250, 700) + pop(t, 28.6, blob(0, 0, 1.15, '#E2C38E', ''), 700, 520) +
   pop(t, 28.5, label('ANADOLU', 0, 0, 38), 250, 710) + pop(t, 29.2, label('ÖRTA OSIYO', 0, 0, 40, C.teal, C.cream), 700, 530) +
   pop(t, 29.8, label('ONA YURT', 0, 0, 34, C.red, C.cream), 250, 820) + pop(t, 29.8, label('OTA YURT', 0, 0, 34, C.red, C.cream), 700, 640) +
   pop(t, 32.3, calendar(0, 0, '1000', 'YIL', .8), 480, 1050) },
 { a: 34.6, b: 42.6, d: (t, l) => sky('#EAD3A2', '#C9A26A') + ground(1000, '#6c5a3d') +
   [0, 1, 2, 3].map(i => horse(lerp(1150 + i * 260, -300 + i * 260, (l / 8)), 1080 - (i % 2) * 60, .75 - (i % 2) * .1, t * 11 + i, ['#6B4A33', '#4a3423', '#8a6a4a', '#5c4030'][i], R(t))).join('') +
   pop(t, 35.3, label('ÖRTA OSIYO ➜ ANADOLU, BOLQON', 0, 0, 36, C.ink, C.cream), 480, 220) +
   (l > 6.2 ? pop(t, 40.8, sword(-40, 0, 1, -35) + sword(40, 0, 1, 35), 480, 520) : '') },
 { a: 42.6, b: 50.3, d: (t, l) => darkBg('#4a3b2b', '#1e1810') + pop(t, 42.7, calendar(0, 0, '1000', 'YIL OLDIN', .7), 480, 230) +
   `<path d="M560,780 L560,620 L600,600 L640,620 L680,600 L720,620 L760,600 L800,620 L840,600 L880,620 L920,600 L960,620 L960,780Z" fill="#8a7a5c"/>` +
   person(lerp(-60, 260, ease(prog(t, 43, 1.5))), 1150, { s: 1, face: 1, t, arm: 'point', coat: C.teal }) + (l > 3.2 ? pop(t, 45.8, label('XITOY', 0, 0, 40), 760, 540) : '') +
   (l > 4.7 ? pop(t, 47.3, yurt(0, 0, 1), 700, 1150) + pop(t, 47.8, label('MÖĞUL QABILALARI', 0, 0, 34), 700, 900) : '') +
   (l > 3.2 ? pop(t, 46.2, sword(-30, 0, .9, -35) + sword(30, 0, .9, 35), 480, 640) : '') },
 { a: 50.3, b: 60.5, d: (t, l) => sky('#F2C987', '#D49B55') + sun(480, 260, 90, '#FFE29A') +
   `<rect y="900" width="960" height="380" fill="#B08048"/>` + [[100, 950, 300, 1010], [380, 930, 520, 1060], [600, 960, 860, 1020], [200, 1100, 420, 1160], [560, 1120, 780, 1200]].map(([a, b, c, d]) => `<path d="M${a},${b} L${(a + c) / 2},${(b + d) / 2 + 15} L${c},${d}" stroke="#7a5430" stroke-width="6" fill="none"/>`).join('') +
   pop(t, 54.2, `<rect x="-120" y="-40" width="240" height="60" rx="10" fill="#7a5430"/><rect x="-100" y="-30" width="200" height="30" fill="#5a3a20"/>`, 600, 1150) +
   pop(t, 54.6, `<g><ellipse cx="0" cy="-80" rx="90" ry="60" fill="#F3EEE2"/><circle cx="85" cy="-110" r="35" fill="#3a3a3a"/>${[-50, -20, 30, 60].map(x => `<rect x="${x}" y="-40" width="12" height="60" fill="#3a3a3a"/>`).join('')}</g>`, 330, 1180) +
   pop(t, 56.0, qmark(0, 0, .8, C.cream), 420, 950) + pop(t, 52.7, label('QURĞOQÇILIK', 0, 0, 44, C.ink, C.cream), 480, 500) },
 { a: 60.5, b: 67.4, d: (t, l) => sky('#EBD8B0', '#D3B27C') + ground(1000) +
   [0, 1, 2, 3, 4].map(i => person(lerp(1050 + i * 150, 120 + i * 150, ease(prog(t, 60.5, 3.2))), 1180 - (i % 2) * 30, { s: .62 + (i % 2) * .06, face: -1, t, walk: l < 3.2 ? t * 10 + i : undefined, coat: [C.teal, C.redD, C.goldD, C.tealD, C.red][i] })).join('') +
   (l > 3.7 ? pop(t, 64.2, church(-210, 0, .45) + mosqueSil(180, 0, .55, C.sandD), 480, 760) + pop(t, 64.6, label('BOŞQA MADANIYATLAR', 0, 0, 38), 480, 260) : '') },
 { a: 71.0, b: 76.1, d: (t, l) => darkBg('#2f4a52', '#173037') +
   `<rect x="380" y="760" width="200" height="380" rx="12" fill="${C.tealD}"/><rect x="360" y="740" width="240" height="40" rx="10" fill="${C.gold}"/><rect x="474" y="640" width="12" height="110" fill="#333"/><ellipse cx="480" cy="635" rx="18" ry="26" fill="#333"/>` +
   pop(t, 71.0, label('QOZOĞISTONNING SOBIQ RAHBARI', 0, 0, 34, C.cream, C.ink), 480, 260) + pop(t, 73.1, label('NURSULTON NAZARBOYEV', 0, 0, 44, C.gold, C.ink), 480, 380) +
   pop(t, 74.4, bubble(0, 0, '«Siz turklar…»', 0, 50, C.cream, C.teal), 480, 540) },
 { a: 76.1, b: 82.7, d: (t, l) => sky('#F0D8A8', '#D6AE70') + ground(1020, '#6c5a3d') +
   [0, 1, 2].map(i => horse(lerp(980 + i * 300, -200 + i * 300, l / 6.6), 1110 - i * 40, .85 - i * .08, t * 12 + i, ['#6B4A33', '#4a3423', '#8a6a4a'][i], R(t))).join('') +
   pop(t, 80.1, `<rect x="-12" y="0" width="24" height="200" fill="#6b4a2a"/>` + label('YEVROPA ➜', 0, 0, 40, C.teal, C.cream), 140, 600) },
 { a: 82.7, b: 87.1, d: (t, l) => sky('#EFDDB6', '#D6B47E') + ground(1000) + yurt(250, 1000, 1.2) + kazan(640, 1100, .9, t) +
   person(820, 1180, { s: .8, face: -1, t, coat: C.redD, arm: 'hold' }) + pop(t, 84.7, label('SHU YERDA QOLDIK', 0, 0, 40).replace('SHU', 'ŞU'), 480, 300) },
 { a: 92.0, b: 100.6, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1000) +
   person(140, 1180, { s: .85, face: 1, t, robe: true, turban: true, beard: true, coat: C.tealD, arm: 'down' }) + label('OTA', 140, 1240, 36) +
   person(820, 1180, { s: .9, face: -1, t, woman: true, coat: C.red, scarf: C.cream, arm: 'open' }) + label('ONA', 820, 1240, 36) +
   person(lerp(260, 650, ease(prog(t, 92.2, 2.6))), 1180, { s: .7, face: 1, t, walk: l < 2.6 ? t * 10 : undefined }) +
   pop(t, 94.6, heart(0, 0, 1.2), 740, 520) + pop(t, 97.0, bread(0, 0, 1.1), 480, 420) + pop(t, 99.0, label('ONA YURT', 0, 0, 48, C.gold, C.ink), 480, 230) },
 { a: 100.6, b: 109.8, d: (t, l) => darkBg('#33464E', '#162428') +
   card(480, 600, 840, ['«Insonning', 'tuğilgan yeri emas,', 'töygan yeri', 'asl vatani böladi»'], 62, t, 103.4) +
   pop(t, 100.8, label('XALQ MAQOLI', 0, 0, 36, C.gold, C.ink), 480, 260) },
];
