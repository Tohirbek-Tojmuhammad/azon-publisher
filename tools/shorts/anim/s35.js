// Short 35 — Koʼpligiga ishonganlar (Siyrat 5-qism, Hunayn, src 3893.95–3996.45, 82.0s)
const SPEAKER = [[0, 4.1], [13.2, 16.5]];
const soldier = (x, y, s, c, sp = '#cfd4d6') => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-9" y="-30" width="18" height="30" rx="5" fill="${c}"/><circle cx="0" cy="-38" r="9" fill="${c}"/><path d="M12,-58 L12,0" stroke="${sp}" stroke-width="3"/></g>`;
const valley = () => sky('#E9D7B0', '#CDB083') + `<path d="M0,420 L170,300 L330,520 L380,1280 L0,1280Z" fill="#8f6f4c"/><path d="M960,380 L800,280 L640,520 L580,1280 L960,1280Z" fill="#8f6f4c"/>
  <path d="M0,560 L120,470 L260,640 L330,1280 L0,1280Z" fill="#7a5c3d"/><path d="M960,560 L840,470 L700,640 L630,1280 L960,1280Z" fill="#7a5c3d"/><rect x="330" y="900" width="300" height="380" fill="#C9A46A"/>`;
const HID = [[90, 560], [170, 500], [250, 620], [130, 690], [800, 540], [880, 600], [730, 640], [850, 700], [210, 760], [760, 760]];
const arrowRain = (t, a) => { if (t < a) return ''; let s = ''; for (let i = 0; i < 26; i++) { const ph = ((t - a) * 1.6 + i * .137) % 1, x = 340 + ((i * 97) % 280), y = 700 + ph * 520;
  s += `<path d="M${x},${y} l18,40" stroke="#3a2a1a" stroke-width="4" opacity="${1 - ph * .5}"/>`; } return s; };
