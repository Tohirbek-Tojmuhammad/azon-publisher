// Short 18 — Ikkita kema jo'natilmadimi? (61.7s)
const SPEAKER = [[1.0, 4.0], [44.0, 47.08], [54.7, 61.8]];
const night = () => darkBg('#2f4a52', '#173037');
const sea = (y, t, col = C.tealD, amp = 18) => { let d = `M0,${y}`; for (let x = 0; x <= 960; x += 40) d += ` L${x},${y + Math.sin(x / 70 + t * 3) * amp}`; return `<path d="${d} L960,1280 L0,1280Z" fill="${col}"/>`; };
const boat = (x, y, s = 1, f = 1) => `<g transform="translate(${x},${y}) scale(${s * f},${s})"><path d="M-200,-40 L200,-40 L150,40 L-150,40Z" fill="#8a5b3a"/><rect x="-6" y="-320" width="12" height="280" fill="#5b3a22"/><path d="M10,-300 Q130,-200 10,-80Z" fill="${C.cream}"/>${person(-90, -40, { s: .35, face: 1, coat: C.redD, cap: false, arm: 'point' })}</g>`;
const swimmer = (x, y, t, sink = 0) => `<g transform="translate(${x},${y + sink * 160})"><circle cx="0" cy="-20" r="34" fill="${C.skin}"/><path d="M-34,-30 Q-30,-60 0,-58 Q30,-60 34,-30Z" fill="#2a221d"/><rect x="20" y="${-90 + Math.sin(t * 8) * 20}" width="16" height="80" rx="8" fill="${C.skin}" transform="rotate(20)"/></g>`;
const whale = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-260,0 Q-200,-150 40,-140 Q240,-130 260,-20 Q300,-80 360,-100 Q330,-20 360,60 Q300,40 260,20 Q220,120 0,120 Q-220,120 -260,0Z" fill="#3c5560"/><circle cx="-170" cy="-30" r="12" fill="#111"/></g>`;
const SCENES = [
 { a: 0, b: 1.0, d: (t, l) => sky('#9fb8c8', '#6d8aa3') + sea(820, t) + swimmer(480, 840, t) },
 // the drowning man
 { a: 4.0, b: 23.2, d: (t, l) => { const sink = ease(prog(t, 14.3, 2)); return (t < 17.2 ? sky('#9fb8c8', '#6d8aa3') + sea(820, t) +
     (t < 9 ? boat(lerp(1200, 680, ease(prog(t, 4.5, 1.6))), 800, .9, -1) : t < 14.3 ? boat(lerp(680, 1300, ease(prog(t, 8.2, 1.2))), 800, .9, -1) + boat(lerp(-300, 250, ease(prog(t, 9.6, 1.6))), 800, .9, 1) : boat(lerp(250, -400, ease(prog(t, 13.2, 1.2))), 800, .9, 1)) +
     swimmer(480, 860, t, sink) + sea(880, t + 1, C.teal, 12) +
     pop(t, 4.1, label('BIR ODAM ÇÖKAYAPTI', 0, 0, 44, C.cream, C.ink), 480, 160) +
     (t > 5 && t < 14.3 ? pop(t, 5.6, bubble(0, 0, '"Kel, tortib olay!"', 0, 36, C.cream, C.ink, 1), 640, 330) + pop(t, 6.9, bubble(0, 0, '"Yöq! Meni Alloh qutqaradi"', 0, 34, C.cream, C.teal, -1), 420, 470) : '') +
     (t > 9.6 && t < 14.3 ? pop(t, 9.7, label('YANA BIR KEMA', 0, 0, 38, C.gold, C.ink), 480, 260) : '') +
     (t > 14.3 ? pop(t, 14.4, label('ÇÖKIB KETDI', 0, 0, 48, C.red, C.cream), 480, 280) : '')
   : night() + lightBeam(480, .3) + pop(t, 17.3, bubble(0, 0, '"Robbim, nega qutqarmading?"', 0, 34, C.cream, C.ink, 1), 480, 300) +
     (t > 20.7 ? pop(t, 20.8, label('IKKITA KEMA JÖNATILMADIMI?', 0, 0, 38, C.gold, C.ink), 480, 470) + pop(t, 21.3, boat(0, 0, .55, 1), 280, 900) + pop(t, 21.6, boat(0, 0, .55, -1), 680, 900) : '')); } },
 // the parted sea, the whale
 { a: 23.2, b: 44.0, d: (t, l) => (t < 32.2 ? sky('#F2DEB4', '#D7B37A') + (() => { const o = ease(prog(t, 28.4, 2)) * 170; return `<path d="M0,700 L${480 - o},700 L${480 - o * .6},1280 L0,1280Z" fill="${C.blue}"/><path d="M960,700 L${480 + o},700 L${480 + o * .6},1280 L960,1280Z" fill="${C.blue}"/><path d="M${480 - o},700 L${480 + o},700 L${480 + o * .6},1280 L${480 - o * .6},1280Z" fill="#d9c6a0"/>`; })() +
       [0, 1, 2, 3].map(i => horse(lerp(-100, 330, prog(t, 24, 8)) - i * 150, 690 - (i % 2) * 30, .6, t * 11 + i, '#3a2a20', person(0, 0, { s: .5, face: 1, t, coat: '#5E5A55', cap: false }), 1)).join('') +
       pop(t, 24.6, label('ORQADAN FIRʼAVN QUVLAYAPTI', 0, 0, 34, C.red, C.cream), 480, 170) + (t > 28.3 ? pop(t, 28.4, label('DENGIZ YORILDI!', 0, 0, 48, C.teal, C.cream), 480, 290) : '')
     : t < 37 ? night() + person(480, 1220, { s: 1, face: 1, t, coat: C.teal, arm: 'pray' }) + lightBeam(480, .25) +
       pop(t, 32.3, label('NOLANGNI EŞITMAYDIMI?', 0, 0, 44, C.gold, C.ink), 480, 200)
     : `<rect width="960" height="1280" fill="#0f2238"/>` + whale(460, 720, 1.2) + `<circle cx="480" cy="740" r="${40 + 8 * Math.sin(t * 4)}" fill="#FFF1C8" opacity=".7"/>` +
       pop(t, 37.1, label('BALIQ QORNIDA, ZULMATDA', 0, 0, 38, C.cream, C.teal), 480, 200) + (t > 41.2 ? pop(t, 41.3, label('DUO EŞITILDI', 0, 0, 48, C.gold, C.ink), 480, 1080) : '')) },
 { a: 47.08, b: 54.7, d: (t, l) => night() + phone(480, 720, 1, playBtn(0, -20, 1.2)) + `<circle cx="480" cy="700" r="${300 + 10 * Math.sin(t * 3)}" fill="#FFF3D0" opacity=".08"/>` +
   pop(t, 47.2, label('KERAKLI PAYTDA ÇIQQAN NASIHAT', 0, 0, 34, C.cream, C.teal), 480, 200) + (t > 51 ? pop(t, 51.1, label('ALLOHNING TAVFIQI', 0, 0, 48, C.gold, C.ink), 480, 1160) : '') },
];
