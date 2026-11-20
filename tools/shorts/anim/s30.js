// Short 30 — Bayroqni kimga beraman? (Siyrat 5-qism, Xaybar, src 1339.75–1436.05, 77.04s)
const SPEAKER = [[0, 4.0], [15.5, 19.0], [43.0, 46.5], [72.0, 77.1]];
const fort = (op = 1) => `<g opacity="${op}" fill="#9C8466"><rect x="160" y="560" width="640" height="460"/>${[160, 300, 440, 580, 720].map(x => `<rect x="${x}" y="520" width="80" height="60"/>`).join('')}
  <rect x="130" y="440" width="140" height="580"/><rect x="690" y="440" width="140" height="580"/><path d="M420,1020 L420,820 Q480,760 540,820 L540,1020Z" fill="#4a3a2a"/></g>`;
const flag = (x, y, s, t, c = C.teal) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-6" y="-300" width="12" height="320" fill="#5b3a22"/><path d="M6,-300 Q90,${-320 + 12 * Math.sin(t * 4)} 170,-290 L170,-170 Q90,${-190 + 12 * Math.sin(t * 4 + 1)} 6,-180Z" fill="${c}"/></g>`;
const warrior = (x, y, s, t, coat, o = {}) => person(x, y, Object.assign({ s, face: 1, t, coat, turban: '#5a4a3a', beard: '#2a2018', robe: true }, o));
const SCENES = [
 { a: 4.0, b: 15.5, d: (t, l) => sky('#E9D7B0', '#CDB083') + fort() + `<rect y="1020" width="960" height="260" fill="#8a7458"/>` +
   pop(t, 4.1, label('XAYBAR', 0, 0, 64, C.teal, C.cream), 480, 170) +
   warrior(620, 1240, 1.0, t, '#3a3a3a', { face: -1, turban: '#2a2a2a' }) + (t > 4.2 ? pop(t, 4.3, label('MARHAB', 0, 0, 40, C.red, C.cream), 620, 500) : '') +
   (t > 6.2 ? pop(t, 6.3, bubble(0, 0, '"Kim çiqadi menga?"', 0, 40, C.cream, C.ink, 1), 560, 320) : '') +
   (t > 8.2 ? pop(t, 8.3, label('YAKKAMA-YAKKA JANG', 0, 0, 34, C.gold, C.ink), 480, 420) : '') +
   (t > 10.3 ? warrior(300, 1240, .8, t, C.teal) : '') },
 { a: 19.0, b: 24.0, d: (t, l) => sky('#E9D7B0', '#CDB083') + fort(.6) + `<rect y="1020" width="960" height="260" fill="#8a7458"/>` +
   warrior(640, 1240, 1.0, t, '#3a3a3a', { face: -1, turban: '#2a2a2a' }) + `<circle cx="300" cy="900" r="${150 + 8 * Math.sin(t * 3)}" fill="#FFF3D0" opacity=".35"/>` + label('ALI (R.A.)', 300, 920, 44, C.teal, C.cream) +
   pop(t, 19.1, label('ALI (R.A.) ÇIQDI', 0, 0, 52, C.teal, C.cream), 480, 200) + (t > 21.5 ? stamp(480, 400, 'ĞALABA', t, 21.6, -8) : '') },
 { a: 24.0, b: 43.0, d: (t, l) => {
   if (t < 34.1) return darkBg('#2f4a52', '#173037') + flag(480, 1000, 1.6, t) +
     pop(t, 24.1, label('JANGDAN BIR KUN OLDIN', 0, 0, 40, C.cream, C.ink), 480, 180) +
     (t > 27.8 ? pop(t, 27.9, bubble(0, 0, '"Ertaga bayroqni…"', 0, 44, C.cream, C.ink, 1), 480, 330) : '') +
     (t > 30.4 ? pop(t, 30.5, label('BAYROQ = SARKARDALIK', 0, 0, 40, C.gold, C.ink), 480, 470) : '');
   return darkBg('#2f4a52', '#173037') + flag(420, 1200, 1.1, t) +
     card(480, 420, 820, ['Alloh va Rasulini sevadigan,', 'Alloh va Rasuli ham uni', 'sevadigan insonga beraman'], 40, t, 34.2) +
     (t > 38.9 ? pop(t, 39.0, label('UMAR (R.A.) HAM UMID QILDI', 0, 0, 36, C.teal, C.cream), 480, 700) : '');
 } },
 { a: 46.5, b: 72.0, d: (t, l) => {
   if (t < 56.9) return sky('#F4E6CA', '#E2C79A') + ground(1100) +
     [0, 1, 2, 3, 4].map(i => warrior(110 + i * 185, 1240, .6, t, ['#5E5A55', C.teal, '#6b6157', '#4A5560', '#5b4a3a'][i], { turban: '#e8e0cc' })).join('') +
     pop(t, 46.6, label('ŞUNDAY UNVON!', 0, 0, 50, C.gold, C.ink), 480, 180) +
     (t > 52.1 ? pop(t, 52.2, label('ERTASI KUNI', 0, 0, 40, C.cream, C.ink), 480, 300) + pop(t, 52.6, bubble(0, 0, '"Kim ekan?"', 0, 40, C.cream, C.ink, 1), 280, 520) + pop(t, 53.4, bubble(0, 0, '"Men bölsam-çi?"', 0, 38, C.cream, C.ink, -1), 660, 640) : '');
   return darkBg('#2f4a52', '#173037') + `<circle cx="480" cy="900" r="${170 + 8 * Math.sin(t * 3)}" fill="#FFF3D0" opacity=".25"/>` + label('ALI (R.A.)', 480, 920, 48, C.teal, C.cream) +
     pop(t, 57.0, bubble(0, 0, '"Ali qani?"', 0, 48, C.gold, C.ink, 1), 480, 220) +
     (t > 60.6 ? pop(t, 60.7, label('KÖZI OĞRIB YOTGAN EDI', 0, 0, 38, C.cream, C.ink), 480, 380) : '') +
     (t > 63.4 ? pop(t, 63.5, label('DARHOL TUZALDI', 0, 0, 52, C.teal, C.cream), 480, 500) + sparkles(t, [[400, 760], [560, 760], [480, 640]]) : '') +
     (t > 68.3 ? pop(t, 68.4, label('PAYĞAMBARLIK MÖʼJIZASI', 0, 0, 40, C.gold, C.ink), 480, 620) : '') +
     (t > 70.4 ? flag(600, 1180, .7, t) : '');
 } },
];
