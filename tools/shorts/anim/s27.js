// Short 27 — Oyog'im turgan joyni ham egallaydi (Siyrat 5-qism, src 335.15–489.35, 123.36s)
const SPEAKER = [[0, 3.5], [15.0, 19.0], [37.0, 42.0], [107.5, 111.2], [119.0, 123.4]];
const hall = () => sky('#E9D7B0', '#CDB083') + `<rect y="1060" width="960" height="220" fill="#8a7458"/>` +
  [120, 840].map(x => `<rect x="${x - 30}" y="420" width="60" height="640" fill="#B9A27C"/><rect x="${x - 46}" y="400" width="92" height="30" fill="#A88F68"/>`).join('');
const king = (x, y, s = 1) => throne(x, y, s) + crown(x, y - 380 * s, .7 * s);
const think = (x, y, w, lines, t, a, size = 40) => card(x, y, w, lines, size, t, a);
const SCENES = [
 { a: 3.5, b: 15.0, d: (t, l) => hall() + king(480, 1060, .8) +
   pop(t, 3.6, label('HIROQILNING XULOSASI', 0, 0, 44, C.gold, C.ink), 480, 170) +
   think(480, 400, 760, ['Nasabi — asilzoda'], t, 4.0, 42) +
   (t > 8.8 ? think(480, 600, 820, ['Payğambarlar qavmining', 'eng asl nasabidan böladi'], t, 8.9, 38) : '') },
 { a: 19.0, b: 37.0, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 19.1, label('AVVAL KIMDIR DAʼVO QILGANMI? — YÖQ', 0, 0, 30, C.cream, C.ink), 480, 170) +
   think(480, 380, 820, ['Bölganda edi: "Unga', 'taqlid qilyapti" derdim'], t, 20.0, 40) +
   (t > 26.8 ? pop(t, 26.9, label('AJDODIDA PODŞOH? — YÖQ', 0, 0, 34, C.cream, C.ink), 480, 640) : '') +
   (t > 28.7 ? pop(t, 28.8, crown(0, 0, 1.2), 480, 790) + think(480, 980, 820, ['Bölganda: "Ota mulkini', 'talab qilyapti" derdim'], t, 29.4, 38) : '') },
 { a: 42.0, b: 55.0, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1100) +
   [0, 1, 2, 3, 4].map(i => person(110 + i * 185, 1240, { s: .55, face: 1, t, coat: ['#5E5A55', C.teal, '#6b6157', '#4A5560', '#5b4a3a'][i], turban: '#e8e0cc' })).join('') +
   pop(t, 42.1, label('YOLĞON GAPIRMAGAN', 0, 0, 40, C.teal, C.cream), 480, 200) +
   (t > 44.9 ? pop(t, 45.0, label('ALLOHGA QANDAY', 0, 0, 52, C.gold, C.ink), 480, 420) + pop(t, 45.6, label('YOLĞON GAPIRSIN?', 0, 0, 52, C.gold, C.ink), 480, 540) : '') +
   (t > 46 ? pop(t, 46.3, qmark(0, 0, 1.3, C.red), 480, 800) : '') },
 { a: 55.0, b: 67.0, d: (t, l) => { const n = t < 61 ? 3 : Math.min(9, 3 + Math.floor((t - 61) * 2.2));
   return sky('#F4E6CA', '#E2C79A') + ground(1100) +
     Array.from({ length: n }, (_, i) => person(90 + i * 98, 1240, { s: .48, face: 1, t, coat: ['#5E5A55', C.teal, '#6b6157', '#4A5560', '#5b4a3a'][i % 5], cap: false })).join('') +
     pop(t, 55.1, label('ERGAŞGANLAR — ZAIFLAR', 0, 0, 44, C.cream, C.teal), 480, 200) +
     (t > 60.9 ? pop(t, 61.0, label('KÖPAYYAPTI', 0, 0, 52, C.teal, C.cream), 480, 330) : '') +
     (t > 63.9 ? pop(t, 64.0, `<rect x="-330" y="-34" width="660" height="68" rx="34" fill="${C.cream}"/><rect x="-322" y="-26" width="${644 * clamp((t - 64.2) / 2.4)}" height="52" rx="26" fill="${C.teal}"/>` + txt('IYMON KAMOLGA YETGUNÇA ÖSADI', 0, 90, 34, C.ink), 480, 620) : ''); } },
 { a: 67.0, b: 85.0, d: (t, l) => darkBg('#2f4a52', '#173037') + lightBeam(480, .2) + heart(480, 640, 2.2) + sparkles(t, [[330, 520], [630, 520], [480, 820]]) +
   pop(t, 67.1, label('DINIDAN QAYTGAN BORMI? — YÖQ', 0, 0, 32, C.cream, C.ink), 480, 170) +
   (t > 72.6 ? pop(t, 72.7, label('IYMON QALBGA ARALAŞSA', 0, 0, 40, C.gold, C.ink), 480, 300) : '') +
   (t > 77.3 ? pop(t, 77.4, label('HEÇ QAÇON QAYTMAYDI', 0, 0, 46, C.teal, C.cream), 480, 980) : '') },
 { a: 85.0, b: 107.5, d: (t, l) => {
   if (t < 98.5) return hall() + king(160, 1060, .55) +
     pop(t, 85.1, label('PAYĞAMBARLAR XIYONAT QILMAYDI', 0, 0, 32, C.cream, C.teal), 480, 170) +
     (t > 90.0 ? think(560, 420, 640, ['Nimaga buyuradi?', 'Namoz, rostgöylik,', 'pokizalik, silai rahm'], t, 90.1, 34) : '') +
     (t > 94.5 ? pop(t, 94.6, label('AGAR ROST BÖLSA…', 0, 0, 46, C.red, C.cream), 560, 700) : '');
   return hall() + king(480, 1060, .8) + `<ellipse cx="480" cy="1080" rx="260" ry="40" fill="${C.gold}" opacity="${.35 + .2 * Math.sin(t * 4)}"/>` +
     pop(t, 98.6, label('OYOĞIM TURGAN JOYNI', 0, 0, 44, C.cream, C.ink), 480, 200) +
     pop(t, 99.2, label('HAM EGALLAYDI', 0, 0, 58, C.gold, C.ink), 480, 320) +
     (t > 101.2 ? pop(t, 101.3, label('U HAQIQATAN PAYĞAMBAR', 0, 0, 38, C.teal, C.cream), 480, 440) : '') + sparkles(t, [[260, 600], [700, 600]]);
 } },
 { a: 111.2, b: 119.0, d: (t, l) => { const w = ease(prog(t, 111.4, 6));
   return sky('#F4E6CA', '#E2C79A') + `<rect y="1050" width="960" height="230" fill="#C9A46A"/>` + `<path d="M0,1150 Q480,1060 960,1150" stroke="#E2CFA4" stroke-width="40" fill="none"/>` +
     mosqueSil(820, 1060, .8, '#9C8F78') + person(lerp(100, 560, w), 1240, { s: .6, face: 1, t, coat: C.redD, turban: '#e8e0cc', beard: '#3a2a20', robe: true, walk: t * 7 }) +
     pop(t, 111.3, label('"HUZURIGA YETSAM EDI…"', 0, 0, 40, C.cream, C.ink), 480, 200) +
     (t > 115.5 ? pop(t, 115.6, label('HUZURIDA BÖLSAM…', 0, 0, 40, C.gold, C.ink), 480, 330) : '');
 } },
];
