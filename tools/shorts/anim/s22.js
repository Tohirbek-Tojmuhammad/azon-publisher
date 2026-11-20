// Short 22 — Haqiqiy rashk qachon bo'ladi? (64.8s)
const SPEAKER = [[5.5, 9.4], [19.5, 24.0], [59.5, 64.9]];
const night = () => darkBg('#2f4a52', '#173037');
const hijabi = (x, y, s, t, o = {}) => person(x, y, Object.assign({ s, face: 1, t, woman: true, coat: '#6b5a7a', scarf: '#E9E4D6' }, o));
const brokenHeart = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">${heart(0, 0, 1, C.red)}<path d="M0,-50 L-15,-10 L10,15 L-5,60" stroke="#2f4a52" stroke-width="10" fill="none"/></g>`;
const SCENES = [
 { a: 0, b: 5.5, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1100) + hijabi(300, 1240, .9, t, { arm: 'point' }) + person(660, 1240, { s: .9, face: -1, t, coat: C.teal, cap: true }) +
   card(480, 330, 820, ['"Erimni köp rashk qilib,', 'qalbini oğritib qöyyapman"'], 40, t, 0.2) + (t > 3.4 ? pop(t, 3.5, brokenHeart(0, 0, .7), 660, 640) : '') },
 { a: 9.4, b: 19.5, d: (t, l) => night() + hijabi(300, 1240, .85, t, { coat: '#5a4a6a' }) + person(660, 1240, { s: .85, face: -1, t, coat: C.teal, cap: true }) +
   pop(t, 9.5, label('AYOLLAR EHTIYOT BÖLSIN', 0, 0, 38, C.red, C.cream), 480, 170) +
   (t > 10.1 ? pop(t, 10.2, label('HAQIQIY RAŞK QAÇON?', 0, 0, 48, C.gold, C.ink), 480, 290) + pop(t, 10.6, qmark(0, 0, 1.2, C.gold), 480, 620) : '') +
   (t > 13.4 ? pop(t, 13.5, label('ALLOH QAYTARGAN IŞ QILINGANDA', 0, 0, 32, C.teal, C.cream), 480, 410) : '') },
 { a: 24.0, b: 59.5, d: (t, l) => night() +
   (t < 33.6 ? person(480, 1220, { s: .95, face: 1, t, coat: '#7a6a55', cap: false, turban: '#E9E4D6', arm: 'open' }) +
       card(480, 360, 840, ['"Uyimda ayolimni begona', 'erkak bilan körsam,', 'nima qilaman?"'], 38, t, 24.3)
     : t < 39.4 ? person(480, 1220, { s: 1, face: 1, t, coat: C.redD, cap: false, turban: '#E9E4D6', beard: '#3a2a20', arm: 'up' }) + sword(300 + 0, 760, .8, -30) +
       pop(t, 33.7, label('SAʼD ROZIYALLOHU ANHU', 0, 0, 36, C.gold, C.ink), 480, 170) + pop(t, 35.0, bubble(0, 0, '"Qiliç bilan!"', 0, 44, C.cream, C.red, 1), 520, 330)
       : t < 49.2 ? card(480, 420, 860, ['"Saʼdning rashkidan', 'ajablanyapsizlarmi?', 'Men undan ham qattiqroq', 'rashk qilaman"'], 38, t, 39.5) +
         (t > 46.0 ? pop(t, 46.1, label('ALLOH UNDAN HAM QATTIQROQ', 0, 0, 34, C.gold, C.ink), 480, 820) : '') + txt('— Payğambarimiz (s.a.v.)', 480, 960, 30, C.cream, 700, 'middle', 'Inter')
         : lightBeam(480, .25) + pop(t, 49.3, label('ALLOH BANDASINI RAŞK QILADI', 0, 0, 36, C.gold, C.ink), 480, 170) +
           ['ZINO', 'OÇIQ-SOÇIQLIK', 'FAHŞ IŞLAR'].map((w, i) => pop(t, 50.8 + i * 1.3, label(w, 0, 0, 38, C.red, C.cream) + `<g transform="translate(${w.length * 12 + 40},-12) scale(.35)">${bigX(0, 0, 1)}</g>`, 480, 420 + i * 150)).join('') +
           (t > 55.9 ? pop(t, 56.0, label('GUNOHDAN QIZĞONIŞ', 0, 0, 44, C.teal, C.cream), 480, 960) : '')) },
];
