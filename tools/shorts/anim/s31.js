// Short 31 — Seni mendan kim qutqaradi? (Siyrat 5-qism, Zotur-riqo', src 1999.65–2086.45, 69.44s)
const SPEAKER = [[0, 4.0], [46.6, 50.5], [59.5, 63.8]];
const palm = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,0 Q-30,-200 10,-420 L30,-420 Q0,-200 14,0Z" fill="#7a5233"/>
  ${[[-160, -40], [-120, 30], [-40, -70], [60, -70], [130, 20], [170, -40]].map(([dx, dy]) => `<path d="M20,-420 Q${dx / 2},${-480 + dy / 2} ${dx},${-400 + dy} Q${dx / 2},${-440 + dy} 20,-410Z" fill="#4E7A45"/>`).join('')}</g>`;
const desert = () => sky('#F6E3BC', '#E8C88E') + `<rect y="1040" width="960" height="240" fill="#D8B27A"/><path d="M0,1040 Q240,1000 480,1040 T960,1030" fill="#CFA56A"/>`;
const sword2 = (x, y, rot, s = 1) => sword(x, y, s, rot);
const bedouin = (x, y, s, t, o = {}) => person(x, y, Object.assign({ s, face: -1, t, coat: '#6b5040', turban: '#d8cbb0', beard: '#2a2018', robe: true }, o));
const SCENES = [
 { a: 4.0, b: 8.8, d: (t, l) => desert() + palm(300, 1060, 1.3) + palm(720, 1080, 1.0) + `<ellipse cx="300" cy="1060" rx="240" ry="40" fill="#000" opacity=".12"/>` +
   sword2(380, 700, 15, .8) + sparkles(t, [[420, 600]]) +
   pop(t, 4.1, label('ZOTUR-RIQOʼ', 0, 0, 56, C.teal, C.cream), 480, 170) + pop(t, 4.6, label('DAM OLIŞ PAYTI', 0, 0, 40, C.cream, C.ink), 480, 290) },
 { a: 8.8, b: 24.6, d: (t, l) => { const w = ease(prog(t, 8.9, 2.6)), up = ease(prog(t, 12.2, .8));
   return desert() + palm(300, 1060, 1.3) + palm(720, 1080, 1.0) +
     (t < 12.2 ? sword2(380, 700, 15, .8) : '') +
     bedouin(lerp(1050, 560, w), 1240, .9, t, { walk: w < 1 ? t * 7 : undefined, arm: t > 12.2 ? 'up' : 'down' }) +
     (t >= 12.2 ? sword2(lerp(380, 520, up), lerp(700, 760, up), lerp(15, -30, up), .9) : '') +
     pop(t, 8.9, label('BIR ARABIY KELDI', 0, 0, 44, C.red, C.cream), 480, 170) +
     (t > 15.7 ? pop(t, 15.8, bubble(0, 0, '"Seni mendan kim qutqaradi?"', 0, 38, C.cream, C.ink, -1), 480, 330) : '') +
     (t > 18.3 ? pop(t, 18.4, label('PAYĞAMBARIMIZ XOTIRJAM', 0, 0, 36, C.teal, C.cream), 480, 470) : '');
 } },
 { a: 24.6, b: 37.5, d: (t, l) => { const fall = ease(prog(t, 28.8, .7));
   return darkBg('#2f4a52', '#173037') + lightBeam(480, .22) +
     pop(t, 24.7, txt('"ALLOH!"', 0, 0, 130, C.gold, 900), 480, 380) +
     bedouin(600, 1240, .9, t, { arm: t < 28.8 ? 'up' : 'down' }) +
     sword2(lerp(560, 430, fall), lerp(760, 1180, fall), lerp(-30, 90, fall), .9) +
     (t > 28.9 ? pop(t, 29.0, label('QILIÇ QÖLIDAN TUŞDI', 0, 0, 36, C.cream, C.ink), 480, 520) : '') +
     (t > 32.7 ? pop(t, 32.8, bubble(0, 0, '"Endi seni kim qutqaradi?"', 0, 36, C.gold, C.ink, 1), 400, 660) : '') +
     (t > 35.5 ? pop(t, 35.6, bubble(0, 0, '"Heç kim…"', 0, 40, C.cream, C.ink, -1), 640, 800) : '');
 } },
 { a: 37.5, b: 46.6, d: (t, l) => darkBg('#2f4a52', '#173037') + bedouin(480, 1240, .95, t, { face: 1 }) +
   pop(t, 37.6, label('ISLOMGA DAʼVAT QILDILAR', 0, 0, 40, C.teal, C.cream), 480, 170) +
   (t > 41.5 ? pop(t, 41.6, bubble(0, 0, '"Musulmon bölmayman,', 0, 34, C.cream, C.ink, -1), 480, 330) + pop(t, 42.4, bubble(0, 0, 'lekin sizga qarşi urushmayman"', 0, 34, C.cream, C.ink, -1), 480, 470) : '') +
   (t > 45.4 ? pop(t, 45.5, label('QÖYIB YUBORDILAR', 0, 0, 44, C.gold, C.ink), 480, 620) : '') },
 { a: 50.5, b: 59.5, d: (t, l) => darkBg('#2f4a52', '#173037') + heart(480, 720, 4.2) + sparkles(t, [[300, 640], [660, 640], [480, 960]]) +
   pop(t, 50.6, label('OLIYJANOBLIK', 0, 0, 56, C.gold, C.ink), 480, 180) +
   (t > 53.4 ? pop(t, 53.5, label('GÖZAL MUOMALA', 0, 0, 44, C.teal, C.cream), 480, 310) : '') +
   (t > 56.3 ? pop(t, 56.4, label('MAJBURLAMADILAR', 0, 0, 44, C.red, C.cream), 480, 1080) : '') },
 { a: 63.8, b: 69.5, d: (t, l) => desert() + `<path d="M120,1040 L240,880 L360,1040Z M600,1040 L720,860 L840,1040Z" fill="#8a5a3a"/>` +
   bedouin(300, 1240, .85, t, { face: 1 }) + [0, 1, 2].map(i => bedouin(560 + i * 130, 1240, .62, t, { coat: ['#5E5A55', '#6b6157', '#4A5560'][i] })).join('') +
   pop(t, 63.9, label('QAVMIGA QAYTIB AYTDI:', 0, 0, 40, C.cream, C.ink), 480, 180) +
   (t > 66.3 ? pop(t, 66.4, bubble(0, 0, '"Odamlarning eng yaxşisi', 0, 34, C.gold, C.ink, 1), 420, 360) + pop(t, 66.9, bubble(0, 0, 'oldidan keldim!"', 0, 34, C.gold, C.ink, 1), 420, 480) : '') },
];
