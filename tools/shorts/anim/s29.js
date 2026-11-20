// Short 29 — Otdan tez yugurgan sahoba (Siyrat 5-qism, G'oba g'azoti, src 918.82–1041.40, 98.06s)
const SPEAKER = [[0, 3.5], [16.7, 19.6], [48.3, 52.3], [86.0, 90.0], [95.5, 98.1]];
const bush = (x, y, s = 1, c = '#5E7F4A') => `<g transform="translate(${x},${y}) scale(${s})" fill="${c}"><circle cx="-40" cy="-30" r="45"/><circle cx="20" cy="-55" r="55"/><circle cx="60" cy="-20" r="40"/><rect x="-80" y="-20" width="170" height="20"/></g>`;
const camel = (x, y, s = 1, ph = 0, c = '#8B6A43') => `<g transform="translate(${x},${y}) scale(${s})" fill="${c}"><ellipse cx="0" cy="-120" rx="90" ry="45"/><ellipse cx="-10" cy="-160" rx="40" ry="35"/>
  <path d="M70,-130 Q120,-180 110,-230 L140,-235 Q150,-170 95,-115Z"/><ellipse cx="135" cy="-238" rx="28" ry="16"/>
  ${[-60, -30, 30, 60].map((lx, i) => `<rect x="${lx - 8}" y="-90" width="16" height="90" transform="rotate(${Math.sin(ph + i * 1.6) * 12},${lx},-90)"/>`).join('')}</g>`;
const uhud = () => `<path d="M0,900 L180,640 L330,760 L520,560 L720,740 L860,650 L960,760 L960,1000 L0,1000Z" fill="#B88C5E"/><path d="M180,640 L240,720 L120,720Z M520,560 L590,660 L450,660Z" fill="#CFA779" opacity=".7"/>`;
const runner = (x, y, s, t, coat = C.teal) => person(x, y, { s, face: 1, t, coat, turban: '#e8e0cc', beard: '#3a2a20', walk: t * 14 });
const arrowFly = (t, a, x1, y1, x2, y2) => { const k = prog(t, a, .5); if (k <= 0 || k >= 1) return ''; const x = lerp(x1, x2, k), y = lerp(y1, y2, k) - Math.sin(k * Math.PI) * 80;
  return `<g transform="translate(${x},${y}) rotate(${Math.atan2(y2 - y1, x2 - x1) * 57})"><path d="M-50,0 L40,0" stroke="#5b3a22" stroke-width="6"/><path d="M40,-10 L60,0 L40,10Z" fill="#888"/></g>`; };
