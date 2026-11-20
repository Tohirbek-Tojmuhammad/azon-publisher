// Short 17 — Jannatni eslasak nega yig'laymiz? (94.0s)
const SPEAKER = [[0, 4.0], [58.1, 62.0], [66.0, 73.5]];
const night = () => darkBg('#2f4a52', '#173037');
const mudWall = () => `<rect width="960" height="1280" fill="#b89a74"/>` + Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 197) % 960}" cy="${(i * 331) % 1100}" r="${6 + i % 5 * 3}" fill="#a88a64" opacity=".6"/>`).join('') + `<rect y="1080" width="960" height="200" fill="#8a6b4a"/>`;
const drops = (t, x0, y0, n = 6) => Array.from({ length: n }, (_, i) => { const k = ((t * 1.4 + i / n) % 1); return `<path transform="translate(${x0 + (i - n / 2) * 40 + k * 60},${y0 + k * 300})" d="M0,-14 Q10,0 0,9 Q-10,0 0,-14Z" fill="#9fd3e6" opacity="${1 - k}"/>`; }).join('');
const scent = (t, x, y) => [0, 1, 2].map(i => `<path d="M${x + i * 60 - 60},${y} q-20,-40 0,-80 t0,-80" stroke="#f4ead2" stroke-width="8" fill="none" opacity="${.3 + .3 * Math.sin(t * 3 + i)}" transform="translate(0,${-((t * 40 + i * 30) % 60)})"/>`).join('');
const tear = (x, y, s = 1, col = '#9fd3e6') => `<path transform="translate(${x},${y}) scale(${s})" d="M0,-120 Q90,20 0,80 Q-90,20 0,-120Z" fill="${col}"/>`;
const garden = t => sky('#DDF0E2', '#F4E6CA') + `<rect y="900" width="960" height="380" fill="#7E9B5A"/><path d="M0,1080 Q480,1000 960,1100 L960,1160 Q480,1060 0,1140Z" fill="#9fd3e6"/>` +
  [[120, 880, 1], [300, 860, .8], [700, 870, 1.1], [860, 890, .9]].map(([x, y, s]) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-12" y="-160" width="24" height="160" fill="#6b4a2a"/><circle cx="0" cy="-200" r="90" fill="#5c7a40"/>${fruit(-30, -200, .4)}${fruit(30, -170, .4)}</g>`).join('') + lightBeam(480, .3);
const SCENES = [
 // mud house
 { a: 4.0, b: 13.4, d: (t, l) => mudWall() + `<path d="M330,1080 L330,700 Q480,600 630,700 L630,1080Z" fill="#6b4a2a"/>` +
   (t > 9.7 ? drops(t, 480, 500) + scent(t, 480, 980) : '') + person(760, 1240, { s: .85, face: -1, t, coat: C.teal, arm: t > 9.7 ? 'point' : 'down' }) +
   pop(t, 4.2, label('LOY SUVOQ UY', 0, 0, 48, C.cream, C.ink), 480, 170) + (t > 9.7 ? pop(t, 9.8, label('SUV SEPSANGIZ…', 0, 0, 40, C.teal, C.cream), 480, 280) : '') },
 // made of soil
 { a: 13.4, b: 25.4, d: (t, l) => sky('#EFE0C0', '#D9BB86') + `<path d="M0,1280 L0,1020 Q480,860 960,1020 L960,1280Z" fill="#8a6b4a"/>` + scent(t, 480, 1000) +
   person(480, 1250, { s: .9, face: 1, t, coat: C.teal, arm: 'open' }) + pop(t, 13.5, label('NEGA YOQADI?', 0, 0, 48, C.gold, C.ink), 480, 170) +
   (t > 16.6 ? pop(t, 16.7, label('ASLIMIZ TUPROQDAN', 0, 0, 44, C.cream, C.ink), 480, 290) : '') + (t > 21.5 ? pop(t, 21.6, label('TUPROQ HIDI YOQADI', 0, 0, 40, C.teal, C.cream), 480, 400) : '') },
 // summer evening, sprinkled yard
 { a: 25.4, b: 43.6, d: (t, l) => { const ev = ease(prog(t, 36, 3)); return sky(ev > .5 ? '#F2C38E' : '#F6E3B0', ev > .5 ? '#C98A5E' : '#E8C27A') + sun(lerp(760, 820, ev), lerp(220, 620, ev), 70, ev > .5 ? '#F6A85B' : '#FFE08A') +
   `<rect y="1000" width="960" height="280" fill="#b89a74"/>` + house0(220, 1000) +
   (t < 38 ? [0, 1, 2].map(i => `<path d="M${200 + i * 260},980 q20,-30 0,-60 t0,-60" stroke="#fff" stroke-width="5" fill="none" opacity=".35"/>`).join('') : '') +
   person(620, 1240, { s: .85, face: -1, t, coat: C.teal, arm: 'point' }) + (t > 30 ? drops(t, 480, 900, 5) : '') +
   (t > 38 ? [0, 1, 2].map(i => `<path d="M${-200 + ((t * 300 + i * 400) % 1400)},${700 + i * 120} q60,-30 120,0 t120,0" stroke="#fff" stroke-width="7" fill="none" opacity=".6"/>`).join('') + scent(t, 480, 1000) : '') +
   pop(t, 25.5, label('YOZNING ISSIQ KUNLARI', 0, 0, 40, C.red, C.cream), 480, 170) + (t > 30 ? pop(t, 30.2, label('HOVLIGA SUV SEPAMIZ', 0, 0, 40, C.cream, C.teal), 480, 280) : '') +
   (t > 38 ? pop(t, 38.1, label('SALQIN ŞABADA, YER HIDI', 0, 0, 38, C.gold, C.ink), 480, 390) : ''); } },
 // homeland and paradise
 { a: 43.6, b: 58.1, d: (t, l) => (t < 51.5 ? sky('#EFE0C0', '#D9BB86') + ground(1100) + house0(640, 1100) +
       person(260, 1240, { s: .9, face: 1, t, coat: C.teal }) + `<path transform="translate(272,${770 + ((t * 80) % 80)})" d="M0,-14 Q10,0 0,9 Q-10,0 0,-14Z" fill="#9fd3e6"/>` +
       pop(t, 43.7, label('ASL VATANIMIZ — JANNAT', 0, 0, 40, C.gold, C.ink), 480, 170) + pop(t, 47.9, label('TUĞILGAN HOVLINI ESLASAK…', 0, 0, 36, C.cream, C.teal), 480, 280)
     : garden(t) + sparkles(t, [[200, 500], [760, 460], [480, 380]]) + pop(t, 51.6, label('JANNATDAN ÇIQQANMIZ', 0, 0, 44, C.cream, C.teal), 480, 170) +
       (t > 55 ? pop(t, 55.1, label('ŞUNING UÇUN YIĞLAYMIZ', 0, 0, 40, C.gold, C.ink), 480, 280) : '')) },
 { a: 62.0, b: 66.0, d: (t, l) => night() + pop(t, 62.1, label('KÖZ YOŞI TURLARI', 0, 0, 52, C.gold, C.ink), 480, 200) +
   [0, 1, 2].map(i => pop(t, 62.4 + i * .3, tear(0, 0, .7, ['#9fd3e6', '#7fb3c6', '#FFF1C8'][i]), 230 + i * 250, 700)).join('') +
   pop(t, 63.9, label('1. SOĞINIB YIĞLAŞ', 0, 0, 40, C.cream, C.teal), 480, 1000) },
 { a: 73.5, b: 83.0, d: (t, l) => night() + person(300, 1240, { s: .9, face: 1, t, coat: '#5E5A55', arm: 'head' }) +
   `<path d="M520,1100 L700,700 L780,820 L880,620 L960,1100Z" fill="#55666b"/>` +
   pop(t, 73.6, label('2. MUSIBATDAN YIĞLAŞ', 0, 0, 40, C.cream, C.teal), 480, 170) +
   (t > 74.2 ? pop(t, 74.3, label('ERKAK YIĞLASA —', 0, 0, 38, C.gold, C.ink), 480, 290) + pop(t, 75.6, label('ĞAMI TOĞDAN OŞGAN', 0, 0, 38, C.gold, C.ink), 480, 390) : '') },
 { a: 83.0, b: 94.1, d: (t, l) => night() + lightBeam(480, .3) + `<g transform="translate(480,720) scale(${1 + .05 * Math.sin(t * 3)})">${tear(0, 0, 1.6, '#FFF1C8')}</g>` + sparkles(t, [[300, 560], [660, 540], [480, 420]]) +
   pop(t, 83.1, label('ENG AʼLO KÖZ YOŞI', 0, 0, 48, C.gold, C.ink), 480, 170) + pop(t, 86.0, label('ALLOHDAN QÖRQIB YIĞLAŞ', 0, 0, 40, C.cream, C.teal), 480, 1060) +
   (t > 91.3 ? pop(t, 91.4, label('JANNATNI SOĞINIB YIĞLAŞ', 0, 0, 36, C.teal, C.cream), 480, 1170) : '') },
];
function house0(x, y) { return `<g transform="translate(${x},${y})"><rect x="-180" y="-280" width="360" height="280" fill="#cbb08a"/><path d="M-210,-280 L0,-400 L210,-280Z" fill="#8a6b4a"/><rect x="-40" y="-160" width="80" height="160" fill="#6b4a2a"/><rect x="70" y="-220" width="70" height="70" fill="#9fd3e6"/></g>`; }
