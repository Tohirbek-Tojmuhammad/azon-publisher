// Short 03 — O'zingizni hech qachon past olmang (97.2s)
const SPEAKER = [[0, 2.2], [24.5, 27.6], [77.0, 79.8], [94.1, 97.3]];
const walkers = (t, l, n, x0, x1, dur, y = 1180, s = .6) => Array.from({ length: n }, (_, i) => person(lerp(x0 + i * 150, x1 + i * 150, ease(prog(t, 0, 1)) * 0 + clamp(l / dur)), y - (i % 2) * 30, { s: s + (i % 2) * .05, face: -1, t, walk: t * 10 + i, coat: [C.teal, C.redD, C.goldD, C.tealD, C.red, C.blue][i % 6] })).join('');
const SCENES = [
 { a: 2.2, b: 10.1, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 2.3, blob(0, 0, 1, C.sand, ''), 230, 640) + pop(t, 2.5, blob(0, 0, 1.0, '#E2C38E', ''), 690, 520) +
   label('ANADOLU', 230, 650, 36) + label('ÖRTA OSIYO', 690, 530, 38, C.teal, C.cream) +
   Array.from({ length: 7 }, (_, i) => { const p = ((t * .35 + i / 7) % 1); return `<circle cx="${lerp(690, 280, p)}" cy="${lerp(560, 660, p) - Math.sin(Math.PI * p) * 120}" r="16" fill="${C.red}" opacity="${l > 1 ? 1 : 0}"/>`; }).join('') +
   pop(t, 3.3, calendar(0, 0, '1000', 'YIL OLDIN', .75), 480, 1000) + (l > 4.6 ? pop(t, 6.9, label('HALI HAM DAVOM ETYAPTI', 0, 0, 38, C.gold, C.ink), 480, 260) : '') },
 { a: 10.1, b: 16.6, d: (t, l) => sky('#EFDDB6', '#D6B47E') + ground(1000) + (l > 3.6 ? mosqueSil(700, 1000, .8, '#8A8370') + pop(t, 13.8, label('ISTANBUL', 0, 0, 44), 700, 560) : '') +
   [0, 1, 2].map(i => person(lerp(1000 + i * 170, 120 + i * 170, clamp(l / 5)), 1180 - (i % 2) * 20, { s: .7 - i * .05, face: -1, t, walk: l < 5 ? t * 10 + i : undefined, coat: [C.teal, C.redD, C.gold][i] })).join('') +
   pop(t, 10.4, label('NEVARALAR', 0, 0, 40, C.cream, C.teal), 480, 260) + (l > 5 ? pop(t, 15.5, label('SIZ HAM!', 0, 0, 48, C.gold, C.ink), 220, 660) : '') },
 { a: 16.6, b: 24.5, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1050) +
   [0, 1, 2, 3, 4].map(i => pop(t, 16.8 + i * .35, person(0, 0, { s: .62, face: 1, t, arm: 'open', coat: [C.teal, C.redD, C.goldD, C.tealD, C.blue][i] }), 110 + i * 185, 1200)).join('') +
   pop(t, 19.4, label('BITTA TURKIY MILLAT', 0, 0, 46, C.teal, C.cream), 480, 260) +
   pop(t, 22.5, `<path d="M0,-110 Q70,-10 70,40 A70,70 0 0 1 -70,40 Q-70,-10 0,-110Z" fill="${C.red}"/>`, 480, 520, 1.2) + (l > 6 ? label('BITTA QON', 480, 700, 44, C.red, C.cream) : '') },
 { a: 27.6, b: 38.6, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1000) +
   (l < 2.4 ? pop(t, 27.6, calendar(0, 0, '100', 'YIL OLDIN', 1), 480, 480) + pop(t, 29.0, person(0, 0, { s: .8, robe: true, turban: true, beard: '#4a3a2a', coat: C.tealD, t }) + book(70, -180, .5, C.red), 480, 1180) + pop(t, 29.2, label('JADIDLAR', 0, 0, 44), 480, 760)
     : registan(480, 1000, .7, C.sand) + pop(t, 30.1, label('BUXORO MADRASASI', 0, 0, 44, C.cream, C.teal), 480, 220) + pop(t, 30.4, label('ISTANBUL', 0, 0, 34, C.gold, C.ink), 480, 300) +
       (l > 5.4 ? pop(t, 33.0, `${[-1, 0, 1].map(i => `<circle cx="${i * 110}" cy="0" r="44" fill="${C.teal}"/>${txt(i + 2, i * 110, 18, 50, C.cream)}`).join('')}`, 480, 1140) : '') +
       (l > 8.9 ? pop(t, 36.5, label('500 YIL OLDIN', 0, 0, 44, C.red, C.cream), 480, 400) : '')) },
 { a: 38.6, b: 45.8, d: (t, l) => darkBg('#2f4a52', '#173037') +
   (l < 3.2 ? pop(t, 38.6, phone(0, 0, 1, registan(0, 60, .32) + playBtn(0, -120, 1) + `<rect x="-110" y="140" width="220" height="16" rx="8" fill="${C.ink}" opacity=".3"/><rect x="-110" y="140" width="${220 * clamp(l / 3)}" height="16" rx="8" fill="${C.red}"/>`), 480, 640) + pop(t, 39.8, label('KANALIMDA', 0, 0, 40, C.gold, C.ink), 480, 240)
     : [0, 1, 2].map(i => pop(t, 41.8 + i * .5, pishtaq(0, 0, 200, 260) + dome(0, -260, 120) + label(['500', '400', '300'][i] + ' YIL', 0, 70, 32), 180 + i * 300, 900)).join('') + pop(t, 43.8, label('ÖZBEK MADRASALARI', 0, 0, 46, C.cream, C.teal), 480, 300)) },
 { a: 45.8, b: 59.2, d: (t, l) => sky('#F0D8A8', '#D6AE70') + ground(1020) +
   (l < 7 ? [0, 1, 2].map(i => person(lerp(1000 + i * 160, 380 + i * 160, clamp(l / 4)), 1180, { s: .7, face: -1, t, walk: l < 4 ? t * 9 + i : undefined, robe: true, turban: true, beard: i == 1, coat: [C.tealD, C.redD, C.goldD][i] })).join('') +
       mosqueSil(170, 1020, .9, '#8A8370') + pop(t, 46.9, label('USMONLILAR', 0, 0, 42), 200, 600) + pop(t, 49.8, crown(0, 0, 1.3) + label('XALIFALIK', 0, 110, 40, C.gold, C.ink), 220, 300) +
       pop(t, 52.8, label('HAJ, SAFAR ➜', 0, 0, 40, C.teal, C.cream), 640, 330)
     : throne(320, 1150, 1.1) + person(320, 1100, { s: .75, face: 1, t, robe: true, turban: '#E8C66A', beard: '#3a2a20', coat: C.redD }) + crown(320, 420, .7) +
       [0, 1, 2].map(i => person(620 + i * 120, 1180, { s: .65, face: -1, t, robe: true, turban: true, arm: 'bow', coat: [C.tealD, C.redD, C.goldD][i] })).join('') + pop(t, 55.7, label('ISTANBULGA KELIB…', 0, 0, 40), 480, 230)) },
 { a: 59.2, b: 67.3, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1060) +
   (l < 2.7 ? `<g transform="translate(480,560) rotate(${t * 90})"><circle r="170" stroke="${C.teal}" stroke-width="26" fill="none" stroke-dasharray="700 400"/><path d="M160,-40 L210,30 L120,30Z" fill="${C.teal}"/></g>` + pop(t, 59.4, label('JARAYON', 0, 0, 52, C.gold, C.ink), 480, 900)
     : [['ÖZBEK', C.teal], ['TURKMAN', C.redD], ['QOZOQ', C.blue], ['QIRĞIZ', C.goldD]].map(([n, c], i) => pop(t, 61.9 + i * .6, person(0, 0, { s: .62, face: 1, t, coat: c, arm: 'open' }) + label(n, 0, 60, 30), 120 + i * 240, 1160)).join('') +
       pop(t, 65.1, label('BEGONA EMAS', 0, 0, 56, C.cream, C.teal), 480, 330) + (l > 6 ? heart(480, 500, 1.2) : '')) },
 { a: 67.3, b: 77.0, d: (t, l) => (l < 3.8 ? sky('#F4E6CA', '#E2C79A') + ground(1060) +
     person(380, 1200, { s: .9, face: 1, t, arm: 'open', coat: C.teal }) + person(580, 1200, { s: .9, face: -1, t, arm: 'open', coat: C.redD, robe: true }) +
     pop(t, 67.5, heart(0, 0, 1.4), 480, 420) + pop(t, 67.4, label('QARDOŞ', 0, 0, 52, C.cream, C.teal), 480, 230)
   : darkBg('#2f4a52', '#173037') + blob(250, 700, 1, C.sand, 'ONA YURT', 36) + blob(690, 520, 1.0, '#E2C38E', 'OTA YURT', 36) +
     arrowPath('M700,600 C600,780 420,780 300,700', t, 71.2, 1.4, C.red, 16) + pop(t, 74.6, label('BU YER HAM ULARNING YURTI', 0, 0, 36, C.gold, C.ink), 480, 1050)) },
 { a: 79.8, b: 86.4, d: (t, l) => sky('#E2D3B5', '#BFA57A') + ground(1060) +
   person(250, 1220, { s: 1, face: 1, t, arm: 'point', coat: '#5E5A55' }) + pop(t, 80.5, bubble(0, 0, '#@!?', 0, 64, '#5E5A55', C.cream, -1), 250, 420) +
   person(700, 1220, { s: lerp(.85, 1.08, ease(prog(t, 83.6, 1))), face: -1, t, coat: C.teal }) +
   (l > 3.8 ? `<g opacity="${ease(prog(t, 83.6, .6))}"><path d="M860,700 L860,480 M820,530 L860,480 L900,530" stroke="${C.gold}" stroke-width="16" fill="none" stroke-linecap="round"/></g>` + pop(t, 85.0, label('PAST OLMANG!', 0, 0, 50, C.gold, C.ink), 640, 260) : '') },
 { a: 86.4, b: 94.1, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1060) + person(480, 1220, { s: 1.05, face: 1, t, coat: C.teal, arm: 'open' }) +
   pop(t, 86.6, bubble(0, 0, 'Men ham ona yurtga keldim', 820, 44, C.cream, C.teal, -1), 480, 330) +
   (l > 4.5 ? pop(t, 90.9, label('BIZ QARDOŞMIZ', 0, 0, 52, C.gold, C.ink), 480, 470) + sparkles(t, [[180, 600], [780, 640], [260, 820], [700, 860]]) : '') },
];
