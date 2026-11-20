// Short 06 — Yevropa zulmatda, Buxoro ilmda (105.4s)
const SPEAKER = [[0, 3.1], [21.9, 23.9], [63.0, 68.2], [78.8, 80.8]];
const gothic = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" fill="#3b3f45"><rect x="-200" y="-260" width="400" height="260"/><path d="M-200,-260 L-160,-420 L-120,-260Z M120,-260 L160,-420 L200,-260Z M-60,-260 L0,-480 L60,-260Z"/><rect x="-180" y="-400" width="40" height="140"/><rect x="140" y="-400" width="40" height="140"/>${[-120, -40, 40, 120].map(x => `<path d="M${x - 18},-60 L${x - 18},-160 Q${x},-195 ${x + 18},-160 L${x + 18},-60Z" fill="#E8A845" opacity=".6"/>`).join('')}</g>`;
const hood = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,0 L-50,-300 Q0,-400 50,-300 L70,0Z" fill="#2a2a2e"/><path d="M-30,-300 Q0,-350 30,-300 L22,-250 L-22,-250Z" fill="#111"/></g>`;
const SCENES = [
 { a: 3.1, b: 11.6, d: (t, l) => sky('#F2DEB4', '#D7B37A') + sun(800, 260, 60) + registan(480, 980, .66) + ground(980) +
   person(160, 1220, { s: .85, face: 1, t, coat: C.teal, arm: 'head' }) + pop(t, 3.4, txt('!', 0, 0, 140, C.gold), 160, 560) +
   pop(t, 5.4, calendar(0, 0, '500–600', 'YIL OLDIN', .8), 760, 1120) + pop(t, 4.7, label('ŞOK BÖLDIM', 0, 0, 44, C.cream, C.teal), 480, 200) +
   (l > 6 ? [0, 1, 2, 3].map(i => pop(t, 9.1 + i * .3, dome(0, 0, 70) + `<rect x="-45" y="0" width="90" height="70" fill="${C.sand}"/>`, 140 + i * 230, 360)).join('') : '') },
 { a: 11.6, b: 21.9, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 11.7, pishtaq(0, 0, 260, 320) + dome(0, -320, 160), 230, 760) + pop(t, 12.1, txt('=', 0, 0, 160, C.cream), 480, 640) +
   pop(t, 12.4, `<path d="M-150,0 L0,-70 L150,0 L0,70Z" fill="${C.ink}"/><rect x="-80" y="20" width="160" height="80" rx="10" fill="${C.ink}"/><path d="M120,10 L120,110" stroke="${C.gold}" stroke-width="8"/><circle cx="120" cy="115" r="12" fill="${C.gold}"/>`, 740, 600) +
   pop(t, 11.8, label('MADRASA = UNIVERSITET', 0, 0, 44, C.gold, C.ink), 480, 200) +
   (l > 4.8 ? Array.from({ length: 8 }, (_, i) => pop(t, 16.4 + i * .2, dome(0, -40, 40) + `<rect x="-30" y="-40" width="60" height="50" fill="${C.sand}"/>`, 140 + (i % 4) * 230, 980 + Math.floor(i / 4) * 140)).join('') : '') +
   (l > 8.2 ? pop(t, 19.8, label('TAʼLIM', 0, 0, 40, C.cream, C.teal), 480, 860) : '') },
 { a: 23.9, b: 39.8, d: (t, l) => darkBg('#2b2d33', '#0e0f12') + `<circle cx="760" cy="230" r="60" fill="#d8d8c8" opacity=".5"/>` + gothic(480, 1000, 1.2) + `<rect y="1000" width="960" height="280" fill="#1c1d21"/>` +
   pop(t, 23.9, label('YEVROPA, XV–XVI ASRLAR', 0, 0, 40, C.cream, C.ink), 480, 200) +
   (l > 5.8 ? pop(t, 29.7, label('XUROFOTLAR', 0, 0, 40, '#5E5A55', C.cream), 260, 320) + pop(t, 30.6, label('YOLĞON', 0, 0, 40, '#5E5A55', C.cream), 700, 330) : '') +
   (l > 9.5 ? pop(t, 33.4, label('SAVODSIZLIK', 0, 0, 40, '#5E5A55', C.cream), 480, 420) : '') +
   (l > 12.2 ? [0, 1, 2].map(i => hood(320 + i * 160, 1230, .8)).join('') + pop(t, 36.1, label('INKVIZITSIYA', 0, 0, 48, C.red, C.cream), 480, 530) : '') },
 { a: 39.8, b: 56.4, d: (t, l) => darkBg('#2b2d33', '#0e0f12') + [0, 1, 2, 3].map(i => flame(120 + i * 240, 1260, .5 + .1 * (i % 2), t + i)).join('') +
   (l < 8.9 ? person(480, 1180, { s: 1, face: 1, t, woman: true, coat: '#6b6157', scarf: '#9a8e78' }) +
       [[-1, 180, 640], [1, 780, 600], [-1, 160, 900], [1, 800, 880]].map(([f, x, y], i) => pop(t, 40.4 + i * .3, `<g transform="scale(${f},1)"><rect x="0" y="-12" width="120" height="24" rx="12" fill="${C.skin}"/><circle cx="0" cy="0" r="28" fill="${C.skin}"/></g>`, x, y)).join('') +
       pop(t, 41.8, label('«JODUGAR!»', 0, 0, 52, C.red, C.cream), 480, 300) + (l > 4.4 ? pop(t, 44.3, label('YALMOĞIZ', 0, 0, 36, C.cream, C.ink), 480, 410) : '')
     : person(480, 1180, { s: 1, face: 1, t, coat: '#6b6157', arm: 'head' }) + pop(t, 48.8, label('KASAL ODAM', 0, 0, 40, C.cream, C.ink), 480, 260) +
       pop(t, 50.7, `<g><rect x="-60" y="-25" width="120" height="50" rx="25" fill="#fff"/><rect x="0" y="-25" width="60" height="50" rx="0" fill="${C.red}"/></g>` + bigX(0, 0, .9), 760, 520) + pop(t, 50.9, label('DAVOLAŞ ÖRNIGA…', 0, 0, 36, C.red, C.cream), 480, 380)) },
 { a: 56.4, b: 63.0, d: (t, l) => sky('#F6E7C4', '#E3C690') + sun(480, 220, 80, '#FFF1C8') + registan(480, 820, .5) +
   `<rect y="820" width="960" height="460" fill="${C.blue}"/>` + Array.from({ length: 10 }, (_, i) => { const x = ((t * 120 + i * 130) % 1200) - 120; return book(x, 940 + (i % 3) * 110 + Math.sin(t * 3 + i) * 10, .55, [C.red, C.teal, C.gold, C.cream][i % 4]); }).join('') +
   pop(t, 56.5, label('BUXORO, SAMARQAND', 0, 0, 40, C.cream, C.teal), 480, 380) + pop(t, 60.3, label('ILM DARYOSI', 0, 0, 64, C.gold, C.ink), 480, 520) },
 { a: 68.2, b: 78.8, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1080) + person(480, 1240, { s: 1.15, face: 1, t, coat: C.teal }) +
   pop(t, 68.3, label('GIPOTEZAM', 0, 0, 40, C.cream, C.teal), 480, 180) + pop(t, 69.2, label('ÖZLIK QANDAY SAQLANDI?', 0, 0, 40, C.gold, C.ink), 480, 290) +
   (l > 3.6 ? pop(t, 71.8, crescent(0, 0, .9), 200, 560) + `<g opacity="${ease(prog(t, 71.8, .5)) * (.35 + .2 * Math.sin(t * 4))}"><circle cx="480" cy="760" r="300" fill="#FFF3D0"/></g>` : '') +
   (l > 6.6 ? meter(800, 1100, lerp(.9, .45, ease(prog(t, 75.5, 1.5))), 'MAʼNAVIYAT', C.gold) + pop(t, 75.6, label('NOQIS BÖLARDI', 0, 0, 36, C.red, C.cream), 480, 420) : '') },
 { a: 80.8, b: 92.2, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1080) +
   [['ARAB', '#E9E4D6', true], ['ÖZBEK', C.teal, false], ['TURK', C.redD, false], ['INDONEZIYA', C.goldD, false]].map(([n, c, tb], i) =>
     pop(t, 82.5 + i * 1.0, person(0, 0, { s: .62, face: 1, t, coat: c, robe: i == 0, turban: tb ? '#f3f3f3' : false, cap: i == 3 ? true : undefined, capc: i == 3 ? '#222' : undefined }) + crescent(0, -720, .35) + label(n, 0, 60, 28), 120 + i * 240, 1180)).join('') +
   pop(t, 80.9, label('ISLOM BIR, YAŞALIŞI BOŞQAÇA', 0, 0, 36, C.cream, C.teal), 480, 200) + (l > 6.9 ? pop(t, 87.7, label('MADANIYAT VA ANʼANA', 0, 0, 40, C.gold, C.ink), 480, 320) : '') },
 { a: 92.2, b: 105.5, d: (t, l) => sky('#EFE0C0', '#D9BB86') + ground(1080) +
   [0, 1, 2].map(i => person(200 + i * 280, 1230, { s: .75, face: 1, t, coat: [C.teal, '#E9E4D6', C.redD][i], robe: i == 1, turban: i == 1 })).join('') +
   pop(t, 97.8, label('NAMOZ', 0, 0, 44, C.cream, C.teal), 260, 300) +
   pop(t, 99.5, `<path d="M-90,40 L0,0 L90,40 L60,60 L0,30 L-60,60Z" fill="#6b4a2a"/>` + book(0, -10, .9, C.teal, true), 700, 330) +
   (l > 9.2 ? pop(t, 101.4, scales(0, 0, .55, Math.sin(t * 2) * 8), 480, 680) + pop(t, 104.0, label('TUŞUNIŞ FARQI', 0, 0, 40, C.gold, C.ink), 480, 760) : '') },
];
