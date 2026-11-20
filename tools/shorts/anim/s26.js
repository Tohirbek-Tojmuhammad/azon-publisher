// Short 26 — Hiroqil Abu Sufyonni so'roqqa tutdi (Siyrat 5-qism, src 123.33–296.78, 138.8s)
const SPEAKER = [[0, 3.8], [24.5, 30.0], [53.0, 55.6], [111.2, 116.5], [134.0, 138.8]];
const palace = (s = 1) => sky('#E9D7B0', '#CDB083') + `<g transform="translate(480,1080) scale(${s})" fill="#B9A27C">
  ${[-300, -180, 180, 300].map(x => `<rect x="${x - 26}" y="-520" width="52" height="520"/><rect x="${x - 40}" y="-540" width="80" height="26"/>`).join('')}
  <path d="M-360,-540 L0,-700 L360,-540Z" fill="#A88F68"/><rect x="-380" y="-20" width="760" height="40" fill="#A88F68"/></g>` + `<rect y="1080" width="960" height="200" fill="#8a7458"/>`;
const scroll2 = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-60" width="180" height="120" rx="8" fill="${C.cream}"/><rect x="-100" y="-72" width="22" height="144" rx="11" fill="${C.goldD}"/><rect x="78" y="-72" width="22" height="144" rx="11" fill="${C.goldD}"/>${[0, 1, 2].map(i => `<rect x="-60" y="${-32 + i * 26}" width="${120 - i * 26}" height="9" rx="4" fill="#c9b78f"/>`).join('')}<circle cx="0" cy="62" r="18" fill="${C.red}"/></g>`;
const qa = (y, q, a, t, ta, tb, ok = C.teal) => pop(t, ta, `<rect x="-420" y="-56" width="640" height="112" rx="16" fill="${C.cream}"/>${txt(q, -395, 14, 34, C.ink, 800, 'start')}`, 450, y) +
  (t > tb ? pop(t, tb, `<rect x="-118" y="-46" width="236" height="92" rx="46" fill="${ok}"/>${txt(a, 0, 13, a.length > 9 ? 26 : 32, C.cream)}`, 808, y) : '');
const court = t => `<rect y="1020" width="960" height="260" fill="#1d3238"/>` + throne(190, 1210, .55) + crown(190, 960, .6) + txt('HIROQIL', 190, 1250, 26, C.gold) +
  person(720, 1215, { s: .55, face: -1, t, coat: '#8a3a2e', turban: '#e8e0cc', beard: '#3a2a20', robe: true }) + txt('ABU SUFYON', 720, 1255, 24, C.cream);
