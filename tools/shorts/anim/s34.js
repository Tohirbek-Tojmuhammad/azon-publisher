// Short 34 — 3000 qanday omon qoldi? (Siyrat 5-qism, Muʼta, Xolid ibn Valid hiylasi, src 2617.55–2732.50, 91.96s)
const SPEAKER = [[0, 4.4], [33.35, 37.4], [88.7, 92.0]];
const soldier = (x, y, s, c, sp = '#cfd4d6') => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-9" y="-30" width="18" height="30" rx="5" fill="${c}"/><circle cx="0" cy="-38" r="9" fill="${c}"/><path d="M12,-58 L12,0" stroke="${sp}" stroke-width="3"/></g>`;
const block = (x, y, name, col) => `<g transform="translate(${x},${y})"><rect x="-120" y="-80" width="240" height="160" rx="16" fill="${col}" opacity=".9"/>` +
  Array.from({ length: 12 }, (_, i) => `<circle cx="${-75 + (i % 4) * 50}" cy="${-45 + Math.floor(i / 4) * 34}" r="11" fill="${C.cream}" opacity=".85"/>`).join('') + txt(name, 0, 70, 30, C.cream) + `</g>`;
const POS = { OLD: [480, 470], ORQA: [480, 970], ONG: [790, 720], CHAP: [170, 720], ORTA: [480, 720] };
const mv = (t, a, p, q) => { const k = ease(prog(t, a, 1.2)); return [lerp(p[0], q[0], k), lerp(p[1], q[1], k)]; };
const dust = (x, y, t, s = 1) => `<g opacity=".55">${[0, 1, 2, 3].map(i => `<circle cx="${x - i * 60 * s}" cy="${y - 20 - i * 18 * s}" r="${(50 + i * 22 + 8 * Math.sin(t * 3 + i)) * s}" fill="#E8D3A8"/>`).join('')}</g>`;
const rid = (t, c) => person(0, 40, { s: .5, face: 1, t, coat: c, turban: '#e8e0cc' });
const brokenSword = (x, y, t, a, i) => { const p = prog(t, a, .5); if (p <= 0) return ''; const k = ease(prog(t, a + .25, .35));
  return `<g transform="translate(${x},${y})" opacity="${Math.min(1, p * 2)}"><g transform="rotate(${-k * 25}) translate(${-k * 14},${-k * 10})"><path d="M-6,-170 L0,-190 L6,-170 L6,-80 L-6,-80Z" fill="#D9DEE0"/></g>
    <path d="M-6,-80 L6,-80 L6,20 L-6,20Z" fill="#C9CED0"/><rect x="-34" y="20" width="68" height="12" rx="5" fill="${C.goldD}"/><rect x="-7" y="32" width="14" height="44" fill="#5b3a22"/>${k > 0 ? `<path d="M-14,-84 L14,-76" stroke="${C.red}" stroke-width="4"/>` : ''}</g>`; };
