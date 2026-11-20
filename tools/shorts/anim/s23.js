// Short 23 — Imom Hasan nimadan voz kechdi? (40 Hadis · 11-dars, src 149.86–297.80, 118.4s)
const SPEAKER = [[0, 4.0], [35.6, 39.6], [49.6, 52.5], [95.0, 100.0], [112.5, 118.4]];
const nameCard = (x, y, name, sub, t, a, bg = C.cream, fg = C.teal) => { const w = Math.max(260, name.length * 27 + 60, (sub || '').length * 15 + 50); return pop(t, a,
  `<rect x="${-w / 2}" y="-62" width="${w}" height="${sub ? 124 : 100}" rx="16" fill="${bg}"/>${txt(name, 0, sub ? -6 : 16, 40, fg)}${sub ? txt(sub, 0, 40, 24, C.goldD, 800, 'middle', 'Inter') : ''}`, x, y); };
const line = (x1, y1, x2, y2, t, a) => arrowPath(`M${x1},${y1} L${x2},${y2}`, t, a, .5, C.cream, 6);
const rayhon = (x, y, s, t, ph = 0) => {
  const sw = Math.sin(t * 2 + ph) * 4;
  const leaves = Array.from({ length: 7 }, (_, i) => {
    const yy = -40 - i * 34, side = i % 2 ? 1 : -1;
    return `<ellipse cx="${side * 26 + sw * (i / 7)}" cy="${yy}" rx="30" ry="14" fill="${i % 3 ? '#4E8B5A' : '#5FA06B'}" transform="rotate(${side * -28},${side * 26},${yy})"/>`;
  }).join('');
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 Q${sw},-130 ${sw * 1.5},-270" stroke="#3E6E47" stroke-width="8" fill="none"/>${leaves}
    <path d="M-70,0 L70,0 L52,90 L-52,90Z" fill="#B5703F"/><rect x="-80" y="-12" width="160" height="20" rx="6" fill="#C98552"/></g>`;
};
const glow = (x, y, r, t, op = .35) => `<circle cx="${x}" cy="${y}" r="${r + 8 * Math.sin(t * 2.2)}" fill="#FFF3D0" opacity="${op}"/><circle cx="${x}" cy="${y}" r="${r * .45}" fill="#FFF6D8" opacity=".75"/>`;
const crowd = (x0, y, n, t, gap = 95, s = .5, walk = null) => Array.from({ length: n }, (_, i) =>
  person(x0 + i * gap, y, { s, face: 1, t, coat: ['#5E5A55', '#6b6157', '#4A5560', '#5b4a3a', C.teal][i % 5], turban: i % 2 ? '#e8e0cc' : false, cap: i % 2 ? false : undefined, walk: walk === null ? undefined : walk + i })).join('');

const SCENES = [
 // 1. family tree (no depiction, only names)
 { a: 4.0, b: 10.9, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 4.1, label('PAYĞAMBARIMIZ OILASI', 0, 0, 40, C.gold, C.ink), 480, 170) +
   nameCard(480, 360, 'RASULULLOH', 'SOLLALLOHU ALAYHI VASALLAM', t, 4.4, C.teal, C.cream) +
   line(480, 410, 480, 520, t, 5.0) +
   nameCard(300, 580, 'FOTIMA', 'QIZLARI', t, 5.4) + nameCard(660, 580, 'ALI', 'KUYOVLARI', t, 5.8) +
   `<path d="M450,580 L510,580" stroke="${C.gold}" stroke-width="6"/>` +
   line(480, 640, 480, 760, t, 6.6) + line(300, 760, 660, 760, t, 6.9) + line(300, 760, 300, 840, t, 7.3) + line(660, 760, 660, 840, t, 7.3) +
   nameCard(300, 910, 'HASAN', 'NABIRA', t, 7.6, C.gold, C.ink) + nameCard(660, 910, 'HUSAYN', 'NABIRA', t, 8.0, C.gold, C.ink) +
   (t > 8.0 ? sparkles(t, [[180, 860], [420, 830], [540, 860], [780, 830]]) : '') },
 // 2. two rayhon of paradise
 { a: 10.9, b: 22.9, d: (t, l) => sky('#F4E6CA', '#E2C79A') + ground(1060, '#6f8a5e') +
   glow(300, 760, 190, t, .3) + glow(660, 760, 190, t, .3) +
   rayhon(300, 1060, 1.25, t, 0) + rayhon(660, 1060, 1.25, t, 1.3) +
   pop(t, 11.0, label('IKKI NABIRA', 0, 0, 46, C.teal, C.cream), 480, 170) +
   (t > 15.2 ? pop(t, 15.3, txt('"Rayhonatayya fil janna"', 0, 0, 44, C.ink, 800, 'middle', 'Inter'), 480, 290) : '') +
   (t > 17.6 ? pop(t, 17.7, label('JANNATDAGI IKKI RAYHONIM', 0, 0, 40, C.cream, C.teal), 480, 390) : '') +
   (t > 17.6 ? sparkles(t, [[200, 560], [400, 520], [560, 540], [760, 560]]) : '') +
   nameCard(300, 1180, 'HASAN', '', t, 12.0) + nameCard(660, 1180, 'HUSAYN', '', t, 12.4) },
 // 3. leaders of the youth of paradise
 { a: 22.9, b: 35.6, d: (t, l) => sky('#F6EBD2', '#E8CFA0') + lightBeam(300, .25) + lightBeam(660, .25) +
   `<g opacity=".55">${Array.from({ length: 6 }, (_, i) => `<ellipse cx="${120 + i * 150}" cy="${1150 + (i % 2) * 30}" rx="140" ry="50" fill="#FFF8E6"/>`).join('')}</g>` +
   glow(300, 760, 160, t, .4) + glow(660, 760, 160, t, .4) +
   pop(t, 23.0, label('BOŞQA BIR HADISDA', 0, 0, 38, C.cream, C.ink), 480, 170) +
   (t > 25.9 ? pop(t, 26.0, txt('"Sayyida şababi ahlil janna"', 0, 0, 42, C.ink, 800, 'middle', 'Inter'), 480, 290) : '') +
   (t > 29.0 ? pop(t, 29.1, label('JANNAT YIGITLARINING', 0, 0, 40, C.teal, C.cream), 480, 400) + pop(t, 29.5, label('ENG ULUĞLARI', 0, 0, 52, C.gold, C.ink), 480, 500) : '') +
   nameCard(300, 1000, 'HASAN', '', t, 23.5) + nameCard(660, 1000, 'HUSAYN', '', t, 23.9) +
   (t > 29 ? crown(300, 640, .8) + crown(660, 640, .8) : '') },
 // 4a. Karbala
 { a: 39.6, b: 44.2, d: (t, l) => darkBg('#3a3530', '#1a1612') + `<rect y="980" width="960" height="300" fill="#6b5236"/>` +
   `<path d="M0,1000 Q240,940 480,990 T960,980 L960,1280 L0,1280Z" fill="#7d6142"/>` + crescent(760, 260, 1.1, '#E9D9B0') +
   pop(t, 39.7, label('IMOM HUSAYN', 0, 0, 44, C.cream, C.ink), 480, 420) +
   pop(t, 39.9, label('KARBALO', 0, 0, 64, C.red, C.cream), 480, 560) +
   (t > 41.8 ? pop(t, 41.9, label('MAZLUMLARÇA ŞAHID', 0, 0, 40, C.gold, C.ink), 480, 700) : '') +
   (t > 42.4 ? pop(t, 42.5, label('FITNANING QURBONI', 0, 0, 36, C.cream, C.redD), 480, 820) : '') },
 // 4b. prophecy about Imam Hasan
 { a: 44.2, b: 49.6, d: (t, l) => sky('#F4E6CA', '#E2C79A') + glow(480, 700, 220, t, .35) +
   pop(t, 44.3, label('IMOM HASAN ESA', 0, 0, 46, C.teal, C.cream), 480, 180) +
   pop(t, 44.8, `<rect x="-230" y="-150" width="460" height="300" rx="20" fill="${C.cream}"/><rect x="-250" y="-170" width="40" height="340" rx="20" fill="${C.goldD}"/><rect x="210" y="-170" width="40" height="340" rx="20" fill="${C.goldD}"/>` +
     [0, 1, 2, 3].map(i => `<rect x="-170" y="${-90 + i * 50}" width="${300 - (i % 2) * 70}" height="14" rx="7" fill="#c9b78f"/>`).join(''), 480, 700) +
   (t > 46.7 ? pop(t, 46.8, label('PAYĞAMBAR BAŞORATI', 0, 0, 42, C.gold, C.ink), 480, 1000) : '') +
   sparkles(t, [[260, 520], [700, 520], [480, 900]]) },
 // 5. two big groups, reconciliation
 { a: 52.5, b: 66.1, d: (t, l) => {
   const k = ease(prog(t, 58.2, 2.5));
   return sky('#F4E6CA', '#E2C79A') + ground(1100) +
     blob(lerp(250, 360, k), 700, .95, '#7FA58A', '') + blob(lerp(710, 600, k), 700, .95, '#C9A46A', '') +
     (k < .5 ? `<path d="M480,520 L455,600 L500,660 L460,740 L495,820 L470,900" stroke="${C.red}" stroke-width="10" fill="none" opacity="${1 - k * 2}"/>` : '') +
     pop(t, 52.6, label('ISLOM UMMATI', 0, 0, 46, C.cream, C.teal), 480, 170) +
     pop(t, 53.8, label('IKKI KATTA JAMOA', 0, 0, 42, C.red, C.cream), 480, 290) +
     crowd(lerp(150, 230, k), 1240, 3, t, 90, .45) + crowd(lerp(560, 480, k), 1240, 3, t, 90, .45) +
     (t > 58.3 ? pop(t, 58.4, label('ISLOH QILDILAR', 0, 0, 46, C.teal, C.cream), 480, 420) : '') +
     (t > 62.6 ? stamp(480, 700, 'BAŞORAT ROST', t, 62.7, -8) : '') +
     (t > 59 && t < 62.7 ? `<g opacity="${k}">${heart(480, 700, .7)}</g>` : '');
 } },
 // 6. caliphate for six months
 { a: 66.1, b: 82.3, d: (t, l) => darkBg('#2f4a52', '#173037') +
   pop(t, 66.2, label('ALI (R.A.) VAFOTIDAN SÖNG', 0, 0, 38, C.cream, C.ink), 480, 170) +
   pop(t, 67.0, throne(480, 920, 1.1), 0, 0) + (t > 67.5 ? pop(t, 67.6, crown(0, 0, 1.4), 480, 480) : '') +
   (t > 71.0 ? pop(t, 71.1, label('XALIFALIK', 0, 0, 56, C.gold, C.ink), 480, 300) : '') +
   (t > 75.6 ? pop(t, 75.7, label('IMOM HASAN', 0, 0, 40, C.teal, C.cream), 480, 1030) : '') +
   (t > 77.2 ? pop(t, 77.3, calendar(0, 0, '6', 'OY', .9), 790, 700) : '') },
 // 7. peace treaty with Muawiya
 { a: 82.3, b: 95.0, d: (t, l) => {
   const k = ease(prog(t, 90.0, 2.0));
   return sky('#F4E6CA', '#E2C79A') + ground(1100) +
     nameCard(250, 520, 'IMOM HASAN', 'R.A.', t, 82.4, C.teal, C.cream) +
     nameCard(710, 520, 'MUOVIYA', 'R.A. · SAHOBIY', t, 82.9) +
     (t > 84.4 ? pop(t, 84.5, label('IKKINÇI TARAF', 0, 0, 34, C.cream, C.ink), 710, 690) : '') +
     arrowPath('M330,620 Q480,760 630,620', t, 90.0, 1.4, C.gold, 12) +
     crowd(80, 1240, 3, t, 85, .42) + crowd(620, 1240, 3, t, 85, .42) +
     (t > 92.3 ? stamp(480, 900, 'SULH', t, 92.4, -6) : '') +
     pop(t, 82.5, label('IXTIYORIY QAROR', 0, 0, 40, C.gold, C.ink), 480, 170, k > 0 ? 1 : 1);
 } },
 // 8. gave up the caliphate for unity
 { a: 100.0, b: 112.5, d: (t, l) => {
   const k = easeIO(prog(t, 104.8, 2.4));
   return darkBg('#2f4a52', '#173037') +
     nameCard(230, 820, 'IMOM HASAN', '', t, 100.1, C.teal, C.cream) + nameCard(730, 820, 'MUOVIYA', '', t, 100.3) +
     crown(lerp(230, 730, k), 680 - Math.sin(k * Math.PI) * 160, 1.1) +
     (t > 104.5 ? pop(t, 104.6, label('VOZ KEÇDILAR', 0, 0, 52, C.red, C.cream), 480, 300) : '') +
     (t > 106.3 ? pop(t, 106.4, label('XALIFALIK MAQOMIDAN', 0, 0, 38, C.cream, C.ink), 480, 420) : '') +
     (t > 109.0 ? pop(t, 109.1, label('UMMAT BIRLIGI UÇUN', 0, 0, 46, C.gold, C.ink), 480, 1080) : '') +
     (t > 109.5 ? sparkles(t, [[200, 600], [480, 520], [760, 600]]) : '');
 } },
];
