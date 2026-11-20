// Short 09 — Osmonda qolgan ayolning duosi (122.1s)
const SPEAKER = [[0, 2.8], [23.6, 26.0], [63.3, 72.0], [89.6, 95.0], [120.2, 121.2]];
const cloud = (x, y, s = 1, col = '#FFFFFF', op = .9) => `<g transform="translate(${x},${y}) scale(${s})" fill="${col}" opacity="${op}"><ellipse cx="0" cy="0" rx="120" ry="50"/><ellipse cx="-70" cy="10" rx="80" ry="40"/><ellipse cx="70" cy="12" rx="90" ry="42"/><ellipse cx="10" cy="-35" rx="70" ry="50"/></g>`;
const chute = (x, y, s, open, col = C.red) => {
  const w = lerp(26, 300, open), h = lerp(260, 120, open), top = -560 - h;
  const hy = -520;
  const canopy = open > .15
    ? `<path d="M${-w / 2},-560 Q${-w / 2},${top} 0,${top} Q${w / 2},${top} ${w / 2},-560 Q${w / 4},-585 0,-560 Q${-w / 4},-585 ${-w / 2},-560Z" fill="${col}"/><path d="M${-w / 6},${top + 6} Q${-w / 6},-570 ${-w / 6},-570 L${w / 6},-570 Q${w / 6},${top + 6} ${w / 6},${top + 6}Z" fill="${C.cream}" opacity=".85"/>`
    : `<path d="M-14,-560 Q${-30 + Math.sin(open * 40) * 10},${-680} 0,-820 Q${30},${-680} 14,-560Z" fill="${col}"/>`;
  return `<g transform="translate(${x},${y}) scale(${s})">${canopy}<path d="M${-w / 2},-560 L-12,${hy} M0,-560 L0,${hy} M${w / 2},-560 L12,${hy}" stroke="#333" stroke-width="5"/></g>`;
};
// woman hanging under the canopy: harness at y-520*s (≈ raised hands)
const diver = (x, y, s, open, t, rot = 0, col = C.red) => `<g transform="rotate(${rot},${x},${y})">${chute(x, y, s, open, col)}${person(x, y + 20 * s, { s: s * .78, woman: true, coat: C.teal, scarf: C.gold, arm: 'hang', t })}</g>`;
const snow = (t, n = 26) => Array.from({ length: n }, (_, i) => { const x = (i * 137 + Math.sin(t + i) * 30) % 960; const y = ((t * (60 + i % 5 * 20) + i * 97) % 1300) - 20; return `<circle cx="${x}" cy="${y}" r="${3 + i % 3}" fill="#fff" opacity=".8"/>`; }).join('');
const therm = (x, y, s, lev) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-22" y="-260" width="44" height="270" rx="22" fill="${C.cream}"/><circle cx="0" cy="30" r="44" fill="${C.cream}"/><circle cx="0" cy="30" r="32" fill="${C.blue}"/><rect x="-11" y="${-240 + 230 * (1 - lev)}" width="22" height="${230 * lev + 20}" rx="11" fill="${C.blue}"/></g>`;
const speedLines = t => Array.from({ length: 14 }, (_, i) => { const x = 60 + i * 66; const y = ((-t * 1800 + i * 211) % 1400 + 1400) % 1400 - 100; return `<rect x="${x}" y="${y}" width="5" height="${120 + i % 3 * 50}" rx="2" fill="#fff" opacity=".45"/>`; }).join('');
const bolt = (x, y, s = 1) => `<path transform="translate(${x},${y}) scale(${s})" d="M0,0 L-40,110 L-5,110 L-30,220 L50,80 L12,80 L35,0Z" fill="#FFE27A"/>`;
const sea = (y, t, col = C.tealD, amp = 18) => { let d = `M0,${y}`; for (let x = 0; x <= 960; x += 40) d += ` L${x},${y + Math.sin(x / 70 + t * 3) * amp}`; return `<path d="${d} L960,1280 L0,1280Z" fill="${col}"/>`; };
const ship = (x, y, s, rock = 0) => `<g transform="translate(${x},${y}) rotate(${rock}) scale(${s})"><path d="M-260,-60 L260,-60 L200,40 L-200,40Z" fill="#6b4a2a"/><rect x="-260" y="-70" width="520" height="16" fill="#8a6338"/><rect x="-8" y="-460" width="16" height="400" fill="#5b3a22"/><path d="M14,-440 Q170,-320 14,-120Z" fill="${C.cream}"/><path d="M-14,-400 Q-140,-300 -14,-150Z" fill="#E9DCC0"/></g>`;
const idol = (x, y, s = 1, col = '#7d7468') => `<g transform="translate(${x},${y}) scale(${s})" fill="${col}"><rect x="-50" y="-200" width="100" height="200" rx="14"/><circle cx="0" cy="-240" r="48"/><rect x="-70" y="-10" width="140" height="20" rx="6" fill="#5e574d"/></g>`;
const rope = (x, t, y2) => `<path d="M${x},-20 Q${x + Math.sin(t * 2) * 20},${y2 / 2} ${x},${y2}" stroke="${C.goldD}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M${x},-20 Q${x + Math.sin(t * 2) * 20},${y2 / 2} ${x},${y2}" stroke="${C.gold}" stroke-width="5" stroke-dasharray="14 14" fill="none"/>`;
const night = () => darkBg('#2f4a52', '#173037');
const SCENES = [
 // jump from plane, storm lifts her up
 { a: 3.8, b: 12.9, d: (t, l) => sky('#BFE0EA', '#EAD9B5') + cloud(180, 980, 1.2) + cloud(780, 1120, 1.4) + cloud(700, 300, .7, '#fff', .7) +
   plane(lerp(1100, -200, prog(t, 3.8, 5)), 220, 1.3, 0, C.cream) +
   (l < 5 ? diver(lerp(520, 480, prog(t, 4.4, 4)), lerp(820, 1000, ease(prog(t, 4.4, 4))), .9, ease(prog(t, 5.6, .8)), t, Math.sin(t * 2) * 4)
     : `<rect width="960" height="1280" fill="#3c4a55" opacity="${ease(prog(t, 8.8, .8)) * .55}"/>` + cloud(240, 360, 1.8, '#5d6a74', .95) + cloud(720, 300, 1.6, '#4d5962', .95) +
       (l > 5.6 ? bolt(300, 380, .9 + .1 * Math.sin(t * 20)) : '') +
       diver(480 + Math.sin(t * 2.4) * 120, lerp(1000, 840, ease(prog(t, 8.8, 3))), .9, 1, t, Math.sin(t * 3) * 14) +
       [0, 1, 2].map(i => `<path d="M${-200 + ((t * 500 + i * 330) % 1400)},${700 + i * 160} q60,-40 120,0 t120,0" stroke="#fff" stroke-width="8" fill="none" opacity=".6"/>`).join('')) +
   pop(t, 4.0, label('PARAŞUTÇI AYOL', 0, 0, 44, C.cream, C.teal), 480, 120) +
   (l > 5 ? pop(t, 8.9, label('DOVUL!', 0, 0, 64, C.red, C.cream), 480, 1180) + pop(t, 10.2, label('OSMONGA KÖTARIB KETDI', 0, 0, 38, C.gold, C.ink), 480, 1070) : '') },
 // -50°C, circling, then prayer
 { a: 12.9, b: 24.6, d: (t, l) => sky('#0f2238', '#2f4e6e') + snow(t) + cloud(200, 1150, 1.4, '#c9d6e2', .5) + cloud(760, 1220, 1.6, '#c9d6e2', .5) +
   (l < 8 ? diver(480 + Math.cos(t * 1.6) * 200, 720 + Math.sin(t * 1.6) * 90, .82, 1, t, Math.cos(t * 1.6) * 12) +
       pop(t, 13.0, therm(0, 0, .9, .1) + label('−50°C', 0, -330, 52, C.blue, C.cream), 830, 1120) +
       pop(t, 15.6, label('OSMONDA AYLANIB YURIBDI', 0, 0, 38, C.cream, C.teal), 480, 140) +
       (l > 6 ? pop(t, 18.9, label('KEYIN INTERVYU BERDI', 0, 0, 36, C.gold, C.ink), 480, 240) : '')
     : lightBeam(480, .25 + .1 * Math.sin(t * 3)) + diver(480, 860 + Math.sin(t * 2) * 10, 1.0, 1, t, Math.sin(t * 2) * 3) +
       pop(t, 21.0, bubble(0, 0, '""Meni qutqargin!""', 0, 44, C.cream, C.ink, 1), 480, 1060) +
       pop(t, 22.7, label('XUDOGA DUO QILDIM', 0, 0, 44, C.gold, C.ink), 480, 1200) + sparkles(t, [[180, 420], [800, 380], [720, 560]])) },
 // chute collapses, falls like a stone
 { a: 27.0, b: 34.6, d: (t, l) => sky('#1d3550', '#6d8aa3') + speedLines(t) +
   diver(480 + Math.sin(t * 30) * 6, 760, .9, lerp(1, 0, ease(prog(t, 27.4, .8))), t, Math.sin(t * 12) * 8) +
   pop(t, 27.5, label('PARAŞUT YOPILDI', 0, 0, 48, C.red, C.cream), 480, 140) +
   (l > 2 ? pop(t, 29.1, label('TOŞDEK TUŞA BOŞLADIM', 0, 0, 40, C.cream, C.ink), 480, 250) : '') +
   (l > 5.5 ? pop(t, 32.8, bigX(0, 0, .8), 780, 1060) + pop(t, 33.0, label('HEÇ IMKON YÖQ', 0, 0, 40, C.red, C.cream), 480, 1200) : '') },
 // ground approaches, chute reopens, safe landing
 { a: 34.6, b: 43.2, d: (t, l) => { const gy = lerp(1500, 1120, ease(prog(t, 34.6, 6))); const op = ease(prog(t, 38.4, .7)); const dy = lerp(700, 1090, ease(prog(t, 39.2, 2.2)));
   return sky('#9fc7d8', '#EAD9B5') + (l < 3.8 ? speedLines(t) : '') + `<rect y="${gy}" width="960" height="400" fill="#6E8B4E"/><rect y="${gy}" width="960" height="14" fill="#7E9B5A"/>` +
   `<rect x="680" y="${gy - 200}" width="30" height="200" fill="#6b4a2a"/><circle cx="695" cy="${gy - 230}" r="90" fill="#5c7a40"/>` +
   diver(470, l < 4.6 ? 700 : Math.min(dy, gy - 30), .9, l < 3.8 ? 0 : op, t, l < 3.8 ? Math.sin(t * 12) * 8 : Math.sin(t * 2) * 3) +
   pop(t, 34.7, label('YERGA OZGINA QOLGANDA…', 0, 0, 38, C.cream, C.ink), 480, 140) +
   (l > 4 ? pop(t, 38.7, label('YANA OÇILIB KETDI!', 0, 0, 50, C.gold, C.ink), 480, 250) : '') +
   (l > 6.2 ? pop(t, 40.9, label('ESON-OMON TUŞDI', 0, 0, 44, C.teal, C.cream), 480, 360) + sparkles(t, [[200, 520], [760, 480], [300, 760]]) : ''); } },
 // muztar: anyone in despair
 { a: 43.2, b: 52.8, d: (t, l) => night() +
   (l < 4.4 ? `<circle cx="480" cy="760" r="${260 + 10 * Math.sin(t * 3)}" fill="#0b1a1f" opacity=".6"/>` + person(480, 1150, { s: .95, face: 1, t, coat: '#5E5A55', cap: false, arm: 'head' }) +
       pop(t, 43.3, label('MUZTAR HOLAT', 0, 0, 52, C.gold, C.ink), 480, 180) + pop(t, 44.4, label('ÇORASIZ QOLGAN ODAM', 0, 0, 36, C.cream, C.teal), 480, 290)
     : card(480, 300, 820, ['""Muztar duo qilganda', 'uni kim ijobat qiladi?""'], 46, t, 47.7) + txt('Naml surasi, 62-oyat', 480, 470, 30, C.cream, 700, 'middle', 'Inter') +
       person(300, 1180, { s: .8, face: 1, t, coat: C.teal, arm: 'pray' }) + person(660, 1180, { s: .8, face: -1, t, coat: C.redD, cap: false, arm: 'pray' }) +
       lightBeam(300, .18) + lightBeam(660, .18) +
       (l > 6 ? pop(t, 49.3, label('MUSULMON', 0, 0, 32, C.teal, C.cream), 300, 1230) + pop(t, 49.6, label('KOFIR', 0, 0, 32, C.redD, C.cream), 660, 1230) + pop(t, 50.2, label('FARQI YÖQ', 0, 0, 48, C.gold, C.ink), 480, 640) : '')) },
 { a: 52.8, b: 64.3, d: (t, l) => night() + lightBeam(480, .2 + .1 * Math.sin(t * 2.5)) +
   (l < 6.4 ? person(480, 1200, { s: 1.05, face: 1, t, coat: C.redD, cap: false, arm: 'up' }) + `<g opacity="${.5 + .4 * Math.sin(t * 4)}">${heart(480, 800, .9, C.gold)}</g>` +
       pop(t, 52.9, label('HATTO KOFIR HAM', 0, 0, 40, C.cream, C.teal), 480, 170) + pop(t, 54.0, label('ALLOH BORLIGINI BILADI', 0, 0, 40, C.gold, C.ink), 480, 280) +
       (l > 3.6 ? pop(t, 56.5, label('XOLIS DUO', 0, 0, 52, C.cream, C.teal), 480, 420) : '')
     : [0, 1, 2].map(i => `<path transform="translate(${200 + i * 280},${1100})" d="M0,0 Q-40,-60 0,-150 Q40,-60 0,0Z" fill="#3c5560"/>`).join('') +
       pop(t, 59.3, label('ÇORASIZLIK', 0, 0, 60, C.red, C.cream), 480, 300) + person(480, 1220, { s: .9, face: 1, t, coat: '#5E5A55', cap: false, arm: 'pray' }) +
       pop(t, 61.0, txt('?', 0, 0, 160, C.gold), 480, 620)) },
 // rope of causes, then nothing left but Allah, Ikrima intro
 { a: 73.0, b: 90.6, d: (t, l) => (l < 4.6 ? sky('#F4E6CA', '#E2C79A') + ground(1100) + rope(560, t, 900) + pop(t, 73.1, label('SABAB ARQONI', 0, 0, 44, C.gold, C.ink), 560, 980) +
       person(340, 1240, { s: 1, face: 1, t, coat: C.teal, arm: 'pray' }) + pop(t, 74.2, bubble(0, 0, '""Nega uşlamading?""', 0, 40, C.cream, C.teal, 1), 480, 200)
     : l < 12 ? night() + person(480, 1200, { s: .95, face: 1, t, coat: '#5E5A55', cap: false, arm: 'head' }) +
       pop(t, 77.7, label('MUZTAR HOLATDA', 0, 0, 44, C.gold, C.ink), 480, 150) +
       ['KUÇ', 'QUVVAT', 'OBRÖ', 'MOL-MULK', 'BOLA-ÇAQA'].map((w, i) => { const a = 80.9 + i * .85; const x = [210, 750, 200, 760, 480][i], y = [330, 330, 560, 560, 760][i];
         return pop(t, a, label(w, 0, 0, 40, C.cream, C.ink), x, y) + (t > a + .4 ? `<g transform="translate(${x},${y - 14}) scale(.45)">${bigX(0, 0, 1)}</g>` : ''); }).join('')
     : night() + lightBeam(480, .35 + .1 * Math.sin(t * 3)) + person(480, 1220, { s: 1, face: 1, t, coat: C.teal, arm: 'pray' }) +
       pop(t, 85.0, label('FAQAT ALLOH YORDAM BERADI', 0, 0, 38, C.gold, C.ink), 480, 170) + sparkles(t, [[220, 420], [740, 400], [480, 300]]) +
       (l > 14.5 ? pop(t, 87.6, label('IKRIMA IBN ABU JAHL', 0, 0, 40, C.cream, C.redD), 480, 300) : '')) },
 // flight, ship, storm, captain
 { a: 96.0, b: 104.8, d: (t, l) => { const st = ease(prog(t, 98.2, 1)); const rk = Math.sin(t * 2.2) * (4 + 10 * st);
   return sky(st > .5 ? '#3a4a55' : '#BFE0EA', st > .5 ? '#6b7d88' : '#EAD9B5') + `<rect width="960" height="1280" fill="#2a3640" opacity="${st * .5}"/>` +
   (st > .3 ? cloud(220, 260, 1.6, '#4d5962', .95) + cloud(740, 220, 1.5, '#5d6a74', .95) + (Math.sin(t * 5) > .7 ? bolt(640, 300, .8) : '') : sun(780, 240, 70)) +
   `<g transform="rotate(${rk},480,1000)">${ship(480, 1000, 1, 0)}${person(380, 940, { s: .55, face: 1, t, coat: C.redD, cap: false, turban: '#E9E4D6' })}${person(600, 940, { s: .55, face: -1, t, coat: C.tealD, robe: true, turban: true, beard: '#3a2a20', arm: l > 3.6 ? 'up' : 'down' })}</g>` +
   sea(1040, t, C.tealD, 14 + 40 * st) + sea(1110, t + 1, C.teal, 10 + 30 * st) +
   pop(t, 96.2, label('KEMAGA ÖTIRADI', 0, 0, 44, C.cream, C.teal), 480, 140) +
   (l > 2.3 ? pop(t, 98.4, label('TÖLQIN!', 0, 0, 60, C.red, C.cream), 480, 250) : '') +
   (l > 5.8 ? pop(t, 101.9, bubble(0, 0, '""Bizni faqat Alloh qutqaradi!""', 0, 34, C.cream, C.ink, 1), 520, 400) + pop(t, 101.0, label('KAPITAN', 0, 0, 30, C.gold, C.ink), 660, 1180) : ''); } },
 { a: 104.8, b: 110.4, d: (t, l) => night() + [0, 1, 2].map(i => idol(240 + i * 240, 1100, .9 + (i == 1) * .2)).join('') +
   pop(t, 104.9, label('BUTLAR EMAS', 0, 0, 52, C.red, C.cream), 480, 200) + [0, 1, 2].map(i => pop(t, 105.6 + i * .3, bigX(0, 0, .6), 240 + i * 240, 900)).join('') +
   (l > 3.8 ? lightBeam(480, .3) + pop(t, 108.9, label('ENG KATTASI QUTQARADI', 0, 0, 40, C.gold, C.ink), 480, 330) : '') },
 // Ikrima's vow, shore, repentance
 { a: 110.4, b: 121.2, d: (t, l) => { const calm = ease(prog(t, 115.8, 1.5)); const sx = lerp(480, 300, ease(prog(t, 115.8, 2)));
   return (l < 7 ? sky(calm > .5 ? '#BFE0EA' : '#3a4a55', calm > .5 ? '#EAD9B5' : '#6b7d88') + (calm < .5 ? cloud(240, 260, 1.5, '#4d5962', .9) : sun(780, 220, 70)) +
       `<g transform="rotate(${Math.sin(t * 2) * (12 * (1 - calm) + 2)},${sx},1000)">${ship(sx, 1000, 1)}${person(sx - 60, 940, { s: .6, face: 1, t, coat: C.redD, cap: false, turban: '#E9E4D6', arm: 'pray' })}</g>` +
       (calm > 0 ? `<path d="M${lerp(1100, 700, calm)},1280 L${lerp(1100, 700, calm)},1020 Q${lerp(1200, 800, calm)},980 1000,990 L1000,1280Z" fill="#C9A46A"/>` : '') +
       sea(1040, t, C.tealD, 14 + 30 * (1 - calm)) +
       pop(t, 110.5, bubble(0, 0, '""Agar Alloh qutqarsa…""', 0, 38, C.cream, C.redD, -1), 440, 300) +
       (l > 2.9 ? pop(t, 113.3, label('HAQ FAQAT ŞU', 0, 0, 44, C.gold, C.ink), 480, 160) : '') +
       (l > 5.9 ? pop(t, 116.4, label('SOĞ-OMON QURUQLIKKA', 0, 0, 38, C.teal, C.cream), 480, 440) : '')
     : sky('#F2DEB4', '#D7B37A') + mosqueSil(760, 1060, .8, '#8A8370') + ground(1060) + lightBeam(760, .25) +
       person(lerp(160, 440, ease(prog(t, 117.4, 2.2))), 1220, { s: .95, face: 1, t, coat: C.redD, cap: false, turban: '#E9E4D6', walk: t < 119.6 ? t * 9 : undefined, arm: t > 119.6 ? 'pray' : undefined }) +
       pop(t, 117.6, label('KEÇIRIM SÖRAB', 0, 0, 44, C.cream, C.teal), 480, 180) + pop(t, 119.6, label('TAVBA', 0, 0, 80, C.gold, C.ink), 480, 360) + sparkles(t, [[640, 560], [880, 520], [760, 440]])); } },
];
// clip start trimmed by 1.25s source (=1.0s output): shift all scenes
SCENES.forEach(s => { const d = s.d; s.a -= 1; s.b -= 1; s.d = (t, l) => d(t + 1, l); });