const rid = (t, c) => person(0, 40, { s: .5, face: 1, t, coat: c, turban: c === C.teal ? '#e8e0cc' : '#2a2a2a' });
const SCENES = [
 { a: 3.5, b: 16.7, d: (t, l) => sky('#F4E6CA', '#E2C79A') + uhud() + `<rect y="980" width="960" height="300" fill="#C9A46A"/>` +
   [[90, 1040, 1.1], [260, 1010, .9], [430, 1060, 1.2], [620, 1020, 1], [800, 1050, 1.15], [180, 1150, 1.3], [700, 1160, 1.25]].map(([x, y, s], i) => pop(t, 3.6 + i * .2, bush(0, 0, s, i % 2 ? '#5E7F4A' : '#6E8F55'), x, y)).join('') +
   pop(t, 3.6, label('ĞOBA ĞAZOTI', 0, 0, 56, C.teal, C.cream), 480, 170) +
   (t > 8.4 ? pop(t, 8.5, label('ĞOBA — ÇAKALAKZOR, BUTAZOR', 0, 0, 34, C.cream, C.ink), 480, 290) : '') +
   (t > 11.0 ? pop(t, 11.1, label('UHUD TOĞI ETAGIDA', 0, 0, 38, C.gold, C.ink), 480, 400) : '') },
 { a: 19.6, b: 30.4, d: (t, l) => { const raid = ease(prog(t, 25.0, 3));
   return sky('#F4E6CA', '#E2C79A') + uhud() + `<rect y="980" width="960" height="300" fill="#C9A46A"/>` +
     [0, 1, 2].map(i => camel(lerp(260 + i * 200, 1100 + i * 200, raid * (t > 28 ? ease(prog(t, 28, 2.4)) : 0)), 1170, .9, t * 3 + i, ['#8B6A43', '#7a5c3a', '#9a7650'][i])).join('') +
     (t < 25.5 ? person(120, 1240, { s: .6, face: 1, t, coat: '#6b6157', turban: '#e8e0cc' }) : '') +
     pop(t, 19.7, label('MUSULMONLARNING TUYALARI', 0, 0, 36, C.cream, C.teal), 480, 170) +
     (t > 24.9 ? horse(lerp(-200, 380, raid), 1220, .8, t * 10, '#4a3527', rid(t, '#3a3a3a'), 1) + horse(lerp(-420, 160, raid), 1240, .75, t * 10 + 1, '#5b4433', rid(t, '#2f2f2f'), 1) +
       pop(t, 25.0, label('BOSQINÇILAR', 0, 0, 56, C.red, C.cream), 480, 300) : '') +
     (t > 28.0 ? pop(t, 28.1, label('TUYALARNI HAYDAB KETDI', 0, 0, 36, C.cream, C.ink), 480, 420) : '');
 } },
 { a: 30.4, b: 48.3, d: (t, l) => {
   if (t < 41.6) return darkBg('#2f4a52', '#173037') + runner(480, 1180, 1.1, t * .3) +
     pop(t, 32.6, `<rect x="-300" y="-70" width="600" height="140" rx="18" fill="${C.cream}"/>${txt('SALAMA IBN AKVA', 0, 10, 50, C.teal)}${txt('ROZIYALLOHU ANHU', 0, 50, 24, C.goldD, 800, 'middle', 'Inter')}`, 480, 260) +
     (t > 38.5 ? pop(t, 38.6, label('YUGURDAK SAHOBA', 0, 0, 52, C.gold, C.ink), 480, 450) : '');
   const k = (t - 41.6) / 6.7;
   return sky('#F4E6CA', '#E2C79A') + `<rect y="1000" width="960" height="280" fill="#C9A46A"/>` +
     `<g opacity=".5">${Array.from({ length: 6 }, (_, i) => `<path d="M${((i * 200 - t * 600) % 1100 + 1100) % 1100 - 100},${1060 + i % 3 * 40} h120" stroke="#fff" stroke-width="6"/>`).join('')}</g>` +
     horse(lerp(150, 520, k), 1200, .75, t * 12, '#6B4A33', null, 1) + runner(lerp(230, 720, k), 1210, .75, t, C.teal) +
     pop(t, 41.7, label('OTDAN HAM TEZ', 0, 0, 58, C.red, C.cream), 480, 200) +
     (t > 46.3 ? pop(t, 46.4, bubble(0, 0, '"VASABOHAH!"', 0, 52, C.gold, C.ink, 1), 560, 400) : '');
 } },
 { a: 52.3, b: 86.0, d: (t, l) => {
   if (t < 61.5) return sky('#F4E6CA', '#E2C79A') + `<rect y="1000" width="960" height="280" fill="#C9A46A"/>` + mosqueSil(780, 1000, 1, '#9C8F78') +
     pop(t, 52.4, label('MADINAGA XABAR YETDI', 0, 0, 40, C.cream, C.teal), 480, 180) +
     (t > 57.0 ? pop(t, 57.1, label('YORDAM YÖLGA ÇIQDI', 0, 0, 44, C.gold, C.ink), 480, 300) : '') +
     [0, 1, 2].map(i => horse(lerp(900, 300 - i * 160, ease(prog(t, 57.2, 4))), 1220, .65, t * 10 + i, ['#6B4A33', '#5b4433', '#7a5a3e'][i], rid(t, C.teal), -1)).join('');
   const hide = Math.sin(t * 2.4) > 0;
   return sky('#F4E6CA', '#E2C79A') + `<rect y="1000" width="960" height="280" fill="#C9A46A"/>` +
     (t < 79.9 ? [0, 1].map(i => horse(620 + i * 170 + Math.sin(t * 2 + i) * 10, 1220, .7, t * 9 + i, '#4a3527', rid(t, '#333'), 1)).join('') + camel(830, 1120, .6, t * 3) : '') +
     (t >= 79.9 ? [0, 1].map(i => horse(lerp(620 + i * 170, 1300 + i * 170, ease(prog(t, 80, 2))), 1220, .7, t * 12 + i, '#4a3527', rid(t, '#333'), 1)).join('') +
       [0, 1, 2].map(i => camel(560 + i * 150, 1140, .6, 0, '#8B6A43')).join('') : '') +
     `<rect x="${hide ? 175 : 245}" y="1000" width="0" height="0"/>` + runner(hide ? 190 : 300, 1230, .7, 0, C.teal) + bush(200, 1120, 1.6, '#5E7F4A') + `<rect x="190" y="930" width="26" height="200" fill="#6b4a2a"/><circle cx="203" cy="900" r="110" fill="#5E7F4A"/>` +
     arrowFly(t, 66.9, 320, 1090, 640, 1120) + arrowFly(t, 69.5, 320, 1090, 800, 1110) + arrowFly(t, 72.1, 320, 1090, 700, 1120) + arrowFly(t, 76.0, 320, 1090, 760, 1110) +
     pop(t, 61.6, label('SALAMA ORTIDAN QUVDI', 0, 0, 42, C.teal, C.cream), 480, 180) +
     (t > 66.7 ? pop(t, 66.8, label('DARAXT ORTIDAN ÖQ OTDI', 0, 0, 38, C.cream, C.ink), 480, 300) : '') +
     (t > 74.3 ? pop(t, 74.4, label('YORDAM KELGUNÇA USHLAB TURDI', 0, 0, 32, C.gold, C.ink), 480, 420) : '') +
     (t > 80.0 ? pop(t, 80.1, label('TUYALARNI TAŞLAB QOÇDILAR', 0, 0, 36, C.red, C.cream), 480, 540) : '');
 } },
 { a: 90.0, b: 95.5, d: (t, l) => darkBg('#2f4a52', '#173037') + runner(480, 1180, 1.1, t * .3) +
   pop(t, 90.1, `<rect x="-300" y="-70" width="600" height="140" rx="18" fill="${C.cream}"/>${txt('SALAMA IBN AKVA', 0, 10, 50, C.teal)}${txt('ROZIYALLOHU ANHU', 0, 50, 24, C.goldD, 800, 'middle', 'Inter')}`, 480, 260) +
   pop(t, 90.6, label('AJOYIB JASORAT', 0, 0, 52, C.gold, C.ink), 480, 450) + sparkles(t, [[200, 600], [760, 600], [480, 700]]) },
];
