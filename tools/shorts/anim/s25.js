// Short 25 — Hadislar bizgacha qanday yetib kelgan? (40 Hadis · 11-dars, src 481.88–659.70, 142.3s)
const SPEAKER = [[0, 3.5], [20.5, 25.5], [89.6, 92.8], [113.0, 118.0], [138.5, 142.3]];
const icoCard = (x, y, lab, inner, t, a) => pop(t, a, `<rect x="-130" y="-150" width="260" height="300" rx="22" fill="${C.cream}"/>${inner}${label(lab, 0, 110, 34, C.teal, C.cream)}`, x, y);
const speechIco = `<path d="M-80,-100 h160 a30,30 0 0 1 30,30 v70 a30,30 0 0 1 -30,30 h-90 l-40,40 v-40 h-30 a30,30 0 0 1 -30,-30 v-70 a30,30 0 0 1 30,-30z" fill="${C.gold}"/>`;
const handIco = `<g fill="${C.skin}"><rect x="-50" y="-60" width="100" height="90" rx="30"/>${[0, 1, 2, 3].map(i => `<rect x="${-48 + i * 26}" y="-120" width="20" height="70" rx="10"/>`).join('')}<rect x="40" y="-50" width="50" height="22" rx="11" transform="rotate(-30,40,-40)"/></g>`;
const quietIco = `<circle r="70" cy="-30" fill="${C.skin}"/><circle cx="-24" cy="-45" r="7" fill="${C.ink}"/><circle cx="24" cy="-45" r="7" fill="${C.ink}"/><path d="M-22,0 h44" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>${check(60, -80, .45)}`;
const node = (x, y, name, sub, t, a, bg = C.cream, fg = C.teal) => { const w = Math.max(240, name.length * 25 + 50, (sub || '').length * 14 + 40); return pop(t, a,
  `<rect x="${-w / 2}" y="-46" width="${w}" height="${sub ? 98 : 80}" rx="14" fill="${bg}"/>${txt(name, 0, sub ? -2 : 12, 34, fg)}${sub ? txt(sub, 0, 36, 22, C.goldD, 800, 'middle', 'Inter') : ''}`, x, y); };
const scroll = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-70" y="-45" width="140" height="90" rx="8" fill="${C.cream}"/><rect x="-80" y="-55" width="20" height="110" rx="10" fill="${C.goldD}"/><rect x="60" y="-55" width="20" height="110" rx="10" fill="${C.goldD}"/>${[0, 1, 2].map(i => `<rect x="-45" y="${-25 + i * 22}" width="${90 - i * 20}" height="8" rx="4" fill="#c9b78f"/>`).join('')}</g>`;
const quill = (x, y, t) => `<g transform="translate(${x + Math.sin(t * 6) * 30},${y}) rotate(-35)"><path d="M0,0 C20,-60 40,-140 90,-200 C60,-120 40,-60 6,4Z" fill="${C.cream}" stroke="${C.goldD}" stroke-width="4"/><path d="M0,0 L-6,18" stroke="${C.ink}" stroke-width="6"/></g>`;

