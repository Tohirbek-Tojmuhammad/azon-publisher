// Short 08 — Nega bolalarim Toshkentda o'qiydi? (135.4s)
const SPEAKER = [[0, 1.9], [14.9, 16.8], [41.3, 43.8], [66.3, 68.7], [76.2, 78.9], [120.6, 122.7]];
const kid = (x, y, t, o = {}) => (o.bag === false ? '' : `<rect x="${x - (o.face || 1) * 30 - 22}" y="${y - 245}" width="44" height="80" rx="10" fill="${C.red}"/>`) + person(x, y, Object.assign({ s: .55, face: 1, t, coat: C.teal }, o));
const SCENES = [
 { a: 1.9, b: 4.5, d: (t, l) => sky('#F2DEB4', '#D7B37A') + registan(480, 900, .45) + ground(900) +
   person(380, 1220, { s: .95, face: 1, t, woman: true, coat: C.red, scarf: C.cream }) + kid(560, 1220, t, { bag: false }) + kid(680, 1220, t, { coat: C.goldD, bag: false }) +
   pop(t, 2.0, label('TOŞKENT', 0, 0, 56, C.cream, C.teal), 480, 220) },
 { a: 4.5, b: 14.9, d: (t, l) => sky('#EFE0C0', '#D9BB86') + `<rect y="980" width="960" height="300" fill="#4b5459"/>` +
   (l < 6.9 ? `<rect x="80" y="760" width="14" height="220" fill="${C.ink}"/><rect x="40" y="720" width="94" height="60" rx="8" fill="${C.blue}"/>` +
       bus(lerp(1300, 600, ease(prog(t, 4.6, 2))), 1080, 1) + kid(lerp(260, 380, ease(prog(t, 7.0, 1))), 1240, t, { walk: l > 2.5 && l < 3.5 ? t * 10 : undefined }) +
       pop(t, 6.5, label('7–8 YOŞLI BOLA', 0, 0, 44, C.gold, C.ink), 480, 220) + pop(t, 8.6, `<rect x="-50" y="-32" width="100" height="64" rx="8" fill="${C.gold}"/><rect x="-50" y="-14" width="100" height="12" fill="${C.ink}"/>`, 520, 820) + pop(t, 8.8, label('ÖZ KARTASI BILAN', 0, 0, 36, C.cream, C.teal), 480, 330)
     : school(640, 1000, 1) + kid(lerp(-60, 380, ease(prog(t, 11.4, 2.6))), 1240, t, { walk: l < 9.6 ? t * 10 : undefined }) + pop(t, 11.5, label('MAKTABGA ÖZI BORADI', 0, 0, 40, C.gold, C.ink), 480, 220)) },
 { a: 16.8, b: 23.3, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1080) +
   [0, 1, 2].map(i => kid(lerp(-80 - i * 140, 1100 - i * 140, l / 6.5), 1240, t, { walk: t * 10 + i, coat: [C.teal, C.redD, C.goldD][i] })).join('') +
   pop(t, 16.9, label('KIÇKINA-KIÇKINA BOLALAR', 0, 0, 40, C.cream, C.teal), 480, 220) +
   (l > 3.9 ? person(760, 1100, { s: .8, face: -1, t, coat: C.ink }) + pop(t, 20.7, qmark(0, 0, .9), 760, 420) + pop(t, 21.0, bubble(0, 0, 'Mening bolam-çi?', 0, 38, C.cream, C.ink, 1), 480, 360) : '') },
 { a: 23.3, b: 35.8, d: (t, l) => (l < 7.7 ? darkBg('#2b2d33', '#0e0f12') + `<rect y="1000" width="960" height="280" fill="#1c1d21"/><rect x="120" y="560" width="14" height="440" fill="#555"/><path d="M127,560 Q180,540 220,580" stroke="#555" stroke-width="10" fill="none"/><path d="M190,580 L250,580 L235,610 L205,610Z" fill="#E8A845" opacity=".7"/>` +
       person(560, 1180, { s: .9, face: -1, t, coat: '#3a3a3a', cap: false }) + pop(t, 26.5, warn(0, 0, 1.2), 480, 420) + pop(t, 24.9, label('TAŞQARIGA IŞONMAYMAN', 0, 0, 36, C.cream, C.ink), 480, 200)
   : sky('#F4E6CA', '#E2C79A') + pop(t, 31.0, label('SIZDA', 0, 0, 40, C.teal, C.cream), 280, 300) + pop(t, 33.8, label('BIZDA', 0, 0, 40, C.red, C.cream), 680, 300) +
       meter(280, 1000, ease(prog(t, 31.2, 1)) * .25, 'XAVF: KAM', C.teal) + meter(680, 1000, ease(prog(t, 33.9, 1)) * .8, 'XAVF: KÖP', C.red)) },
 { a: 35.8, b: 41.3, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1100) + scales(480, 1100, 1.3, lerp(0, -8, ease(prog(t, 39, 1)))) +
   pop(t, 37.8, warn(0, 0, .55), 260, 720) + pop(t, 39.0, book(0, 0, .7, C.teal) + dome(0, -90, 70), 700, 740) +
   pop(t, 37.8, label('XAVF', 0, 0, 40, C.red, C.cream), 260, 920) + pop(t, 39.0, label('MADANIYAT', 0, 0, 40, C.teal, C.cream), 700, 920) },
 { a: 43.8, b: 57.3, d: (t, l) => sky('#E2D3B5', '#BFA57A') + ground(1080) + mosqueSil(760, 1080, .6, '#8A8370') + pop(t, 46.1, label('TURKIYADA', 0, 0, 40, C.ink, C.cream), 760, 600) +
   person(260, 1240, { s: 1, face: 1, t, woman: true, coat: C.red, scarf: C.cream }) + pop(t, 43.9, label('AYOLIM ÖZBEK', 0, 0, 40, C.gold, C.ink), 480, 200) +
   kid(500, 1240, t, { bag: false, coat: l > 11.4 ? C.redD : C.teal, capc: l > 11.4 ? '#7a1f1f' : undefined }) +
   (l > 8 ? pop(t, 51.0, label(l > 11.4 ? 'TURKLAŞIŞ' : 'ÖZBEKLIK', 0, 0, 40, l > 11.4 ? C.red : C.teal, C.cream), 500, 520) + `<path d="M440,600 A80,80 0 1 1 560,600" stroke="${C.gold}" stroke-width="8" fill="none" transform="rotate(${t * 120} 500 640)"/>` : '') },
 { a: 57.3, b: 66.3, d: (t, l) => `<rect width="480" height="1280" fill="#D8CBB0"/><rect x="480" width="480" height="1280" fill="#F1DDAE"/><rect x="476" width="8" height="1280" fill="${C.ink}" opacity=".5"/>` +
   label('TURKIYA', 240, 200, 40, C.ink, C.cream) + label('ÖZBEKISTON', 720, 200, 40, C.teal, C.cream) +
   person(l < 5.9 ? 240 : lerp(240, 720, ease(prog(t, 63.2, 1.4))), 1150, { s: .9, face: 1, t, walk: l > 5.9 && l < 7.3 ? t * 9 : undefined, coat: l < 6.5 ? C.redD : C.teal, cap: l < 6.5 ? false : true }) +
   pop(t, 57.4, label('TURKÇA XULQ', 0, 0, 34, C.redD, C.cream), 240, 330) + (l > 7 ? pop(t, 64.5, label('YANA ÖZBEKLIK', 0, 0, 34, C.teal, C.cream), 720, 330) : '') },
 { a: 68.7, b: 76.2, d: (t, l) => sky('#F2DEB4', '#D7B37A') + school(640, 1060, .9) + ground(1060) +
   person(200, 1230, { s: .9, face: 1, t, coat: C.teal, arm: 'point' }) + kid(380, 1230, t) +
   person(780, 1230, { s: .85, face: -1, t, robe: true, coat: C.tealD, cap: true, beard: '#5a4a3a' }) + label('USTOZ', 780, 560, 30) +
   pop(t, 68.9, bubble(0, 0, '«Göşti ham seniki,', 0, 40, C.cream, C.ink, -1), 330, 300) + pop(t, 72.4, bubble(0, 0, 'suyagi ham seniki»', 0, 40, C.cream, C.ink, -1), 420, 430) +
   pop(t, 73.8, label('SEN ➜ SIZ', 0, 0, 40, C.gold, C.ink), 480, 560) },
 { a: 78.9, b: 100.0, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1080) +
   person(300, 1230, { s: 1, face: 1, t, coat: C.teal }) + person(660, 1230, { s: 1, face: -1, t, coat: C.redD }) +
   (l < 8 ? pop(t, 79.0, label('ÖZBEKÇADA: SIZ', 0, 0, 40, C.teal, C.cream), 300, 230) + pop(t, 81.7, label('TURKÇADA: SEN', 0, 0, 40, C.redD, C.cream), 660, 330) +
       (l > 5.8 ? pop(t, 84.7, label('SAMIMIYAT', 0, 0, 40, C.gold, C.ink), 480, 470) + heart(480, 580, .7) : '')
     : pop(t, 87.0, bubble(0, 0, 'Siz…', 0, 48, C.cream, C.teal, -1), 300, 340) + (l > 15.4 ? pop(t, 94.9, bubble(0, 0, 'Nega uzoqlaşyapsan?', 0, 38, C.cream, C.redD, 1), 620, 460) + pop(t, 95.2, qmark(0, 0, .8), 760, 300) : '') +
       (l > 17.7 ? `<path d="M380,800 L580,800 M400,780 L380,800 L400,820 M560,780 L580,800 L560,820" stroke="${C.ink}" stroke-width="8" fill="none"/>` + pop(t, 96.7, label('MASOFA', 0, 0, 36, C.ink, C.cream), 480, 870) : '')) },
 { a: 100.0, b: 113.9, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1080) +
   (l < 9.6 ? person(320, 1230, { s: 1, face: 1, t, woman: true, coat: C.red, scarf: C.cream }) + kid(560, 1230, t, { face: -1, bag: false }) +
       pop(t, 100.1, label('IZZAT', 0, 0, 52, C.gold, C.ink), 480, 220) + pop(t, 104.1, label('VODIYDA BOLAGA HAM «SIZ»', 0, 0, 36, C.cream, C.teal), 480, 330) + pop(t, 107.0, bubble(0, 0, 'Siz…', 0, 48, C.cream, C.teal, -1), 360, 480)
     : [['HURMAT', heart(0, -40, .8)], ['MADANIYAT', book(0, -50, .55, C.teal)], ['ANʼANA', teapot(0, 0, .6)], ['URF-ODAT', `<path d="M-50,0 L-42,-60 Q0,-72 42,-60 L50,0Z" fill="#1E2A30"/>`]].map(([n, ic], i) =>
       pop(t, 109.6 + i * .5, `<circle r="95" fill="${C.cream}"/>` + ic + label(n, 0, 140, 30, C.teal, C.cream), 250 + (i % 2) * 460, 520 + Math.floor(i / 2) * 380)).join('')) },
 { a: 113.9, b: 120.6, d: (t, l) => darkBg('#2f4a52', '#173037') + person(480, 1220, { s: 1.15, face: 1, t, coat: C.teal }) +
   `<g opacity="${.3 + .2 * Math.sin(t * 4)}"><circle cx="480" cy="760" r="320" fill="#FFF3D0"/></g>` +
   pop(t, 114.0, label('INSONDA BÖLIŞI KERAK', 0, 0, 40, C.gold, C.ink), 480, 200) + pop(t, 118.7, label('MAʼNAVIY QADRIYATLAR', 0, 0, 40, C.cream, C.teal), 480, 310) },
 { a: 122.7, b: 135.5, d: (t, l) => sky('#F2DEB4', '#D7B37A') + school(600, 1020, 1) + ground(1020) +
   kid(lerp(-60, 300, ease(prog(t, 122.8, 2.4))), 1240, t, { walk: l < 2.4 ? t * 10 : undefined }) +
   pop(t, 124.2, label('ÖZBEK TARBIYASI', 0, 0, 44, C.gold, C.ink), 480, 200) + pop(t, 127.6, label('MAKTABGA BORYAPTI', 0, 0, 38, C.cream, C.teal), 480, 310) +
   (l > 8.9 ? pop(t, 131.6, book(0, 0, .9, C.teal) + label('ÖZBEK TILI', 0, 120, 30), 160, 620) + pop(t, 133.8, book(0, 0, .9, C.red) + label('MADANIYAT', 0, 120, 30), 800, 620) : '') },
];