const SCENES = [
 { a: 4.4, b: 19.8, d: (t, l) => {
   const ong = t < 12.4 ? POS.ONG : mv(t, 12.4, POS.ONG, POS.CHAP), chap = t < 12.4 ? POS.CHAP : mv(t, 12.4, POS.CHAP, POS.ONG);
   const old = t < 15.7 ? POS.OLD : mv(t, 15.7, POS.OLD, POS.ORQA), orqa = t < 15.7 ? POS.ORQA : mv(t, 15.7, POS.ORQA, POS.OLD);
   return darkBg('#2f4a52', '#173037') +
     (t < 8.1 ? pop(t, 4.5, `<rect x="-330" y="-70" width="660" height="140" rx="18" fill="${C.cream}"/>${txt('XOLID IBN VALID', 0, 10, 52, C.teal)}${txt('ROZIYALLOHU ANHU · YANGI AMIR', 0, 50, 24, C.goldD, 800, 'middle', 'Inter')}`, 480, 520) +
       pop(t, 5.2, label('AJOYIB YÖL TUTDI', 0, 0, 48, C.gold, C.ink), 480, 760) :
       pop(t, 8.15, label('QÖŞIN TUZILIŞI', 0, 0, 44, C.gold, C.ink), 480, 170) +
       pop(t, 8.3, block(0, 0, 'OLD', C.teal), old[0], old[1]) + pop(t, 8.6, block(0, 0, 'ORQA', '#3d6b73'), orqa[0], orqa[1]) +
       pop(t, 8.9, block(0, 0, 'ÖNG', '#4f7f6a'), ong[0], ong[1]) + pop(t, 9.2, block(0, 0, 'ÇAP', '#7a6a4a'), chap[0], chap[1]) + pop(t, 9.5, block(0, 0, 'ÖRTA', '#5a5f66'), 480, 720) +
       (t > 12.3 ? pop(t, 12.35, label('JOYLARINI ALMAŞTIRDI', 0, 0, 40, C.red, C.cream), 480, 1130) : ''));
 } },
 { a: 19.8, b: 33.35, d: (t, l) => { const shake = t > 31.5 ? Math.sin(t * 40) * 4 : 0;
   return sky('#E9D7B0', '#CDB083') + `<rect y="900" width="960" height="380" fill="#B9925E"/>` +
     `<g transform="translate(${shake},0)">${Array.from({ length: 12 }, (_, i) => soldier(60 + (i % 4) * 60, 1010 + Math.floor(i / 4) * 70, 1.2, '#7b2e2e')).join('')}</g>` +
     Array.from({ length: 12 }, (_, i) => soldier(620 + (i % 4) * 70, 1010 + Math.floor(i / 4) * 70, 1.2, C.teal)).join('') +
     pop(t, 19.9, label('DUŞMAN QARAYDI…', 0, 0, 44, C.cream, C.ink), 480, 170) +
     (t > 21.0 ? [0, 1, 2].map(i => pop(t, 21.1 + i * .3, qmark(0, 0, .7, C.redD), 120 + i * 70, 880)).join('') : '') +
     (t > 25.3 ? pop(t, 25.4, label('YANGI-YANGI YUZLAR', 0, 0, 48, C.teal, C.cream), 480, 300) : '') +
     (t > 26.1 ? pop(t, 26.2, bubble(0, 0, '"Yana madad keldi!"', 0, 40, C.cream, C.ink, -1), 330, 470) : '') +
     (t > 31.4 ? pop(t, 31.5, label('QÖRQUV ORALADI', 0, 0, 52, C.red, C.cream), 480, 640) : '');
 } },
 { a: 37.4, b: 48.2, d: (t, l) => sky('#E9D7B0', '#CDB083') + `<rect y="980" width="960" height="300" fill="#B9925E"/>` +
   [0, 1, 2].map(i => { const x = ((t * 140 + i * 330) % 1300) - 170; return dust(x - 60, 1180, t, 1.1) + horse(x, 1210, .55, t * 11 + i, ['#6B4A33', '#5b4433', '#7a5a3e'][i], rid(t, C.teal), 1); }).join('') +
   pop(t, 37.5, label('ORQADA ÇANG KÖTARIŞ', 0, 0, 44, C.gold, C.ink), 480, 170) +
   (t > 42.2 ? pop(t, 42.3, label('UZOQDAN —', 0, 0, 40, C.cream, C.ink), 480, 300) + pop(t, 42.8, label('YANGI QÖŞIN KELAYOTGANDEK', 0, 0, 38, C.cream, C.teal), 480, 400) : '') },
 { a: 48.2, b: 63.1, d: (t, l) => { const back = ease(prog(t, 50.4, 7)), gone = ease(prog(t, 60.8, 2.2));
   return sky('#E9D7B0', '#CDB083') + `<rect y="900" width="960" height="380" fill="#B9925E"/>` +
     Array.from({ length: 12 }, (_, i) => soldier(320 - back * 230 + (i % 4) * 60, 1010 + Math.floor(i / 4) * 70, 1.15, C.teal)).join('') +
     Array.from({ length: 16 }, (_, i) => soldier(620 + gone * 500 + (i % 4) * 60, 1010 + Math.floor(i / 4) * 55, 1.05, '#7b2e2e')).join('') +
     (t > 50.3 ? `<g opacity="${1 - gone}"><path d="M330,880 L130,880" stroke="${C.cream}" stroke-width="12" stroke-linecap="round"/><path d="M150,850 L110,880 L150,910" stroke="${C.cream}" stroke-width="12" fill="none" stroke-linecap="round"/></g>` : '') +
     pop(t, 48.3, label('JANG QILA TURIB…', 0, 0, 44, C.cream, C.ink), 480, 170) +
     (t > 50.3 ? pop(t, 50.4, label('ASTA-ASTA ÇEKINIŞ', 0, 0, 48, C.teal, C.cream), 480, 290) : '') +
     (t > 57.9 ? pop(t, 58.0, bubble(0, 0, '"Tuzoq! Pistirma!"', 0, 42, C.cream, C.ink, 1), 640, 480) : '') +
     (t > 60.7 ? pop(t, 60.8, label('DUŞMAN HAM QAYTIB KETDI', 0, 0, 40, C.red, C.cream), 480, 640) : '');
 } },
 { a: 63.1, b: 78.2, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 63.2, label('3000  vs  100 000', 0, 0, 56, C.gold, C.ink), 480, 170) +
   (t < 70.0 ? Array.from({ length: 6 }, (_, i) => pop(t, 63.4, soldier(0, 0, 1.1, C.teal), 90 + (i % 3) * 40, 760 + Math.floor(i / 3) * 70)).join('') +
     Array.from({ length: 80 }, (_, i) => pop(t, 63.8 + (i % 10) * .03, soldier(0, 0, .9, '#a23b3b'), 340 + (i % 10) * 58, 620 + Math.floor(i / 10) * 66, 1, .2)).join('') : '') +
   (t > 67.0 ? pop(t, 67.1, bubble(0, 0, '"Qirilib ketmasmidi?"', 0, 40, C.cream, C.ink, 1), 480, 320) : '') +
   (t > 70.0 ? pop(t, 70.1, `<rect x="-330" y="-120" width="660" height="240" rx="24" fill="${C.cream}"/>${txt('MUSULMONLARDAN', 0, -40, 40, C.ink)}${txt('12 ŞAHID', 0, 70, 110, C.teal)}`, 480, 600) : '') +
   (t > 73.9 ? pop(t, 74.0, label('DUŞMANDAN — SON-SANOQSIZ', 0, 0, 40, C.red, C.cream), 480, 880) : '') },
 { a: 78.2, b: 88.7, d: (t, l) => darkBg('#3a2a26', '#1a1210') + lightBeam(480, .15) +
   pop(t, 78.3, `<rect x="-330" y="-70" width="660" height="140" rx="18" fill="${C.cream}"/>${txt('XOLID IBN VALID', 0, 10, 52, C.teal)}${txt('ROZIYALLOHU ANHU', 0, 50, 24, C.goldD, 800, 'middle', 'Inter')}`, 480, 220) +
   Array.from({ length: 7 }, (_, i) => brokenSword(150 + i * 110, 820 + (i % 2) * 40, t, 80.3 + i * .7, i)).join('') +
   (t > 80.2 ? pop(t, 80.3, label('QILIÇLARI SINIB KETAVERDI', 0, 0, 38, C.cream, C.ink), 480, 400) : '') +
   (t > 85.5 ? pop(t, 85.6, label('BIR JANGDA 7 TA QILIÇ', 0, 0, 50, C.gold, C.ink), 480, 1060) : '') },
];
