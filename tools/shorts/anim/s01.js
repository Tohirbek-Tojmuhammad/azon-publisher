// Short 01 — "Meni O'rta Osiyo chaqirardi". Times are OUTPUT seconds (after 1.25x).
const SPEAKER = [[0, 4.2], [32.2, 35.3], [59.6, 65.1], [70.9, 74.2], [92.3, 96.7], [110.1, 113.5]];
const SCENES = [
 // ovoz kelardi
 { a: 4.2, b: 10.6, d: (t, l) => sky() + sun(780, 300, 55) + mosqueSil(250, 860, 1.1) + ground() +
   person(330, 1080, { s: 1, face: 1, t, arm: l > 3 ? 'head' : 'down' }) +
   (l > 2.6 ? waves(900, 640, t, C.cream, -1) : '') + pop(t, 4.2 + 3.2, qmark(0, 0, 1), 470, 420, 1) },
 // O'rta Osiyodan kel, bizga kel / qon tortgandir
 { a: 10.6, b: 19.4, d: (t, l) => sky('#EFD9AE', '#D2AF74') + registan(730, 860, .62, C.sand) + ground() +
   `<path d="M260,1000 C450,960 560,900 700,880" stroke="${C.road}" stroke-width="26" fill="none" stroke-dasharray="${l * 160} 2000" stroke-linecap="round"/>` +
   person(220, 1080, { s: .95, face: 1, t, arm: 'down' }) +
   (l > 2.0 ? `<path d="M240,700 C420,560 600,640 760,560" stroke="${C.red}" stroke-width="10" fill="none" stroke-dasharray="${(l - 2) * 260} 2000" opacity=".9"/>` : '') +
   pop(t, 13.2, heart(0, 0, 1.4), 470, 610, 1) +
   (l > 5 ? `<g opacity="${.5 + .5 * Math.sin(t * 8)}">${heart(470, 610, 1.9, C.redD)}</g>` : '') + waves(760, 520, t, C.cream, -1, 2) },
 // kim keldi, bilmasdim -> keyin bildim
 { a: 19.4, b: 25.8, d: (t, l) => darkBg() +
   person(480, 1100, { s: 1.15, face: 1, t, arm: 'head' }) +
   pop(t, 19.6, qmark(0, 0, .9), 270, 380) + pop(t, 20.3, qmark(0, 0, 1.2), 480, 250) + pop(t, 21.0, qmark(0, 0, .8), 690, 380) +
   (l > 2.8 ? `<g opacity="${ease(prog(t, 22.2, .5))}"><circle cx="480" cy="215" r="70" fill="${C.gold}" opacity=".25"/>${txt('!', 480, 260, 130, C.gold)}</g>` : '') },
 // besh yildan keyin -> uylandim
 { a: 25.8, b: 32.2, d: (t, l) => sky('#F3E3C6', '#E0C49A') + ground(900) +
   (l < 3.3 ? pop(t, 25.8, calendar(0, 0, Math.min(5, 1 + Math.floor(l * 1.6)), 'YIL'), 480, 520, 1.3) :
     person(lerp(150, 380, ease(prog(t, 28.9, 1.4))), 1110, { s: 1, face: 1, t, walk: l < 4.7 ? t * 9 : undefined }) +
     person(lerp(810, 590, ease(prog(t, 28.9, 1.4))), 1110, { s: .95, face: -1, t, woman: true, coat: C.red, shirt: C.gold, scarf: C.cream }) +
     pop(t, 30.4, rings(0, 0, 1.3), 485, 380) + pop(t, 30.9, heart(0, 0, .8), 610, 290)) },
 // turmush, 10 yil, borardim - ta'til
 { a: 35.3, b: 50.4, d: (t, l) => {
   const p = (l * .35) % 2, leg = p < 1 ? p : 2 - p; const x = lerp(170, 790, easeIO(leg));
   return sky('#E9D6AE', '#CFAF7A') + ground(940) +
     mosqueSil(170, 940, .55, '#8A8370') + registan(790, 940, .2) +
     label('ISTANBUL', 170, 1030, 34) + label('TOŞKENT', 790, 1030, 34) +
     `<path d="M170,720 Q480,520 790,720" stroke="${C.cream}" stroke-width="6" stroke-dasharray="14 16" fill="none"/>` +
     plane(x, 720 - Math.sin(Math.PI * (x - 170) / 620) * 150, .8, p < 1 ? -18 + 36 * (x - 170) / 620 : 162 + 36 * (x - 170) / 620 - 36) +
     pop(t, 36.0, calendar(0, 0, Math.min(10, 1 + Math.floor(l * .9)), 'YIL'), 480, 330, .9) +
     (l > 11.3 ? pop(t, 46.6, suitcase(0, 0, 1.2) + sun(110, -130, 34, '#FFE7A8'), 480, 1180) : '');
 } },
 // yashash uchun bordim, ko'rdim
 { a: 50.4, b: 59.6, d: (t, l) => sky('#F2DEB4', '#D7B37A') + sun(480, 330, 70) + registan(480, 880, .62) + ground(880) +
   person(lerp(-60, 300, ease(prog(t, 50.4, 3.2))), 1150, { s: 1.05, face: 1, t, walk: l < 3.2 ? t * 9 : undefined }) +
   (l > 1 ? suitcase(lerp(-60, 300, ease(prog(t, 50.4, 3.2))) + 55, 1150, .7) : '') +
   (l > 5.8 ? waves(480, 480, t, '#FFF6DF', 1, 3) + waves(480, 480, t, '#FFF6DF', -1, 3) : '') + pop(t, 57.6, check(0, 0, 1), 760, 1010) },
 // Markaziy Osiyo tanilmas edi, men bordim
 { a: 65.1, b: 70.9, d: (t, l) => darkBg('#33464E', '#162428') +
   `<circle cx="480" cy="560" r="300" fill="${C.teal}"/><path d="M260,470 Q330,380 470,410 Q560,360 650,430 Q720,520 640,600 Q520,640 420,610 Q300,600 260,470Z" fill="${C.sand}"/>` +
   `<g opacity="${1 - ease(prog(t, 67.6, 1.2))}"><circle cx="460" cy="510" r="240" fill="#c9c2b0" opacity=".7"/>${qmark(460, 560, .9, C.ink)}</g>` +
   (l > 2.6 ? pop(t, 67.7, `<circle r="22" fill="${C.red}"/><circle r="9" fill="${C.cream}"/>`, 520, 500) + label('ÖZBEKISTON', 480, 940, 46) : '') +
   person(lerp(-80, 170, ease(prog(t, 66.6, 1.4))), 1230, { s: .75, face: 1, t, walk: l < 3 ? t * 9 : undefined }) },
 // mehmondo'stlik, onalar, qarindoshlar, to'ylar
 { a: 74.2, b: 83.1, d: (t, l) => sky('#F3E2BD', '#DDBD86') + ground(900) + (l > 6.5 ? garland(120, t) : '') +
   person(lerp(-100, 250, ease(prog(t, 74.2, 1.6))), 1120, { s: .95, face: 1, t, walk: l < 1.6 ? t * 9 : undefined }) +
   pop(t, 76.0, person(0, 0, { s: .95, face: -1, t, arm: 'open', coat: C.redD }), 560, 1120) +
   pop(t, 77.9, person(0, 0, { s: .85, face: -1, t, woman: true, coat: '#7A3F6B', scarf: C.cream, arm: 'open' }), 700, 1120) +
   pop(t, 78.6, person(0, 0, { s: .9, face: -1, t, coat: C.goldD, shirt: C.cream }), 840, 1120) +
   pop(t, 79.6, teapot(0, 0, 1.2) , 380, 420) + pop(t, 80.1, bread(0, 0, 1.1), 620, 380) },
 // farqi bor: sizda dabdabali, bizda oddiy
 { a: 83.1, b: 92.3, d: (t, l) => `<rect width="480" height="1280" fill="#D8CBB0"/><rect x="480" width="480" height="1280" fill="#F1DDAE"/>` +
   `<rect x="476" width="8" height="1280" fill="${C.ink}" opacity=".5"/>` +
   label('TURKIYA', 240, 170, 40, C.ink, C.cream) + label('ÖZBEKISTON', 720, 170, 40, C.teal, C.cream) +
   (l > 5.6 ? garland(230, t, 6).replace(/M0,/, 'M480,').replace('Q480', 'Q720') : '') +
   fadeIn(t, 84.1, `<rect x="90" y="760" width="300" height="20" fill="#8a7a5c"/><rect x="110" y="780" width="12" height="160" fill="#8a7a5c"/><rect x="358" y="780" width="12" height="160" fill="#8a7a5c"/>` + cup(240, 760, .8)) +
   pop(t, 88.9, `<rect x="-210" y="0" width="420" height="24" fill="${C.redD}"/><rect x="-200" y="24" width="14" height="160" fill="${C.redD}"/><rect x="186" y="24" width="14" height="160" fill="${C.redD}"/>` +
     plovDish(-90, -30, .7) + bread(80, -40, .6) + fruit(150, -20, .5) + teapot(-170, -10, .55), 720, 760) +
   pop(t, 90.9, label('oddiy', 0, 0, 40, C.cream, C.ink), 240, 1100) + pop(t, 88.9, label('dabdabali', 0, 0, 40, C.gold, C.ink), 720, 1100) },
 // och qoldim
 { a: 96.7, b: 102.6, d: (t, l) => darkBg('#3a3a33', '#1a1c1a') + person(480, 1300, { s: .9, face: 1, t, arm: 'down', coat: C.teal }) +
   `<rect x="60" y="960" width="840" height="30" fill="#6b5d44"/><rect x="90" y="990" width="22" height="300" fill="#6b5d44"/><rect x="848" y="990" width="22" height="300" fill="#6b5d44"/>` + plate(480, 945, 1.5) +
   pop(t, 100.0, `<g opacity="${.6 + .4 * Math.sin(t * 10)}">${txt('och…', 0, 0, 70, C.cream, 800)}</g>`, 700, 520) +
   pop(t, 98.6, qmark(0, 0, .8), 300, 520) },
 // dasturxon to'la
 { a: 102.6, b: 110.1, d: (t, l) => sky('#F3E2BD', '#E2C38E') + garland(110, t) +
   `<rect x="40" y="760" width="880" height="34" rx="6" fill="${C.redD}"/><rect x="60" y="794" width="20" height="300" fill="${C.redD}"/><rect x="880" y="794" width="20" height="300" fill="${C.redD}"/>` +
   pop(t, 102.8, plovDish(0, 0, 1.1), 480, 730) + pop(t, 103.6, bread(0, 0, .9), 200, 700) + pop(t, 104.3, fruit(0, 0, 1), 760, 730) +
   pop(t, 105.2, teapot(0, 0, .9), 320, 740) + pop(t, 106.0, cup(0, 0, 1) , 640, 755) + pop(t, 106.6, cup(0, 0, 1), 110, 755) +
   pop(t, 107.2, bread(0, 0, .7), 860, 690) + pop(t, 108.2, `<g>${txt('TÖLA!', 0, 0, 96, C.teal)}</g>`, 480, 420, 1) +
   (l > 4 ? `<g opacity="${.5 + .5 * Math.sin(t * 6)}">${[[150, 330], [810, 360], [300, 250], [660, 240]].map(([x, y]) => `<path d="M${x},${y - 22} L${x + 7},${y - 7} L${x + 22},${y} L${x + 7},${y + 7} L${x},${y + 22} L${x - 7},${y + 7} L${x - 22},${y} L${x - 7},${y - 7}Z" fill="${C.gold}"/>`).join('')}</g>` : '') },
];