const coin = (x, y, t) => `<g transform="translate(${x},${y + Math.sin(t * 3 + x) * 8})"><circle r="34" fill="${C.gold}"/><circle r="24" fill="none" stroke="${C.goldD}" stroke-width="5"/></g>`;
const ripple = (x, y, t) => [0, 1, 2].map(i => { const p = ((t * .9 + i / 3) % 1); return `<circle cx="${x}" cy="${y}" r="${60 + p * 300}" fill="none" stroke="${C.cream}" stroke-width="6" opacity="${(1 - p) * .7}"/>`; }).join('');
const SCENES = [
 { a: 4.1, b: 13.2, d: (t, l) => darkBg('#2f4a52', '#173037') +
   Array.from({ length: 96 }, (_, i) => pop(t, 4.2 + (i % 12) * .02 + Math.floor(i / 12) * .05, soldier(0, 0, .85, C.teal), 90 + (i % 12) * 70, 640 + Math.floor(i / 12) * 62, 1, .2)).join('') +
   pop(t, 4.2, `<rect x="-260" y="-80" width="520" height="160" rx="20" fill="${C.cream}"/>${txt('12 000', 0, 32, 100, C.teal)}`, 480, 200) +
   (t > 5.0 ? pop(t, 5.1, bubble(0, 0, '"Hech qaçon mağlub bölmaymiz!"', 0, 36, C.gold, C.ink, 1), 480, 380) : '') +
   (t > 8.3 ? pop(t, 8.4, label('SONIGA SUYANDILAR', 0, 0, 46, C.red, C.cream), 480, 520) : '') +
   (t > 11.4 ? pop(t, 11.5, label('BU GAP YOQARMIDI?', 0, 0, 42, C.cream, C.ink), 480, 1180) : '') },
 { a: 16.5, b: 30.4, d: (t, l) => { const inn = ease(prog(t, 16.6, 9));
   return valley() + Array.from({ length: 18 }, (_, i) => soldier(400 + (i % 6) * 32, 1250 - inn * 220 + Math.floor(i / 6) * 40, .8, C.teal)).join('') +
     (t > 24.9 ? HID.map(([x, y], i) => pop(t, 25.0 + i * .08, soldier(0, 0, .9, '#7b2e2e'), x, y)).join('') : '') +
     pop(t, 16.6, label('HUNAYN VODIYSI', 0, 0, 50, C.teal, C.cream), 480, 170) +
     (t > 23.5 ? stamp(480, 330, 'TUZOQ', t, 23.55, -8) : '') +
     (t > 26.6 ? pop(t, 26.7, label('TÖSATDAN HUJUM', 0, 0, 48, C.red, C.cream), 480, 470) : '');
 } },
 { a: 30.4, b: 42.8, d: (t, l) => { const sc = ease(prog(t, 34.3, 2.5));
   return valley() + HID.map(([x, y]) => soldier(x, y, .9, '#7b2e2e')).join('') + arrowRain(t, 30.4) +
     Array.from({ length: 18 }, (_, i) => { const ang = (i / 18) * Math.PI * 2; return soldier(400 + (i % 6) * 32 + Math.cos(ang) * sc * 260, 1030 + Math.floor(i / 6) * 40 + Math.sin(ang) * sc * 120, .8, C.teal); }).join('') +
     pop(t, 30.5, label('ÖQLAR YOMĞIRDEK YOĞDI', 0, 0, 42, C.cream, C.ink), 480, 170) +
     (t > 32.3 ? pop(t, 32.4, label('PAROKANDALIK', 0, 0, 52, C.red, C.cream), 480, 290) : '') +
     (t > 34.3 ? pop(t, 34.4, label('HAR TOMONGA QOÇDILAR', 0, 0, 40, C.gold, C.ink), 480, 410) : '');
 } },
 { a: 42.8, b: 62.4, d: (t, l) => darkBg('#3a2a26', '#1a1210') +
   (t < 50.3 ? [[260, 760], [400, 700], [560, 740], [700, 690], [330, 880], [620, 860]].map(([x, y], i) => pop(t, 43.0 + i * .15, coin(0, 0, t), x, y)).join('') +
     pop(t, 42.9, label('ĞANIMAT ILINJIDA ÇIQQANLAR', 0, 0, 40, C.gold, C.ink), 480, 180) +
     (t > 45.1 ? pop(t, 45.2, bubble(0, 0, '"Ğanimat olamiz!"', 0, 40, C.cream, C.ink, 1), 480, 340) : '') +
     (t > 48.8 ? pop(t, 48.9, label('ULAR MUSULMON EMAS EDI', 0, 0, 38, C.red, C.cream), 480, 1080) : '') :
     pop(t, 50.4, label('MASXARALI GAPLAR TARQALDI', 0, 0, 40, C.red, C.cream), 480, 180) +
     [0, 1, 2, 3].map(i => pop(t, 50.8 + i * .4, person(0, 0, { s: .6, face: i % 2 ? -1 : 1, t, coat: ['#5E5A55', '#6b6157', '#4A5560', '#5b4a3a'][i], turban: '#2a2a2a' }), 180 + i * 200, 1240)).join('') +
     (t > 58.5 ? pop(t, 58.6, bubble(0, 0, '"Endi qirilib ketadi!"', 0, 40, C.cream, C.ink, -1), 480, 520) : '')) },
 { a: 62.4, b: 71.8, d: (t, l) => darkBg('#2f4a52', '#173037') + (t > 67.1 ? ripple(480, 760, t) : '') +
   pop(t, 62.5, label('LEKIN…', 0, 0, 48, C.cream, C.ink), 480, 180) +
   (t > 64.2 ? pop(t, 64.3, `<rect x="-300" y="-70" width="600" height="140" rx="18" fill="${C.cream}"/>${txt('ABBOS', 0, 10, 56, C.teal)}${txt('ROZIYALLOHU ANHU · AMAKILARI', 0, 50, 24, C.goldD, 800, 'middle', 'Inter')}`, 480, 360) : '') +
   (t > 67.1 ? pop(t, 67.2, bubble(0, 0, '"Abbos, çaqiring!"', 0, 46, C.gold, C.ink, 1), 480, 560) : '') +
   (t > 69.0 ? pop(t, 69.1, label('OVOZLARI BALAND EDI', 0, 0, 44, C.teal, C.cream), 480, 1060) : '') },
 { a: 71.8, b: 82.1, d: (t, l) => { const reg = ease(prog(t, 71.9, 2.5)), flee = ease(prog(t, 79.4, 2.4));
   return valley() + Array.from({ length: 18 }, (_, i) => { const ang = (i / 18) * Math.PI * 2;
       return soldier(lerp(400 + (i % 6) * 32 + Math.cos(ang) * 260, 330 + (i % 6) * 60, reg), lerp(1030 + Math.floor(i / 6) * 40 + Math.sin(ang) * 120, 1060 + Math.floor(i / 6) * 50, reg), .9, C.teal); }).join('') +
     HID.map(([x, y], i) => { const d = [[-1, -1], [1, -1], [0, -1.4]][i % 3]; return soldier(x + d[0] * flee * 500, y + d[1] * flee * 300, .9, '#7b2e2e'); }).join('') +
     pop(t, 71.9, label('SAFLAR YANA TÖPLANDI', 0, 0, 44, C.teal, C.cream), 480, 170) +
     (t > 77.0 ? pop(t, 77.1, label('QATTIQ JANG', 0, 0, 48, C.gold, C.ink), 480, 290) : '') +
     (t > 79.3 ? pop(t, 79.4, label('MUŞRIKLAR UÇ TOMONGA QOÇDI', 0, 0, 38, C.red, C.cream), 480, 410) : '');
 } },
];
