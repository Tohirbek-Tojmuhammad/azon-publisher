// Short 21 — Farzandsizlik sinovi (64.5s)
const SPEAKER = [[0, 2.0], [22.0, 27.0], [53.5, 58.5], [62.2, 64.6]];
const night = () => darkBg('#2f4a52', '#173037');
const hijabi = (x, y, s, t, o = {}) => person(x, y, Object.assign({ s, face: 1, t, woman: true, coat: '#6b5a7a', scarf: '#E9E4D6' }, o));
const baby = (x, y, s = 1, col = C.blue) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="20" rx="46" ry="56" fill="${col}"/><circle cx="0" cy="-50" r="34" fill="${C.skin}"/><path d="M-30,-60 Q0,-95 30,-60" fill="${col}"/></g>`;
const SCENES = [
 { a: 2.0, b: 22.0, d: (t, l) => (t < 11.2 ? sky('#EFE0C0', '#D9BB86') + ground(1100) +
       [0, 1, 2].map(i => hijabi(520 + i * 140, 1240, .6, t, { face: -1, coat: [C.teal, C.redD, C.goldD][i], scarf: ['#f3f3f3', '#E2C38E', '#d8cfbb'][i] })).join('') +
       hijabi(170, 1240, .65, t, { arm: 'head' }) + `<path d="M330,1250 L330,880" stroke="${C.red}" stroke-width="8" stroke-dasharray="20 14"/>` +
       pop(t, 2.1, label('FARZANDSIZ AYOL', 0, 0, 44, C.cream, C.ink), 480, 170) + pop(t, 4.2, label('DAVRALARGA QÖŞILMAYDI', 0, 0, 38, C.red, C.cream), 480, 280) +
       (t > 7.7 ? pop(t, 7.8, label('AXIR BU SINOV-KU!', 0, 0, 44, C.gold, C.ink), 480, 400) : '')
     : night() + txt('Şuro surasi, 49–50-oyatlar', 480, 180, 34, C.gold, 800, 'middle', 'Inter') +
       pop(t, 11.3, baby(0, 0, .9, C.blue) + label("ÖĞIL", 0, 130, 34), 220, 560) + pop(t, 13.0, baby(0, 0, .9, C.red) + label('QIZ', 0, 130, 34), 740, 560) +
       pop(t, 15.0, baby(-50, 0, .7, C.blue) + baby(50, 0, .7, C.red) + label('EGIZAK', 0, 130, 34), 220, 960) +
       (t > 18.6 ? pop(t, 18.7, `<circle r="70" fill="none" stroke="${C.cream}" stroke-width="8" stroke-dasharray="14 12"/>` + label('BERMAYDI', 0, 130, 34, C.cream, C.ink), 740, 960) : '') +
       pop(t, 11.6, label('HAMMASI ALLOHNING XOHIŞI', 0, 0, 36, C.cream, C.teal), 480, 290)) },
 { a: 27.0, b: 51.0, d: (t, l) => (t < 39.4 ? night() + scales(480, 820, 1, lerp(0, -12, ease(prog(t, 29, 1.5)))) +
       pop(t, 27.1, label('ZARARLI FARZANDDAN KÖRA', 0, 0, 36, C.red, C.cream), 480, 200) +
       (t > 31.7 ? pop(t, 31.8, label('FARZANDSIZLIK YOMON DEGANI EMAS', 0, 0, 32, C.teal, C.cream), 480, 310) : '')
     : sky('#F4E6CA', '#E2C79A') + ground(1100) + lightBeam(480, .3 + .1 * Math.sin(t * 2)) + hijabi(480, 1240, .9, t, { arm: 'pray' }) +
       pop(t, 39.5, label('ALLOHNING IŞIGA ARALAŞMANG', 0, 0, 36, C.red, C.cream), 480, 170) +
       (t > 44.7 ? pop(t, 44.8, label('HIKMATINI ÖZI BILADI', 0, 0, 44, C.gold, C.ink), 480, 280) : '') +
       (t > 47.8 ? pop(t, 47.9, label('BERSA HAM, BERMASA HAM, KEÇROQ BERSA HAM', 0, 0, 26, C.cream, C.teal), 480, 390) : '')) },
 { a: 51.0, b: 53.5, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1100) + person(330, 1240, { s: .9, face: 1, t, coat: '#5E5A55', cap: false, arm: 'point' }) + hijabi(640, 1240, .85, t, { face: -1, arm: 'head' }) +
   pop(t, 51.1, bubble(0, 0, '"Nega qiz tuğding?!"', 0, 40, C.red, C.cream, -1), 360, 380) },
 { a: 58.5, b: 62.2, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1100) + person(330, 1240, { s: .9, face: 1, t, coat: '#5E5A55', cap: false, arm: 'point' }) + hijabi(640, 1240, .85, t, { face: -1, arm: 'head' }) +
   bubble(360, 380, '"Nega qiz tuğding?!"', 0, 40, C.red, C.cream, -1) + stamp(480, 700, 'HAQQI YÖQ', t, 58.7, -10) },
];
