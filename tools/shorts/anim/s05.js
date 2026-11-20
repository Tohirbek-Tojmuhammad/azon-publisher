// Short 05 — «O'zbek» nomi qayerdan kelgan? (149.0s)
const SPEAKER = [[0, 3.4], [30.2, 34.3], [72.3, 75.0], [117.7, 119.9]];
const tent = (x, y, s, col, name) => `<g transform="translate(${x},${y}) scale(${s})">${yurt(0, 0, .8)}<rect x="-4" y="-330" width="8" height="200" fill="#5b3a22"/><path d="M4,-330 L120,-300 L4,-270Z" fill="${col}"/></g>` + label(name, x, y + 60, 36);
const SCENES = [
 { a: 3.4, b: 14.2, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 3.5, txt('ÖZBEK', 0, 0, 170, C.cream), 480, 600) + pop(t, 4.0, qmark(0, 0, 1.2, C.gold), 820, 520) +
   (l > 2 ? pop(t, 5.4, label('BU NOM QANDAY SAQLANDI?', 0, 0, 38, C.cream, C.teal), 480, 760) : '') +
   (l > 4.8 ? pop(t, 8.2, label('TURK TARIXIDA', 0, 0, 40, C.gold, C.ink), 480, 260) + pop(t, 10.9, stamp(0, 0, 'YANGI NOM', t, 10.9, -8), 480, 950) : '') },
 { a: 14.2, b: 25.0, d: (t, l) => sky('#EFDDB6', '#D6B47E') + ground(1000) +
   pop(t, 14.3, label('VIII – V ASRLAR', 0, 0, 48, C.ink, C.cream), 480, 220) + pop(t, 17.0, label('«ÖZBEK» NOMI YÖQ EDI', 0, 0, 40, C.red, C.cream), 480, 330) +
   pop(t, 19.7, tent(0, 0, 1, C.red, 'QARLUQ'), 170, 1060) + pop(t, 21.5, tent(0, 0, 1, C.blue, 'ÖĞUZ'), 480, 1060) + pop(t, 22.4, tent(0, 0, 1, C.gold, 'QIPÇOQ'), 790, 1060) +
   (l > 4 ? pop(t, 18.2, label('URUĞLAR', 0, 0, 44, C.cream, C.teal), 480, 460) : '') },
 { a: 25.0, b: 30.2, d: (t, l) => sky('#F2DEB4', '#D7B37A') + ground(1000) +
   pop(t, 25.2, `<rect x="-8" y="0" width="16" height="560" fill="#5b3a22"/><path d="M8,20 Q150,0 300,30 L300,240 Q150,210 8,230Z" fill="${C.teal}"/>` + txt('ÖZBEK', 150, 150, 72, C.cream), 300, 440) +
   pop(t, 26.5, calendar(0, 0, 'XIII–XIV', 'ASR', .9), 480, 260) },
 { a: 34.3, b: 46.2, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 34.4, label('INSONIYAT TARIXI', 0, 0, 44, C.cream, C.teal), 480, 260) +
   `<rect x="60" y="640" width="840" height="60" rx="10" fill="${C.cream}" opacity="${ease(prog(t, 34.6, .5))}"/>` +
   Array.from({ length: 21 }, (_, i) => `<rect x="${60 + i * 42}" y="640" width="3" height="${i % 5 ? 20 : 40}" fill="${C.ink}" opacity="${ease(prog(t, 34.6, .5))}"/>`).join('') +
   pop(t, 38.2, label('100 000 YIL', 0, 0, 44, C.gold, C.ink), 480, 560) +
   (l > 6.8 ? `<rect x="884" y="630" width="${6 + 4 * Math.sin(t * 8)}" height="80" fill="${C.red}"/>` + pop(t, 41.1, label('600 YIL', 0, 0, 40, C.red, C.cream), 780, 820) + arrowPath('M780,780 Q860,760 886,712', t, 41.3, .6, C.red, 8) : '') +
   pop(t, 37.0, label('QISQA MUDDAT', 0, 0, 40, C.cream, C.ink), 480, 1000) },
 { a: 46.2, b: 55.4, d: (t, l) => darkBg('#2f4a52', '#173037') + pop(t, 46.3, blob(0, 0, 2, '#C9A46A', ''), 480, 620) + pop(t, 46.6, label('OLTIN ÖRDA', 0, 0, 60, C.gold, C.ink), 480, 600) +
   pop(t, 48.9, book(0, 0, .8, C.red) + label('TARIX', 0, 110, 32), 160, 1040) +
   (l > 6 ? [0, 1, 2].map(i => person(560 + i * 120, 1220, { s: .5, face: -1, t, coat: [C.redD, C.goldD, C.tealD][i] })).join('') + pop(t, 52.4, label('HALI ÖZBEK EMAS', 0, 0, 34, C.red, C.cream), 680, 880) : '') },
 { a: 55.4, b: 60.0, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1080) + person(480, 1240, { s: 1.15, face: 1, t, coat: C.teal, arm: 'open' }) +
   pop(t, 55.5, label('ÖZ', 0, 0, 70, C.teal, C.cream), 220, 320) + pop(t, 55.9, txt('+', 0, 25, 90, C.ink), 480, 320) + pop(t, 56.3, label('BEK', 0, 0, 70, C.gold, C.ink), 740, 320) +
   pop(t, 56.8, label('ÖZIGA BEK BÖLGAN INSON', 0, 0, 40, C.cream, C.teal), 480, 470) + pop(t, 57.4, crown(0, 0, .9), 480, 520) },
 { a: 60.0, b: 72.3, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1080) + throne(480, 1180, 1.25) +
   person(480, 1130, { s: .9, face: 1, t, robe: true, turban: '#E8C66A', beard: '#3a2a20', coat: C.redD }) + crown(480, 450, .7) +
   pop(t, 61.8, label('ÖZBEKXON', 0, 0, 60, C.gold, C.ink), 480, 220) + pop(t, 64.8, label('XIV ASR', 0, 0, 40, C.cream, C.teal), 480, 320) +
   (l > 9 ? pop(t, 69.2, crescent(0, 0, 1), 170, 560) + pop(t, 70.8, label('OLTIN ÖRDANI MUSULMON QILGAN', 0, 0, 32, C.teal, C.cream), 480, 1195) : '') },
 { a: 75.0, b: 88.9, d: (t, l) => darkBg('#2f4a52', '#173037') +
   (l < 4.1 ? blob(480, 620, 2, '#C9A46A', '') + crescent(480, 520, 1.2 + .1 * Math.sin(t * 4)) + pop(t, 75.1, label('ISLOMGA KIRIŞ', 0, 0, 48, C.gold, C.ink), 480, 260)
     : `<g transform="translate(480,620)">${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => { const k = ease(prog(t, 79.1, 1.2)) * 70; return `<g transform="translate(${sx * k},${sy * k})"><clipPath id="q${sx}${sy}"><rect x="${sx < 0 ? -500 : 0}" y="${sy < 0 ? -500 : 0}" width="500" height="500"/></clipPath><g clip-path="url(#q${sx}${sy})">${blob(0, 0, 2, '#C9A46A', '')}</g></g>`; }).join('')}</g>` +
       pop(t, 79.3, label('DAVLAT YIQILDI', 0, 0, 44, C.red, C.cream), 480, 240) +
       (l > 6 ? [0, 1, 2, 3].map(i => pop(t, 81.0 + i * .4, `<rect x="-5" y="0" width="10" height="140" fill="#5b3a22"/><path d="M5,0 L90,15 L5,50Z" fill="${[C.red, C.blue, C.gold, C.teal][i]}"/>`, 220 + i * 170, 960)).join('') + pop(t, 81.4, label('XONLIKLAR', 0, 0, 40), 480, 1180) : '')) },
 { a: 88.9, b: 103.8, d: (t, l) => darkBg('#2f4a52', '#173037') +
   `<ellipse cx="200" cy="560" rx="70" ry="160" fill="${C.blue}" opacity=".9"/>` + label('KASPIY', 200, 760, 30) +
   blob(560, 400, 1.2, '#C9A46A', '') + label('OLTIN ÖRDA', 560, 410, 40, C.gold, C.ink) + pop(t, 90.5, label('ŞIMOL', 0, 0, 32), 760, 240) +
   pop(t, 95.1, blob(0, 0, 1, '#E2C38E', ''), 600, 980) + pop(t, 95.3, label('MOVAROUNNAHR', 0, 0, 38, C.teal, C.cream), 600, 990) + pop(t, 97.7, label('JANUB', 0, 0, 32), 600, 1180) +
   arrowPath('M560,520 C560,640 600,760 600,880', t, 99.4, 1.6, C.red, 20) + (l > 13.8 ? pop(t, 102.7, label('ÖZBEKLAR', 0, 0, 40, C.red, C.cream), 760, 700) : '') },
 { a: 103.8, b: 117.7, d: (t, l) => sky('#EFDDB6', '#D6B47E') + ground(1040) +
   [0, 1, 2, 3, 4, 5].map(i => { const sp = i > 2 ? ease(prog(t, 105.4, 2)) * 200 : 0; return person(110 + i * 130 + sp * .7, 1250 - (i % 2) * 20, { s: .72, face: i > 2 ? 1 : -1, t, coat: i > 2 ? C.blue : C.teal }); }).join('') +
   pop(t, 107.0, label('≈ 200 000 KIŞI', 0, 0, 44, C.gold, C.ink), 480, 220) +
   pop(t, 109.5, label('JONIBEK', 0, 0, 36, C.blue, C.cream), 300, 330) + pop(t, 109.9, label('KEREY', 0, 0, 36, C.blue, C.cream), 660, 330) +
   (l > 9 ? pop(t, 112.8, bubble(0, 0, 'Janubga emas — şarqqa!', 0, 40, C.cream, C.blue, 1), 520, 500) : '') },
 { a: 119.9, b: 138.8, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(820) +
   `<path d="M480,1280 L480,1000 L150,820" stroke="${C.road}" stroke-width="70" fill="none"/><path d="M480,1000 L830,820" stroke="${C.road}" stroke-width="70" fill="none"/>` +
   pop(t, 120.0, label('AJRALIŞ NUQTASI', 0, 0, 44, C.cream, C.teal), 480, 220) +
   label('ÖZBEKLAR ➜ JANUB', 230, 720, 32, C.teal, C.cream) + label('QOZOQLAR ➜ ŞARQ', 730, 720, 32, C.blue, C.cream) +
   (l > 6.6 ? pop(t, 126.6, label('QOZOQ = «QOÇOQ»', 0, 0, 50, C.gold, C.ink), 480, 360) : '') +
   (l > 10 ? horse(lerp(620, 1000, ease(prog(t, 130.2, 6))), 900, .55, t * 11, '#4a3423', person(0, 0, { s: .55, face: -1, t, coat: C.blue }), 1) + pop(t, 130.4, label('ÖZ YÖLIGA KETGAN', 0, 0, 38, C.blue, C.cream), 480, 470) : '') },
 { a: 138.8, b: 149.1, d: (t, l) => sky('#F2DEB4', '#D7B37A') + registan(480, 1000, .62) + ground(1000) +
   [0, 1, 2].map(i => person(lerp(-100 - i * 120, 220 - i * 110, ease(prog(t, 138.9, 3))), 1220, { s: .6, face: 1, t, walk: l < 3 ? t * 10 + i : undefined, coat: C.teal })).join('') +
   pop(t, 140.0, label('ÖZBEKLAR JANUBGA', 0, 0, 44, C.cream, C.teal), 480, 200) +
   pop(t, 145.2, label('TEMURIYLAR', 0, 0, 44, C.gold, C.ink), 640, 1120) + pop(t, 146.6, label('ÇIĞATOYLAR', 0, 0, 44, C.gold, C.ink), 640, 1210) },
];