const SCENES = [
 // 1. letter reaches Caesar
 { a: 3.8, b: 14.0, d: (t, l) => palace() + throne(480, 1060, .9) + crown(480, 560, 1.1) +
   pop(t, 3.9, label('RUM PODŞOHI · QAYSAR', 0, 0, 40, C.cream, C.ink), 480, 170) + pop(t, 4.4, label('HIROQIL', 0, 0, 60, C.gold, C.ink), 480, 290) +
   scroll2(lerp(-150, 250, ease(prog(t, 3.9, 1.6))), 820, 1.1) +
   (t > 6.4 ? pop(t, 6.5, bubble(0, 0, '"Unga eng yaqin kim bor?"', 0, 38, C.cream, C.ink, 1), 560, 430) : '') },
 // 2. Abu Sufyan brought in
 { a: 14.0, b: 24.5, d: (t, l) => { const w = ease(prog(t, 14.0, 6));
   return palace(.85) + pop(t, 14.1, label('ABU SUFYON', 0, 0, 48, C.red, C.cream), 480, 200) +
     (t > 16.3 ? pop(t, 16.4, label('VA BIR QANÇA MUŞRIKLAR', 0, 0, 34, C.cream, C.ink), 480, 310) : '') +
     [0, 1, 2, 3].map(i => person(lerp(-80 - i * 120, 560 - i * 120, w), 1240, { s: .7, face: 1, t, coat: ['#8a3a2e', '#5E5A55', '#6b6157', '#4A5560'][i], turban: '#e8e0cc', beard: '#3a2a20', robe: true, walk: w < 1 ? t * 8 + i : undefined })).join('') +
     (t > 18.4 ? pop(t, 18.5, label('QAYSAR HUZURIDA', 0, 0, 40, C.gold, C.ink), 480, 420) : ''); } },
 // 3. the arrangement / trap
 { a: 30.0, b: 52.8, d: (t, l) => sky('#E9D7B0', '#CDB083') + `<rect y="1080" width="960" height="200" fill="#8a7458"/>` +
   [0, 1, 2].map(i => person(250 + i * 230, 1150, { s: .55, face: 1, t, coat: ['#5E5A55', '#6b6157', '#4A5560'][i], turban: '#e8e0cc', beard: '#3a2a20', robe: true })).join('') +
   person(480, 1260, { s: .95, face: 1, t, coat: '#8a3a2e', turban: '#e8e0cc', beard: '#3a2a20', robe: true }) +
   pop(t, 30.1, label('OLDINDA ABU SUFYON', 0, 0, 40, C.red, C.cream), 480, 180) +
   (t > 33.8 ? pop(t, 33.9, bubble(0, 0, '"Yolğon gapirsa — işora qiling"', 0, 32, C.cream, C.ink, 1), 480, 320) : '') +
   (t > 41.4 ? stamp(480, 480, 'TUZOQ', t, 41.5, -8) : '') +
   (t > 49.8 ? pop(t, 49.9, label('YOLĞON — ÖLIM BILAN BAROBAR', 0, 0, 32, C.cream, C.ink), 480, 640) : '') },
 // 4. questions 1-3
 { a: 55.6, b: 88.0, d: (t, l) => darkBg('#2f4a52', '#173037') + pop(t, 55.7, label('HIROQILNING SAVOLLARI', 0, 0, 42, C.gold, C.ink), 480, 170) + court(t) +
   qa(340, '1. Nasabi qanday?', 'ASILZODA', t, 55.8, 62.6) +
   qa(530, '2. Avval kimdir daʼvo qilganmi?', 'YÖQ', t, 76.0, 82.4, C.red) +
   qa(720, '3. Ajdodida podşoh bölganmi?', 'YÖQ', t, 83.8, 86.7, C.red) },
 // 5. questions 4-6
 { a: 88.0, b: 111.2, d: (t, l) => darkBg('#2f4a52', '#173037') + pop(t, 88.1, label('HIROQILNING SAVOLLARI', 0, 0, 42, C.gold, C.ink), 480, 170) + court(t) +
   qa(340, '4. Kimlar ergaşyapti?', 'ZAIFLAR', t, 88.2, 92.4, C.goldD) +
   qa(530, '5. Köpayyaptimi?', 'KÖPAYYAPTI', t, 96.0, 99.4) +
   qa(720, '6. Dinidan qaytganlar bormi?', 'YÖQ', t, 102.7, 110.4, C.red) },
 // 6. lying / betrayal / treaty
 { a: 116.5, b: 134.0, d: (t, l) => darkBg('#2f4a52', '#173037') + pop(t, 116.6, label('HIROQILNING SAVOLLARI', 0, 0, 42, C.gold, C.ink), 480, 170) + court(t) +
   qa(340, '7. Yolğon gapirganmi?', 'YÖQ', t, 116.6, 121.4, C.red) +
   qa(530, '8. Xiyonat qiladimi?', 'HOZIRÇA YÖQ', t, 123.5, 125.5, C.red) +
   (t > 128.6 ? pop(t, 128.7, label('HOZIR ORADA SULH BOR', 0, 0, 38, C.cream, C.teal), 480, 720) : '') +
   (t > 131.5 ? pop(t, 131.6, bubble(0, 0, '"Bilmayman…"', 0, 40, C.cream, C.ink, 1), 640, 860) : '') },
];