const SCENES = [
 // 1. what is a hadith
 { a: 3.5, b: 14.8, d: (t, l) => sky('#F4E6CA', '#E2C79A') +
   pop(t, 3.6, label('HADIS NIMA?', 0, 0, 52, C.teal, C.cream), 480, 180) +
   icoCard(170, 600, 'SÖZ', speechIco, t, 3.7) + icoCard(480, 600, 'AMAL', handIco, t, 4.0) + icoCard(790, 600, 'TAQRIR', quietIco, t, 5.5) +
   (t > 5.5 ? pop(t, 5.6, label('SUKUT SAQLAB TASDIQLAŞ', 0, 0, 30, C.cream, C.ink), 480, 820) : '') +
   (t > 10.4 ? pop(t, 10.5, label('= HADIS', 0, 0, 72, C.gold, C.ink), 480, 1000) : '') },
 // 2. companions witnessed
 { a: 14.8, b: 20.5, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1080) + mosqueSil(480, 1080, 1.4, '#B8A27A') +
   pop(t, 14.9, label('GUVOH BÖLGAN SAHOBALAR', 0, 0, 40, C.cream, C.teal), 480, 180) +
   [0, 1, 2, 3, 4].map(i => person(110 + i * 185, 1240, { s: .62, face: i < 2 ? 1 : -1, t, coat: ['#5E5A55', C.teal, '#6b6157', '#4A5560', '#5b4a3a'][i], turban: '#e8e0cc', beard: '#3a2a20', robe: true })).join('') +
   (t > 16.5 ? pop(t, 16.6, label('KÖRDIK · EŞITDIK', 0, 0, 40, C.gold, C.ink), 480, 300) : '') },
 // 3. passing on
 { a: 25.5, b: 36.2, d: (t, l) => { const k = (t - 25.5) / 10.7;
   return sky('#F4E6CA', '#E2C79A') + ground(1080) +
     [0, 1, 2].map(i => person(200 + i * 280, 1240, { s: .75, face: 1, t, coat: [C.teal, '#5E5A55', '#6b6157'][i], turban: '#e8e0cc', beard: '#3a2a20', robe: true })).join('') +
     scroll(lerp(260, 700, clamp(k * 1.3)), 760 - Math.sin(clamp(k * 1.3) * Math.PI * 2) * 60, 1.1) +
     pop(t, 25.6, label('KEYINGILARGA', 0, 0, 44, C.cream, C.ink), 480, 200) +
     (t > 33.3 ? pop(t, 33.4, label('NAQL QILA BOŞLADILAR', 0, 0, 42, C.teal, C.cream), 480, 320) : ''); } },
 // 4. generations, mouth to mouth
 { a: 36.2, b: 55.0, d: (t, l) => darkBg('#2f4a52', '#173037') +
   node(480, 260, 'SAHOBALAR', '', t, 36.3, C.gold, C.ink) +
   arrowPath('M480,320 L480,420', t, 40.0, .5, C.cream, 8) + node(480, 480, 'TOBEʼINLAR', '', t, 40.2) +
   arrowPath('M480,540 L480,640', t, 41.8, .5, C.cream, 8) + node(480, 700, 'TOBEʼ TOBEʼINLAR', '', t, 42.0) +
   (t > 45.2 ? pop(t, 45.3, label('YIL ÖTGAN SARI', 0, 0, 36, C.gold, C.ink), 480, 820) : '') +
   (t > 51.6 ? pop(t, 51.7, label('OĞIZDAN OĞIZGA', 0, 0, 46, C.cream, C.teal), 480, 930) + pop(t, 52.6, label('QULOQDAN QULOQQA', 0, 0, 46, C.cream, C.teal), 480, 1060) : '') },
 // 5. second century, writing begins
 { a: 55.0, b: 75.0, d: (t, l) => sky('#F4E6CA', '#E2C79A') +
   pop(t, 55.1, label('HIJRATNING', 0, 0, 40, C.cream, C.ink), 480, 170) +
   pop(t, 57.8, label('II ASRI', 0, 0, 72, C.gold, C.ink), 480, 290) +
   (t > 60.8 ? node(480, 470, 'IBN ŞIHOB ZUHRIY', 'RAHIMAHULLOH · TOBEʼIN', t, 60.9, C.teal, C.cream) : '') +
   (t > 69.3 ? pop(t, 69.4, `<rect x="-260" y="-170" width="520" height="340" rx="10" fill="#FBF3DE"/>` +
      [0, 1, 2, 3, 4].map(i => `<rect x="-200" y="${-120 + i * 55}" width="${clamp((t - 69.6 - i * .7) / .7) * (380 - (i % 2) * 90)}" height="12" rx="6" fill="${C.ink}" opacity=".75"/>`).join(''), 480, 820) + quill(560, 860, t) : '') +
   (t > 72.6 ? pop(t, 72.7, label('YOZILA BOŞLADI', 0, 0, 44, C.red, C.cream), 480, 1110) : '') },
 // 6. tadvin age, three centuries
 { a: 75.0, b: 89.6, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 75.1, label('"TADVINUS SUNNA"', 0, 0, 48, C.gold, C.ink), 480, 200) +
   pop(t, 75.6, label('HADISLARNI JAMLAŞ ASRI', 0, 0, 34, C.cream, C.ink), 480, 310) +
   `<path d="M120,700 L840,700" stroke="${C.cream}" stroke-width="8"/>` +
   [['I', 230, 82.3], ['II', 480, 83.4], ['III', 730, 84.8]].map(([r, x, a]) => pop(t, a, `<circle r="70" fill="${C.teal}"/>${txt(r, 0, 22, 64, C.cream)}${txt('ASR', 0, 120, 30, C.gold)}`, x, 700)).join('') +
   (t > 87.4 ? pop(t, 87.5, label('AVJIGA ÇIQDI', 0, 0, 52, C.red, C.cream), 480, 1000) : '') },
 // 7. the great collectors
 { a: 92.8, b: 113.0, d: (t, l) => sky('#F4E6CA', '#E2C79A') +
   `<rect x="80" y="980" width="800" height="26" rx="6" fill="#7a5233"/>` +
   [['BUXORIY', C.teal, 92.9], ['MUSLIM', C.red, 93.3], ['ABU DOVUD', '#6b6157', 94.5], ['NASOIY', C.goldD, 95.2], ['TERMIZIY', '#4A5560', 95.8], ['IBN MOJA', '#5b4a3a', 96.4]].map(([n, c, a], i) =>
     pop(t, a, `<rect x="-55" y="-300" width="110" height="300" rx="8" fill="${c}"/><g transform="rotate(-90)">${txt(n, 150, 14, 34, C.cream)}</g><rect x="-55" y="-270" width="110" height="10" fill="${C.gold}"/>`, 160 + i * 128, 980)).join('') +
   pop(t, 92.9, label('HADIS TÖPLAGAN IMOMLAR', 0, 0, 40, C.cream, C.teal), 480, 200) +
   (t > 97.1 ? pop(t, 97.2, label('VA ÖNLAB MUHADDISLAR', 0, 0, 40, C.gold, C.ink), 480, 320) : '') +
   (t > 103.9 ? node(480, 520, 'IMOM BUXORIY', 'RAHIMAHULLOH', t, 104.0, C.teal, C.cream) : '') },
 // 8. isnad chain
 { a: 118.0, b: 138.5, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 118.1, label('"MEN EŞITDIM…"', 0, 0, 46, C.gold, C.ink), 480, 140) +
   node(480, 270, 'IMOM BUXORIY', '', t, 118.3) +
   arrowPath('M480,320 L480,370', t, 120.8, .4, C.gold, 8) + node(480, 420, 'USTOZI', 'FALONÇI', t, 121.0) +
   arrowPath('M480,470 L480,520', t, 124.3, .4, C.gold, 8) + node(480, 570, 'UNING USTOZI', '', t, 124.5) +
   arrowPath('M480,620 L480,670', t, 127.6, .4, C.gold, 8) + node(480, 720, 'TOBEʼIN', '', t, 128.4) +
   arrowPath('M480,770 L480,820', t, 130.5, .4, C.gold, 8) + node(480, 870, 'SAHOBIY', '', t, 130.6, C.gold, C.ink) +
   arrowPath('M480,920 L480,970', t, 133.0, .4, C.gold, 8) + node(480, 1030, 'RASULULLOH', 'SOLLALLOHU ALAYHI VASALLAM', t, 133.2, C.teal, C.cream) +
   (t > 133.5 ? sparkles(t, [[230, 1030], [730, 1030]]) : '') },
];
