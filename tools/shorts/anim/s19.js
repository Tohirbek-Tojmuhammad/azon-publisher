// Short 19 — Qaynonalar, ehtiyot bo'linglar (69.8s)
const SPEAKER = [[0.9, 6.0], [36.8, 41.2], [58.0, 62.9]];
const night = () => darkBg('#2f4a52', '#173037');
const qaynona = (x, y, s, t, o = {}) => person(x, y, Object.assign({ s, face: 1, t, woman: true, coat: '#4a3a4a', scarf: '#2a2a3a' }, o));
const kelin = (x, y, s, t, o = {}) => person(x, y, Object.assign({ s, face: -1, t, woman: true, coat: C.redD, scarf: '#F3EEE2' }, o));
const room = () => `<rect width="960" height="1280" fill="#E2D3B5"/><rect y="1100" width="960" height="180" fill="#8a5b3a"/><rect x="120" y="360" width="220" height="260" fill="#9fd3e6" stroke="#8a6b4a" stroke-width="14"/>`;
const SCENES = [
 { a: 0, b: 0.9, d: (t, l) => room() + qaynona(300, 1240, .9, t) + kelin(660, 1240, .9, t) },
 { a: 6.0, b: 36.8, d: (t, l) => (t < 7.4 ? room() + qaynona(300, 1240, .9, t, { arm: 'point' }) + kelin(660, 1240, .9, t, { arm: 'head' }) +
       pop(t, 6.1, label('NEGA BOŞQANING QIZIGA ZULM?', 0, 0, 34, C.red, C.cream), 480, 200)
     : t < 23.1 ? sky('#EFE0C0', '#D9BB86') + ground(1100) +
       person(320, 1240, { s: .95, face: 1, t, coat: C.teal, cap: false, turban: '#E9E4D6', arm: t < 17.4 ? 'up' : 'down' }) + (t < 17.4 ? `<rect x="390" y="${640 + Math.sin(t * 9) * 20}" width="16" height="200" rx="8" fill="#6b4a2a" transform="rotate(30,398,740)"/>` : `<rect x="300" y="1200" width="200" height="16" rx="8" fill="#6b4a2a"/>`) +
       person(t < 17.4 ? 640 : lerp(640, 900, ease(prog(t, 19, 3))), 1250, { s: .8, face: -1, t, coat: '#7a6a55', cap: false, arm: t < 17.4 ? 'head' : 'wave', walk: t > 19 && t < 22 ? t * 9 : undefined }) +
       pop(t, 7.5, label('QULINI URAYOTGAN ODAM', 0, 0, 38, C.cream, C.ink), 480, 170) +
       (t > 13.7 && t < 17.4 ? card(480, 400, 840, ['"Alloh senga bundan', 'ham ziyoda qodir"'], 40, t, 13.8) : '') +
       (t > 17.4 ? pop(t, 17.5, label('ALLOH UÇUN OZOD QILDIM', 0, 0, 40, C.gold, C.ink), 480, 300) + sparkles(t, [[700, 600], [860, 560]]) : '')
     : t < 32 ? night() + pop(t, 23.2, label('ÖŞA PAYTDA QUL — JUDA QIMMAT', 0, 0, 32, C.cream, C.teal), 480, 170) +
       pop(t, 24.5, car(0, 0, 1, C.red), 280, 820) + pop(t, 25.5, txt('=', 0, 0, 120, C.cream), 520, 800) + pop(t, 26.2, person(0, 0, { s: .45, face: -1, t, coat: '#7a6a55', cap: false }), 720, 900) +
       (t > 29 ? pop(t, 29.1, crown(0, 0, .8) + label('QUL EGASI — PODŞOHDEK', 0, 160, 34, C.gold, C.ink), 480, 1000) : '')
       : night() + [0, 1, 2, 3].map(i => flame(180 + i * 200, 1150, .7, t + i)).join('') + pop(t, 32.2, label('OZOD QILMASA — DÖZAX', 0, 0, 40, C.red, C.cream), 480, 300) +
         card(480, 600, 820, ['"Dözaxga tuşar eding"'], 40, t, 33.0)) },
 { a: 41.2, b: 58.0, d: (t, l) => room() + (t < 49 ? qaynona(220, 1240, .85, t) + person(480, 1240, { s: .9, face: 1, t, coat: C.teal, cap: true, arm: 'open' }) + kelin(740, 1240, .85, t) +
       pop(t, 41.3, label('ÖĞIL ONASINI ROZI QILSIN', 0, 0, 38, C.teal, C.cream), 480, 170) + (t > 46.2 ? pop(t, 46.3, label('LEKIN…', 0, 0, 48, C.red, C.cream), 480, 290) : '')
     : qaynona(200, 1240, .85, t, { arm: 'point' }) + person(560, 1240, { s: .9, face: 1, t, coat: C.teal, cap: true }) + kelin(740, 1240, .85, t) + heart(650, 740, .6 + .05 * Math.sin(t * 4)) +
       pop(t, 49.1, label('BIR-BIRINI YAXŞI KÖRADI', 0, 0, 38, C.gold, C.ink), 480, 170) + pop(t, 51.5, label('QAYNONAGA YOQMAYAPTI', 0, 0, 38, C.red, C.cream), 480, 290)) },
 { a: 62.9, b: 69.9, d: (t, l) => room() + qaynona(220, 1240, .9, t, { arm: 'point' }) + person(560, 1240, { s: .9, face: -1, t, coat: C.teal, cap: true, arm: 'head' }) +
   pop(t, 63.0, bubble(0, 0, '"Taloq qil!"', 0, 44, C.red, C.cream, -1), 300, 400) + stamp(480, 650, 'ZULM', t, 63.8, -10) +
   (t > 66.3 ? pop(t, 66.4, label('FARZANDINI QIZĞONIŞ', 0, 0, 40, C.gold, C.ink), 480, 200) : '') },
];
