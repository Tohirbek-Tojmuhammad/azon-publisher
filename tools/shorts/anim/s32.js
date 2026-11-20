// Short 32 — Dushmanga xat yozgan sahoba (Siyrat 5-qism, Hotib ibn Abu Balta'a, src 3139.45–3276.75, 109.84s)
const SPEAKER = [[0, 3.5], [13.5, 17.0], [58.6, 62.4], [90.5, 94.5], [105.5, 109.9]];
const letter = (x, y, s, t) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${Math.sin(t * 2) * 4})"><rect x="-110" y="-75" width="220" height="150" rx="8" fill="${C.cream}"/><path d="M-110,-75 L0,10 L110,-75" stroke="#c9b78f" stroke-width="6" fill="none"/><circle cx="0" cy="10" r="20" fill="${C.red}"/></g>`;
const mapBg = () => sky('#F4E6CA', '#E2C79A') + `<path d="M120,300 Q400,240 620,420 T860,980 L760,1180 Q500,1000 300,1080 T120,700Z" fill="#D9BF8E"/>`;
const city = (x, y, name, col) => `<g transform="translate(${x},${y})"><circle r="26" fill="${col}"/>${txt(name, 0, 70, 38, C.ink)}</g>`;
const rider = (t, c) => person(0, 40, { s: .5, face: 1, t, coat: c, turban: '#e8e0cc' });
const SCENES = [
 { a: 3.5, b: 13.5, d: (t, l) => { const k = ease(prog(t, 8.0, 4.5));
   return mapBg() + city(640, 420, 'MADINA', C.teal) + city(380, 1000, 'MAKKA', C.red) +
     `<path d="M640,420 Q720,720 380,1000" stroke="${C.ink}" stroke-width="5" stroke-dasharray="14 12" fill="none" opacity=".5"/>` +
     letter(lerp(640, 420, k), lerp(420, 960, k) - Math.sin(k * 3.14) * 80, .6, t) +
     pop(t, 3.6, `<rect x="-330" y="-70" width="660" height="140" rx="18" fill="${C.cream}"/>${txt('HOTIB IBN ABU BALTAʼA', 0, 10, 44, C.teal)}${txt('ROZIYALLOHU ANHU · SAHOBIY', 0, 50, 24, C.goldD, 800, 'middle', 'Inter')}`, 480, 180) +
     (t > 9.1 ? pop(t, 9.2, label('QURAYSHGA MAXFIY XAT', 0, 0, 40, C.red, C.cream), 480, 320) : ''); } },
 { a: 17.0, b: 40.0, d: (t, l) => {
   if (t < 24.6) return sky('#F4E6CA', '#E2C79A') + `<rect y="1040" width="960" height="240" fill="#C9A46A"/>` +
     [0, 1, 2].map(i => horse(lerp(-150 - i * 200, 700 - i * 200, ease(prog(t, 17.1, 5))), 1220 - i * 10, .62, t * 11 + i, ['#6B4A33', '#5b4433', '#7a5a3e'][i], rider(t, C.teal), 1)).join('') +
     pop(t, 17.6, label('UÇ SAHOBA JÖNATILDI', 0, 0, 44, C.teal, C.cream), 480, 180) +
     (t > 21.2 ? pop(t, 21.3, bubble(0, 0, '"Bir ayolda xat bor"', 0, 40, C.cream, C.ink, 1), 480, 330) : '');
   return sky('#F4E6CA', '#E2C79A') + `<rect y="1040" width="960" height="240" fill="#C9A46A"/>` +
     pop(t, 24.7, label('TOPDILAR', 0, 0, 52, C.gold, C.ink), 480, 180) +
     (t > 28.6 ? pop(t, 28.7, bubble(0, 0, '"Menda xat yöq"', 0, 40, C.cream, C.ink, -1), 480, 330) : '') +
     (t > 32.3 ? pop(t, 32.4, label('"XATNI ÇIQAR!"', 0, 0, 52, C.red, C.cream), 480, 470) : '') +
     (t > 37.2 ? pop(t, 37.3, letter(0, 0, 1.2, t), 480, 760) + pop(t, 37.6, label('SOÇI ORASIDAN ÇIQDI', 0, 0, 36, C.cream, C.ink), 480, 960) : '');
 } },
 { a: 40.0, b: 58.6, d: (t, l) => darkBg('#2f4a52', '#173037') + lightBeam(480, .18) + letter(480, 700, 1.6, t) +
   pop(t, 40.1, label('TÖĞRI PAYĞAMBARIMIZGA', 0, 0, 40, C.cream, C.ink), 480, 180) +
   (t > 41.5 ? pop(t, 41.6, label('ÖZLARI OÇIB KÖRMADILAR', 0, 0, 34, C.teal, C.cream), 480, 300) : '') +
   (t > 51.4 ? pop(t, 51.5, label('MAKKA YURIŞI FOŞ BÖLAYOZDI', 0, 0, 34, C.red, C.cream), 480, 960) : '') +
   (t > 56.0 ? pop(t, 56.1, label('ŞOŞIB HUKM ÇIQARMADILAR', 0, 0, 36, C.gold, C.ink), 480, 1080) : '') },
 { a: 62.4, b: 90.5, d: (t, l) => {
   if (t < 81.8) return darkBg('#2f4a52', '#173037') +
     pop(t, 62.5, label('HOTIBNING JAVOBI', 0, 0, 44, C.gold, C.ink), 480, 170) +
     card(480, 400, 820, ['Hammaning Makkada', 'himoyachisi bor'], 40, t, 63.0) +
     (t > 69.6 ? card(480, 640, 820, ['Mening bola-çaqam Makkada,', 'himoya qiladigan yöq'], 40, t, 69.7) : '') +
     (t > 77.1 ? pop(t, 77.2, label('KOFIR BÖLGANIM YÖQ', 0, 0, 46, C.teal, C.cream), 480, 900) : '');
   return darkBg('#3a2a26', '#1a1210') +
     pop(t, 81.9, `<rect x="-200" y="-60" width="400" height="120" rx="18" fill="${C.cream}"/>${txt('UMAR (R.A.)', 0, 16, 50, C.redD)}`, 480, 300) +
     (t > 83.1 ? stamp(480, 560, 'JAHLI ÇIQDI', t, 83.2, -6) : '') +
     (t > 84.5 ? pop(t, 84.6, bubble(0, 0, '"Ruxsat bering, ey Rasululloh!"', 0, 36, C.cream, C.ink, 1), 480, 800) : '');
 } },
 { a: 94.5, b: 105.5, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1100) + sparkles(t, [[200, 600], [760, 600], [480, 520]]) +
   pop(t, 94.6, label('HOTIB IBN ABU BALTAʼA', 0, 0, 40, C.teal, C.cream), 480, 180) +
   pop(t, 96.4, label('BADR JANGI QATNAŞÇISI', 0, 0, 40, C.gold, C.ink), 480, 300) +
   (t > 100.5 ? pop(t, 100.6, card(0, 0, 760, ['Badr ahli —', 'Alloh kechirgan zotlar'], 44, t, 100.6), 480, 640) : '') +
   (t > 104.0 ? pop(t, 104.1, label('UMAR (R.A.): "ALLOH VA RASULI BILGUVÇI"', 0, 0, 30, C.cream, C.ink), 480, 960) : '') },
];
